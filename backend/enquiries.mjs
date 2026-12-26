import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { validateEnquiry } from '../frontend/src/enquiryValidation.mjs';

const fields = ['hotelName', 'email', 'phone', 'type', 'message'];
const defaultFile = fileURLToPath(new URL('./data/enquiries.sqlite', import.meta.url));

// Open storage on the first valid submission, outside the public frontend directory.
function prepareInsert(file) {
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(file);
  db.exec(`CREATE TABLE IF NOT EXISTS enquiries (
    id TEXT PRIMARY KEY, created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    hotel_name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
    enquiry_type TEXT NOT NULL, message TEXT NOT NULL
  )`);
  return db.prepare('INSERT INTO enquiries (id, hotel_name, email, phone, enquiry_type, message) VALUES (?, ?, ?, ?, ?, ?)');
}

export function enquiryHandler(file = process.env.ENQUIRY_DB_PATH || defaultFile) {
  let insert;
  return async (req, res) => {
    function reply(status, data) {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(data));
    }
    if (req.method !== 'POST') return reply(405, { error: 'POST required' });
    if (req.headers['content-type']?.split(';')[0] !== 'application/json')
      return reply(415, { error: 'JSON required' });

    let body;
    try {
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 20000) return reply(413, { error: 'Request too large' });
        chunks.push(chunk);
      }
      body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
      return reply(400, { error: 'Invalid request' });
    }

    if (!body || typeof body !== 'object' || Array.isArray(body))
      return reply(400, { error: 'Expected an enquiry object' });
    const errors = validateEnquiry(body);
    if (Object.keys(errors).length) return reply(422, { errors });

    try {
      insert ??= prepareInsert(file);
      const id = randomUUID();
      insert.run(id, ...fields.map(key => body[key].trim()));
      reply(201, { id });
    } catch (error) {
      // Never log guest contact details or echo database errors to the browser.
      console.error('Enquiry database write failed', error.code);
      reply(503, { error: 'Unable to save enquiry' });
    }
  };
}
