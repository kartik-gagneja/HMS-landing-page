import { openMongo } from './mongodb.mjs';
import { createClient } from '@libsql/client';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const defaultFile = fileURLToPath(new URL('./data/enquiries.sqlite', import.meta.url));

export function connect(file) {
  // Never acknowledge writes to temporary storage on a serverless instance.
  if (!file && process.env.VERCEL) throw new Error('Hosted database required');
  file ||= process.env.ENQUIRY_DB_PATH || defaultFile;
  if (file === ':memory:') return createClient({ url: 'file::memory:' });
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  return createClient({ url: pathToFileURL(file).href });
}

// Existing local rows must not trigger a mailing when the database is upgraded.
const additions = {
  status: "TEXT NOT NULL DEFAULT 'new'",
  submission_key: 'TEXT',
  source_hash: 'TEXT',
  contact_name: 'TEXT',
  room_count: 'TEXT',
  notification: "TEXT NOT NULL DEFAULT 'legacy'",
  attempts: 'INTEGER NOT NULL DEFAULT 0',
  retry_at: 'INTEGER',
  provider_id: 'TEXT',
  notified_at: 'TEXT',
};

async function migrate(db) {
  await db.execute(`CREATE TABLE IF NOT EXISTS enquiries (
    id TEXT PRIMARY KEY, created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    hotel_name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
    enquiry_type TEXT NOT NULL, message TEXT NOT NULL
  )`);
  const { rows } = await db.execute('PRAGMA table_info(enquiries)');
  const columns = new Set(rows.map(row => row.name));
  for (const [name, definition] of Object.entries(additions)) {
    if (columns.has(name)) continue;
    try {
      await db.execute('ALTER TABLE enquiries ADD COLUMN ' + name + ' ' + definition);
    } catch (error) {
      // Another cold start may have added this column while we were connecting.
      if (!/duplicate column name/i.test(error.message)) throw error;
    }
  }
  await db.batch([
    'CREATE UNIQUE INDEX IF NOT EXISTS enquiry_key ON enquiries(submission_key)',
    'CREATE INDEX IF NOT EXISTS enquiry_source ON enquiries(source_hash, created_at)',
    'CREATE INDEX IF NOT EXISTS enquiry_email ON enquiries(lower(email), created_at)',
    'CREATE INDEX IF NOT EXISTS enquiry_mail ON enquiries(notification, retry_at)',
  ], 'write');
  return db;
}

export function database(file) {
  let ready;
  return () => {
    const uri = !file && process.env.MONGODB_URI;
    ready ??= (uri ? openMongo(uri) : migrate(connect(file))).catch(error => {
      ready = undefined;
      throw error;
    });
    return ready;
  };
}

export const productionDatabase = database();

// The quota check, enquiry and queued notification are one atomic SQLite write.
export async function save(db, values) {
  if (db.save) return db.save(values);
  const { rows } = await db.execute({
    sql: `INSERT INTO enquiries
      (id, submission_key, source_hash, hotel_name, email, phone, enquiry_type, message,
       contact_name, room_count, notification, retry_at)
      SELECT :id, :key, :source, :hotelName, :email, :phone, :type, :message,
             :contactName, :rooms, 'pending', unixepoch()
      WHERE (SELECT count(*) FROM enquiries WHERE source_hash = :source
             AND created_at >= datetime('now','-10 minutes')) < 10
        AND (SELECT count(*) FROM enquiries WHERE lower(email) = lower(:email)
             AND created_at >= datetime('now','-10 minutes')) < 5
      ON CONFLICT(submission_key) DO NOTHING
      RETURNING id, created_at, status`,
    args: values,
  });
  if (rows.length) return { record: rows[0], fresh: true };

  // A timed-out browser can safely retry the same payload with its original key.
  const previous = await db.execute({
    sql: 'SELECT id, created_at, status FROM enquiries WHERE submission_key = ?',
    args: [values.key],
  });
  return { record: previous.rows[0], fresh: false };
}
