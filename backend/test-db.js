const { Client } = require('pg');
require('dotenv').config();

(async () => {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  try {
    await client.connect();
    console.log('Connected to', process.env.DATABASE_URL);

    const db = await client.query('SELECT current_database(), current_schema();');
    console.log('Database + schema:', db.rows);

    const tables = await client.query(`
      SELECT table_name FROM information_schema.tables WHERE table_schema='public';
    `);
    console.log('Tables in public schema:', tables.rows);
  } catch (err) {
    console.error(err);
  } finally {
    await client.end();
  }
})();
