import { productionDatabase } from '../backend/storage.mjs';
import { flushNotifications } from '../backend/notifications.mjs';

export default async function retry(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const secret = process.env.CRON_SECRET;
  if (!secret || req.method !== 'GET' || req.headers.authorization !== 'Bearer ' + secret) {
    return res.writeHead(401).end();
  }
  try {
    await flushNotifications(await productionDatabase());
    res.writeHead(204).end();
  } catch (error) {
    console.error('Notification retry failed', error.code || error.name);
    res.writeHead(503).end();
  }
}
