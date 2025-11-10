import React, { useState } from 'react';

/* ---------- simple password strength helper ---------- */
function getPasswordStrength(password) {
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isLongEnough = password.length >= 8;

  if (!password) return '';
  if (isLongEnough && hasUpper && hasLower && hasNumber && hasSpecial) return 'strong';
  if (password.length >= 6) return 'medium';
  return 'weak';
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  // MFA states
  const [mfaStage, setMfaStage] = useState(false);
  const [mfaCode, setMfaCode] = useState('');

  // ========== LOGIN (first step) ==========
  async function handleSubmit(e) {
    e.preventDefault();
    setErr('');
    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      // If MFA required
      if (data.mfa_required) {
        setMfaStage(true);
        setErr('MFA code required — please enter the code from your Authenticator app.');
        return;
      }

      // ✅ If successful login
      if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('userRole', data.role || '');
        localStorage.setItem('userEmail', email);

        // ✅ Redirect based on role or email
        if (email === 'kriseduria@gmail.com' || data.role === 'admin') {
          window.location.href = '/dashboard'; // Admin dashboard
        } else {
          window.location.href = '/employee-dashboard'; // Employee dashboard
        }
        return;
      }

      // Otherwise error
      setErr(data.error || 'Login failed');
    } catch (err) {
      console.error(err);
      setErr('Network error');
    }
  }

  // ========== VERIFY MFA (second step) ==========
  async function verifyMfa() {
    setErr('');
    try {
      const res = await fetch('http://localhost:4000/api/auth/mfa-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, mfa_code: mfaCode })
      });
      const data = await res.json();

      if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('userRole', data.role || '');
        localStorage.setItem('userEmail', email);

        if (email === 'kriseduria@gmail.com' || data.role === 'admin') {
          window.location.href = '/dashboard';
        } else {
          window.location.href = '/employee-dashboard';
        }
        return;
      }

      setErr(data.error || 'Invalid MFA code');
    } catch (err) {
      setErr('Network error verifying MFA');
    }
  }

  const strength = getPasswordStrength(password);
  const strengthColor =
    strength === 'strong' ? 'green' : strength === 'medium' ? 'orange' : 'red';

  return (
    <div
      style={{
        maxWidth: 420,
        margin: '60px auto',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif'
      }}
    >
      <h2 style={{ marginBottom: 20 }}>CyberPayGuard — Login</h2>

      {/* Step 1: Email + Password */}
      {!mfaStage && (
        <form onSubmit={handleSubmit}>
          <div>
            <input
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                padding: 8,
                borderRadius: 5,
                border: '1px solid #ccc'
              }}
            />
          </div>
          <div style={{ marginTop: 8 }}>
            <input
              placeholder="Password"
              value={password}
              type="password"
              onChange={e => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: 8,
                borderRadius: 5,
                border: '1px solid #ccc'
              }}
            />
          </div>

          {/* ---------- Password strength feedback (simple) ---------- */}
          {password && (
            <div style={{ marginTop: 8 }}>
              <span style={{ color: strengthColor, fontWeight: 600 }}>
                {strength === 'strong'
                  ? '✅ Strong password'
                  : strength === 'medium'
                  ? '⚠️ Medium password'
                  : '❌ Weak password'}
              </span>
            </div>
          )}

          <button
            style={{
              marginTop: 12,
              padding: '8px 12px',
              background: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: 5,
              cursor: 'pointer'
            }}
          >
            Sign in
          </button>
          {err && <div style={{ color: 'red', marginTop: 8 }}>{err}</div>}
        </form>
      )}

      {/* Step 2: MFA */}
      {mfaStage && (
        <div style={{ marginTop: 20 }}>
          <input
            type="text"
            placeholder="Enter MFA code"
            value={mfaCode}
            onChange={e => setMfaCode(e.target.value)}
            style={{
              width: '100%',
              padding: 8,
              borderRadius: 5,
              border: '1px solid #ccc'
            }}
          />
          <button
            onClick={verifyMfa}
            style={{
              marginTop: 12,
              padding: '8px 12px',
              background: '#28a745',
              color: '#fff',
              border: 'none',
              borderRadius: 5,
              cursor: 'pointer'
            }}
          >
            Verify Code
          </button>
          {err && <div style={{ color: 'red', marginTop: 8 }}>{err}</div>}
        </div>
      )}

      <p style={{ marginTop: 12, color: '#555' }}>
        Demo credentials: <b>test.employee@company.com</b> / <b>Password123!</b>
      </p>

      {/* Register link */}
      <p style={{ marginTop: 10 }}>
        Don't have an account?{' '}
        <a href="/register" style={{ color: '#007bff', textDecoration: 'none' }}>
          Register here
        </a>
      </p>
    </div>
  );
}
