import nodemailer from 'nodemailer';
import { randomUUID } from 'node:crypto';
import { deliverPending, notificationText, notificationMessage } from './notifications.mjs';
import { database } from './storage.mjs';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { enquiryHandler } from './enquiries.mjs';

test('enquiry API validates before saving', async (t) => {
  const server = createServer(enquiryHandler(':memory:', async () => {}));
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const valid = {
    hotelName: 'Test Resort',
    email: 'desk+demo@example.com',
    phone: '+91 98765 43210',
    type: 'Request a demo',
    message: 'Please arrange a demo.',
  };

  function post(body) {
    return fetch('http://127.0.0.1:' + server.address().port, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  const missing = await post({});
  assert.equal(missing.status, 422);
  assert.deepEqual(Object.keys((await missing.json()).errors), Object.keys(valid));

  for (const [field, value] of [
    ['hotelName', '   '], ['email', 'a..b@example.com'], ['email', 'a@-host.com'],
    ['phone', null], ['phone', '123'], ['phone', '1111111111'], ['phone', '+91abc9999999'],
    ['type', 'Unknown'], ['message', 'short'], ['message', 'x'.repeat(3001)],
  ]) {
    const response = await post({ ...valid, [field]: value });
    assert.equal(response.status, 422);
    assert.deepEqual(Object.keys((await response.json()).errors), [field]);
  }

  const saved = await post(valid);
  assert.equal(saved.status, 201);
  assert.ok((await saved.json()).id);
});

const enquiry = {
  hotelName: 'Lake House',
  email: 'manager@example.com',
  phone: '+91 9876543210',
  type: 'Request a demo',
  message: 'Please arrange a demo for our front desk.',
  contactName: 'Asha',
  rooms: '150+ rooms',
};

async function endpoint(t, notify) {
  const server = createServer(enquiryHandler(':memory:', notify));
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  return body => fetch('http://127.0.0.1:' + server.address().port, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

test('the saved enquiry survives a mail outage and only one worker claims the retry', async t => {
  let db;
  const post = await endpoint(t, (storage, id) => {
    db = storage;
    return deliverPending(db, id, async () => { throw new Error('offline'); });
  });
  const payload = { ...enquiry, requestId: randomUUID() };
  const response = await post(payload);
  assert.equal(response.status, 201);
  const receipt = await response.json();
  assert.equal(receipt.status, 'new');
  assert.ok(receipt.createdAt);
  const repeated = await post(payload);
  assert.equal(repeated.status, 200);
  assert.deepEqual(await repeated.json(), receipt);
  const { rows } = await db.execute('SELECT * FROM enquiries');
  assert.equal(rows.length, 1);
  const [row] = rows;
  assert.equal(row.id, receipt.id);
  assert.equal(row.notification, 'pending');
  assert.equal(row.attempts, 1);
  for (const field of [...Object.values(enquiry), receipt.createdAt, receipt.id, receipt.status]) {
    assert.ok(notificationText(row).includes(field));
  }
  // Capture the real MIME output without contacting an external mail server.
  const capture = nodemailer.createTransport({ streamTransport: true, buffer: true });
  const email = await capture.sendMail(notificationMessage(row, 'site@example.org', 'team@example.org'));
  assert.deepEqual(email.envelope.to, ['team@example.org']);
  assert.equal(email.envelope.from, 'site@example.org');
  const mime = email.message.toString();
  assert.ok(mime.includes('Reply-To: ' + row.email));
  assert.ok(mime.includes('Hotel: ' + row.hotel_name));
  assert.ok(mime.includes(row.message));
  await db.execute('UPDATE enquiries SET retry_at = 0');
  let sends = 0;
  const send = async () => { sends++; return 'mock-message'; };
  await Promise.all([deliverPending(db, null, send), deliverPending(db, null, send)]);
  assert.equal(sends, 1);
  const accepted = (await db.execute('SELECT * FROM enquiries')).rows[0];
  assert.equal(accepted.notification, 'accepted');
  assert.equal(accepted.provider_id, 'mock-message');
  assert.ok(accepted.notified_at);
  db.close();
});

test('rejects bots, oversized bodies and invalid demo fields, then enforces the email quota', async t => {
  const post = await endpoint(t, async () => {});
  assert.equal((await post({ ...enquiry, website: 'spam' })).status, 400);
  assert.equal((await post({ ...enquiry, message: 'a'.repeat(21000) })).status, 413);
  assert.equal((await post({ ...enquiry, rooms: {} })).status, 422);
  for (let i = 0; i < 5; i++) assert.equal((await post(enquiry)).status, 201);
  assert.equal((await post(enquiry)).status, 429);
});

test('legacy records are retained without sending old enquiries', async () => {
  const { createClient } = await import('@libsql/client');
  const { mkdtempSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { pathToFileURL } = await import('node:url');
  const file = join(mkdtempSync(join(tmpdir(), 'staymatrix-test-')), 'test.sqlite');
  const old = createClient({ url: pathToFileURL(file).href });
  await old.execute('CREATE TABLE enquiries (id TEXT PRIMARY KEY, email TEXT, created_at TEXT)');
  await old.execute("INSERT INTO enquiries (id) VALUES ('old')");
  old.close();
  const db = await database(file)();
  const row = (await db.execute('SELECT * FROM enquiries')).rows[0];
  assert.equal(row.id, 'old');
  assert.equal(row.notification, 'legacy');
  assert.equal(row.status, 'new');
  db.close();
});
