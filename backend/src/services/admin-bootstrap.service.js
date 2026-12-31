import Admin from '../models/Admin.js';
import { env } from '../config/env.js';

export async function bootstrapAdmins() {
  let accounts;

  try {
    accounts = JSON.parse(env.ADMIN_ACCOUNTS_JSON);
  } catch {
    throw new Error('ADMIN_ACCOUNTS_JSON contains invalid JSON.');
  }

  if (!Array.isArray(accounts)) {
    throw new Error('ADMIN_ACCOUNTS_JSON must be an array.');
  }

  const configuredEmails = new Set();

  // Validate all accounts before creating any.
  for (const account of accounts) {
    const name = account?.name?.trim();
    const email = account?.email?.trim().toLowerCase();

    if (!name || !email) {
      throw new Error('Every Admin requires a name and email.');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error(`Invalid Admin email: ${email}`);
    }

    if (configuredEmails.has(email)) {
      throw new Error(`Duplicate Admin email: ${email}`);
    }

    configuredEmails.add(email);
  }

  for (const account of accounts) {
    const name = account.name.trim();
    const email = account.email.trim().toLowerCase();

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      console.log(`Admin already exists, skipped: ${email}`);
      continue;
    }

    try {
      await Admin.create({
        name,
        email,
        role: 'admin',
        isActive: true
      });

      console.log(`Admin created: ${email}`);
    } catch (error) {
      if (error.code === 11000) {
        console.log(`Admin already exists, skipped: ${email}`);
        continue;
      }

      throw error;
    }
  }

  console.log('Admin bootstrap completed.');
}