// backend/src/server.js
require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const speakeasy = require('speakeasy');
const { pool } = require('./db');

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
app.use(limiter);

// Helper to sign JWT tokens
function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' });
}

// ✅ REGISTER ENDPOINT (default role = employee)
app.post('/api/auth/register', async (req, res) => {
  let { email, password, role } = req.body || {};
  if (!email || !password)
    return res.status(400).json({ error: 'Missing required fields' });

  // Default role to 'employee' if not provided
  if (!role) role = 'employee';

  try {
    const checkUser = await pool.query('SELECT * FROM users WHERE email=$1', [email]);
    if (checkUser.rows.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      `INSERT INTO users (id, email, password_hash, role, mfa_enabled)
       VALUES (gen_random_uuid(), $1, $2, $3, false)`,
      [email, hashedPassword, role]
    );

    return res.json({ message: `User registered successfully as ${role}` });
  } catch (err) {
    console.error('Registration error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// =============== LOGIN ===============
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password)
    return res.status(400).json({ error: 'Missing email or password' });

  try {
    const q = await pool.query(
      'SELECT id, password_hash, role, mfa_enabled FROM users WHERE email=$1',
      [email]
    );
    if (q.rows.length === 0)
      return res.status(401).json({ error: 'Invalid credentials' });

    const user = q.rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match)
      return res.status(401).json({ error: 'Invalid credentials' });

    if (user.mfa_enabled) {
      return res.json({ mfa_required: true, email });
    }

    const accessToken = signToken({ sub: user.id, role: user.role, email });
    return res.json({ accessToken, role: user.role }); // ✅ Include role
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// =============== MFA VERIFY ===============
app.post('/api/auth/mfa-verify', async (req, res) => {
  const { email, mfa_code } = req.body || {};
  if (!email || !mfa_code)
    return res.status(400).json({ error: 'Missing email or mfa_code' });

  try {
    const r = await pool.query(
      'SELECT id, role, mfa_secret, mfa_enabled FROM users WHERE email=$1',
      [email]
    );
    if (r.rows.length === 0)
      return res.status(400).json({ error: 'User not found' });

    const user = r.rows[0];
    if (!user.mfa_enabled || !user.mfa_secret)
      return res.status(400).json({ error: 'MFA not enabled' });

    const valid = speakeasy.totp.verify({
      secret: user.mfa_secret,
      encoding: 'base32',
      token: mfa_code,
      window: 1,
    });

    if (!valid) return res.status(401).json({ error: 'Invalid MFA code' });

    const accessToken = signToken({ sub: user.id, role: user.role, email });
    return res.json({ accessToken, role: user.role });
  } catch (err) {
    console.error('MFA verify error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// =============== AUTH MIDDLEWARE ===============
function authenticate(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer '))
    return res.status(401).json({ error: 'Missing token' });
  const token = auth.split(' ')[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
    if (err) return res.status(401).json({ error: 'Invalid token' });
    req.user = payload;
    next();
  });
}

// =============== PROTECTED ROUTE ===============
app.get('/api/me', authenticate, async (req, res) => {
  try {
    const userId = req.user.sub;
    const u = await pool.query(
      'SELECT id, email, role, full_name FROM users WHERE id=$1',
      [userId]
    );

    if (u.rows.length === 0)
      return res.status(404).json({ error: 'User not found' });

    const user = u.rows[0];

    // Always include role so frontend knows where to redirect
    let response = {
      id: user.id,
      email: user.email,
      role: user.role || 'employee',
      full_name: user.full_name || 'No name provided',
    };

    // If employee, attach payroll info
    if (user.role === 'employee') {
      const e = await pool.query(
        'SELECT id, first_name, last_name, email FROM employees WHERE email=$1',
        [user.email]
      );
      const employee = e.rows[0] || null;
      let payroll = [];
      if (employee) {
        const p = await pool.query(
          'SELECT * FROM payroll_records WHERE employee_id=$1 ORDER BY payroll_period_end DESC',
          [employee.id]
        );
        payroll = p.rows;
      }
      response.employee = employee;
      response.payroll = payroll;
    }

    return res.json(response);
  } catch (err) {
    console.error('Error in /api/me:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// =============== SERVER START ===============
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
