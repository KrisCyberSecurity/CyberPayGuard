// frontend/src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ---------- helper: password strength ---------- */
function getPasswordStrength(password) {
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isLongEnough = password.length >= 8;

  // simple rule: strong if all four categories + min length
  if (isLongEnough && hasUpper && hasLower && hasNumber && hasSpecial) return "strong";
  if (password.length >= 6 && ((hasUpper && hasNumber) || (hasLower && hasNumber) || (hasNumber && hasSpecial))) return "medium";
  if (!password) return "";
  return "weak";
}

/* ---------- Register component ---------- */
export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const strength = getPasswordStrength(password);
  const strengthColor =
    strength === "strong" ? "green" : strength === "medium" ? "orange" : "red";

  async function handleRegister(e) {
    e.preventDefault();
    setMessage("");

    // Extra safety: do not submit if password not strong
    if (strength !== "strong") {
      setMessage("Please use a stronger password (follow the rules).");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: "employee" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Registration failed");
        setLoading(false);
        return;
      }
      setMessage("Registered successfully — please login.");
      setLoading(false);
      setTimeout(() => nav("/login"), 1000);
    } catch (err) {
      setLoading(false);
      setMessage("Network error");
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ marginBottom: 16 }}>Register</h2>
      <form onSubmit={handleRegister}>
        <div style={{ marginBottom: 10 }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
          />
        </div>

        <div style={{ marginBottom: 8 }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
          />
        </div>

        {/* Live feedback */}
        {password && (
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontWeight: 600, color: strengthColor }}>
              {strength === "strong"
                ? "✅ Strong password"
                : strength === "medium"
                ? "⚠️ Medium password"
                : "❌ Weak password"}
            </div>
          </div>
        )}

        {/* Rules */}
        <div style={{ marginBottom: 12, color: "#444" }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Password rules:</div>
          <ul style={{ marginTop: 0 }}>
            <li>At least 8 characters</li>
            <li>At least 1 uppercase letter (A–Z)</li>
            <li>At least 1 lowercase letter (a–z)</li>
            <li>At least 1 number (0–9)</li>
            <li>At least 1 special character (e.g. ! @ # $ % ^ &amp; *)</li>
          </ul>
        </div>

        {/* Register button: DISABLED unless password is strong */}
        <button
          type="submit"
          disabled={strength !== "strong" || loading}
          style={{
            padding: "10px 14px",
            background: strength === "strong" ? "#007bff" : "#9bb8e7",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: strength === "strong" ? "pointer" : "not-allowed",
            opacity: loading ? 0.8 : 1,
          }}
        >
          {loading ? "Registering..." : "Register"}
        </button>

        {message && <div style={{ marginTop: 12, color: "red" }}>{message}</div>}
      </form>
    </div>
  );
}
