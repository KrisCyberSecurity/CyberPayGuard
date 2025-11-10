// setup_mfa.js
const { Client } = require('pg');
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
require('dotenv').config();

(async () => {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();

  const userEmail = 'kriseduria@gmail.com';

  // 1. Generate TOTP secret
  const secret = speakeasy.generateSecret({
    name: `CyberPayGuard (${userEmail})`,
    length: 20,
  });

  // 2. Save secret in DB
  await client.query(
    'UPDATE users SET mfa_secret=$1, mfa_enabled=true WHERE email=$2',
    [secret.base32, userEmail]
  );

  console.log('Base32 Secret (store in DB):', secret.base32);

  // 3. Generate QR code
  const otpauth_url = secret.otpauth_url;
  const qr = await qrcode.toDataURL(otpauth_url);

  console.log('\nScan this QR code in Google Authenticator:\n');
  console.log(qr);

  await client.end();
})();
