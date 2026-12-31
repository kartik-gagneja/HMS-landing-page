import { app } from './src/app.js';
import { connectDatabase } from './src/config/database.js';
import { env } from './src/config/env.js';
import { bootstrapAdmins } from './src/services/admin-bootstrap.service.js';

try {
  await connectDatabase();

  // Automatically create configured Admin accounts.
  await bootstrapAdmins();

  app.listen(env.PORT, () => {
    console.log(`StayMatrix API listening on port ${env.PORT}`);
  });
} catch (error) {
  console.error('Backend startup failed:', error.message);
  process.exit(1);
}