// src/pages/EmployeeDashboard.jsx
import React from "react";

export default function EmployeeDashboard() {
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    window.location.href = "/login";
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Employee Dashboard</h1>
        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Welcome to CyberPayGuard</h2>
        <p>Your payroll, attendance, and benefits are displayed below.</p>
      </div>

      <div style={styles.grid}>
        <div style={styles.box}>
          <h3>📄 Payslips</h3>
          <p>View your latest salary breakdowns and deductions.</p>
        </div>
        <div style={styles.box}>
          <h3>🕒 Attendance</h3>
          <p>Check your logged hours and leave balances.</p>
        </div>
        <div style={styles.box}>
          <h3>🏥 Benefits</h3>
          <p>See your health insurance and retirement plans.</p>
        </div>
        <div style={styles.box}>
          <h3>💬 Support</h3>
          <p>Contact HR or IT for assistance.</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#ffffff",
    color: "#000000",
    minHeight: "100vh",
    padding: "40px 80px",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
  },
  logoutBtn: {
    background: "#e63946",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  card: {
    background: "#f9f9f9",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    marginBottom: "30px",
  },
  sectionTitle: {
    marginBottom: "10px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  box: {
    background: "#f5f5f5",
    borderRadius: "8px",
    padding: "20px",
    border: "1px solid #ddd",
    textAlign: "left",
    transition: "0.2s",
  },
};
