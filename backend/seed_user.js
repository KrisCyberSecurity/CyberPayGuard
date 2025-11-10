// backend/seed_user.js
const { Client } = require('pg');
require('dotenv').config();

async function seed() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log('Connected to DB');

    // Insert a test admin user
    await client.query(`
      INSERT INTO public.users (email, password_hash, full_name, role)
      VALUES (
        'admin@example.com',
        crypt('admin123', gen_salt('bf')),  -- bcrypt hash
        'Administrator',
        'admin'
      )
      ON CONFLICT (email) DO NOTHING;
    `);

    console.log('✅ Seed user inserted!');
  } catch (err) {
    console.error('❌ Seed error', err);
  } finally {
    await client.end();
  }
}

seed();
