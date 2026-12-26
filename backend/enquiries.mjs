import { createHash, randomUUID } from 'node:crypto';
import { validateEnquiry } from '../frontend/src/enquiryValidation.mjs';
import { database, productionDatabase, save } from './storage.mjs';
import { deliverPending } from './notifications.mjs';

const maxBytes = 20000;
const hash = value => createHash('sha256').update(value).digest('hex');

async function parseBody(req) {
  // Vercel may supply parsed JSON. Vite and the standalone server supply a stream.
  if (req.body !== undefined) {
    if (typeof req.body === 'string' || Buffer.isBuffer(req.body)) {
      if (Buffer.byteLength(req.body) > maxBytes) throw new RangeError();
      return JSON.parse(req.body.toString());
    }
    if (Buffer.byteLength(JSON.stringify(req.body)) > maxBytes) throw new RangeError();
    return req.body;
  }
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw new RangeError();
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export function enquiryHandler(file, notify = deliverPending) {
  const getDB = file ? database(file) : productionDatabase;
  return async (req, res) => {
    function reply(status, data) {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(data));
    }
    if (req.method !== 'POST') return reply(405, { error: 'POST required' });
    if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json')
      return reply(415, { error: 'JSON required' });

    let body;
    try {
      body = await parseBody(req);
    } catch (error) {
      if (error instanceof RangeError) return reply(413, { error: 'Request too large' });
      return reply(400, { error: 'Invalid request' });
    }
    if (!body || typeof body !== 'object' || Array.isArray(body) || body.website)
      return reply(400, { error: 'Invalid enquiry' });
    const errors = validateEnquiry(body);
    if (Object.keys(errors).length) return reply(422, { errors });
    if (body.requestId !== undefined && (typeof body.requestId !== 'string' || !/^[a-f0-9-]{36}$/i.test(body.requestId)))
      return reply(400, { error: 'Invalid request ID' });

    const details = {
      hotelName: body.hotelName.trim(), email: body.email.trim(), phone: body.phone.trim(),
      type: body.type, message: body.message.trim(),
      contactName: body.contactName?.trim() || null, rooms: body.rooms || null,
    };
    const id = randomUUID();
    const key = hash(JSON.stringify([body.requestId || id, details]));
    const ip = process.env.VERCEL ? req.headers['x-vercel-forwarded-for'] : req.socket.remoteAddress;
    const source = hash((process.env.ENQUIRY_RATE_SECRET || '') + (ip || 'unknown'));
    let db, saved;
    try {
      db = await getDB();
      saved = await save(db, { ...details, key, id, source });
    } catch (error) {
      console.error('Enquiry storage unavailable', error.code || error.name);
      return reply(503, { error: 'Unable to save enquiry' });
    }
    if (!saved.record) {
      res.setHeader('Retry-After', '600');
      return reply(429, { error: 'Too many enquiries. Please try again in 10 minutes.' });
    }
    if (saved.fresh) {
      try {
        await notify(db, id);
      } catch (error) {
        // The durable job remains queued. A mail outage must never undo a saved enquiry.
        console.error('Notification deferred', error.code || error.name);
      }
    }
    const record = saved.record;
    reply(saved.fresh ? 201 : 200, { id: record.id, createdAt: record.created_at, status: record.status });
  };
}
