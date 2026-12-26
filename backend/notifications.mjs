import nodemailer from 'nodemailer';

export function notificationText(row) {
  return [
    'StayMatrix enquiry ' + row.id,
    'Submitted (UTC): ' + (row.created_at instanceof Date ? row.created_at.toISOString() : row.created_at),
    'Status: ' + row.status,
    'Topic: ' + row.enquiry_type,
    'Hotel: ' + row.hotel_name,
    row.contact_name && 'Name: ' + row.contact_name,
    row.room_count && 'Rooms: ' + row.room_count,
    'Email: ' + row.email,
    'Phone: ' + row.phone,
    'Message:\n' + row.message,
  ].filter(Boolean).join('\n');
}

export function notificationMessage(row, from, to) {
  // The sender and destination are server configuration, never client input.
  return {
    from, to, replyTo: row.email,
    subject: 'StayMatrix | ' + row.enquiry_type + ' | ' + row.id,
    text: notificationText(row),
    disableFileAccess: true,
    disableUrlAccess: true,
  };
}

function mailSender() {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASSWORD: pass,
    ENQUIRY_FROM: from, ENQUIRY_TO: to } = process.env;
  const port = Number(process.env.SMTP_PORT || 587);
  if (!host || !user || !pass || !from || !to) return null;
  const transport = nodemailer.createTransport({
    host, port, secure: port === 465, requireTLS: true, auth: { user, pass },
    connectionTimeout: 3500, greetingTimeout: 3500, socketTimeout: 6000,
  });
  return async row => {
    const result = await transport.sendMail(notificationMessage(row, from, to));
    if (!result.accepted.length) throw new Error('Notification rejected');
    return result.messageId;
  };
}

// Lease a row before sending. A crashed worker releases it automatically after two minutes.
export async function deliverPending(db, id = null, send = mailSender()) {
  if (!send) return false;
  const row = db.claim ? await db.claim(id) : await claimSQLite(db, id);
  if (!row) return false;

  let providerId;
  try {
    providerId = await send(row);
  } catch (error) {
    const seconds = Math.min(3600, 60 * 2 ** Math.min(row.attempts - 1, 6));
    if (db.retry) await db.retry(row, seconds);
    else await retrySQLite(db, row, seconds);
    throw error;
  }
  if (db.accept) await db.accept(row, providerId);
  else await acceptSQLite(db, row, providerId);
  return true;
}

async function claimSQLite(db, id) {
  const { rows } = await db.execute({
    sql: `UPDATE enquiries SET attempts = attempts + 1, retry_at = unixepoch() + 120
          WHERE id = (SELECT id FROM enquiries
            WHERE notification = 'pending' AND retry_at <= unixepoch()
              AND (:id IS NULL OR id = :id)
            ORDER BY retry_at, created_at LIMIT 1)
          RETURNING *`,
    args: { id },
  });
  return rows[0];
}

async function retrySQLite(db, row, seconds) {
    await db.execute({
      sql: "UPDATE enquiries SET retry_at = unixepoch() + ? WHERE id = ? AND attempts = ? AND notification = 'pending'",
      args: [seconds, row.id, row.attempts],
    });
}

async function acceptSQLite(db, row, providerId) {
  await db.execute({
    sql: `UPDATE enquiries SET notification = 'accepted', provider_id = ?,
          notified_at = CURRENT_TIMESTAMP, retry_at = NULL WHERE id = ?`,
    args: [providerId, row.id],
  });
}

export async function flushNotifications(db) {
  let count = 0;
  while (count < 20 && await deliverPending(db)) count++;
  return count;
}
