// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";

export default function Dashboard() {
  const [payrollData, setPayrollData] = useState([]);

  useEffect(() => {
    // Simulated payroll data (mock-up)
    const mockPayroll = [
      {
        period: "September 2025",
        grossPay: 50000,
        deductions: 5000,
        netPay: 45000,
      },
      {
        period: "August 2025",
        grossPay: 50000,
        deductions: 4800,
        netPay: 45200,
      },
    ];
    setPayrollData(mockPayroll);
  }, []);

  // 🔹 Logout handler
  const handleLogout = () => {
    localStorage.removeItem("accessToken"); // remove saved token
    window.location.reload(); // refresh page → show Login page
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <h1 style={styles.title}>Welcome, Kris Eduria</h1>
        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div style={styles.employeeCard}>
        <p>
          <strong>Position:</strong> Software Developer
        </p>
        <p>
          <strong>Department:</strong> IT
        </p>
        <p>
          <strong>Date Hired:</strong> January 10, 2023
        </p>
      </div>
      <p style={styles.subtitle}>Your Payroll Records:</p>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Pay Period</th>
              <th>Gross Pay</th>
              <th>Deductions</th>
              <th>Net Pay</th>
            </tr>
          </thead>
          <tbody>
            {payrollData.map((item, index) => (
              <tr key={index}>
                <td>{item.period}</td>
                <td>₱{item.grossPay.toLocaleString()}</td>
                <td>₱{item.deductions.toLocaleString()}</td>
                <td>₱{item.netPay.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    background: "#ffffff", // white background
    color: "#000000", // black text
    minHeight: "100vh",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  title: {
    fontSize: "28px",
    marginBottom: "10px",
  },
  logoutBtn: {
    padding: "8px 16px",
    backgroundColor: "#e63946",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  subtitle: {
    color: "#000", // black text
    margin: "20px 0",
  },
  employeeCard: {
    background: "#f9f9f9", // very light gray card background
    color: "#000", // black text
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    marginBottom: "20px",
    maxWidth: "400px",
  },
  tableWrapper: {
    background: "#f9f9f9", // light card for table
    color: "#000",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};
