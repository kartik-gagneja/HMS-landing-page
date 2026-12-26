import { openMongo } from './mongodb.mjs';

if (!process.env.MONGODB_URI) {
  console.error('Set MONGODB_URI in the server environment first.');
  process.exitCode = 1;
} else {
  try {
    const store = await openMongo(process.env.MONGODB_URI);
    await store.close();
    console.log('HMS_landing_page collections and indexes are ready.');
  } catch (error) {
    console.error('Database initialization failed', error.code || error.name);
    process.exitCode = 1;
  }
}
