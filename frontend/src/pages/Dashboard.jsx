// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();
  const [payrollData, setPayrollData] = useState([]);
  const [threatData, setThreatData] = useState([]);

  useEffect(() => {
    // mock payroll
    setPayrollData([
      { period: "Sep 2025", grossPay: 50000, deductions: 5000, netPay: 45000 },
      { period: "Aug 2025", grossPay: 50000, deductions: 4800, netPay: 45200 },
    ]);
    // mock threat data
    setThreatData([
      { hour: "00", threats: 2 },
      { hour: "06", threats: 4 },
      { hour: "12", threats: 8 },
      { hour: "18", threats: 12 },
      { hour: "24", threats: 15 },
    ]);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    navigate("/login", { replace: true });
  };

  return (
    <div style={styles.outer}>
      {/* small logout top-right (above title) */}
      <button style={styles.logoutSmall} onClick={handleLogout}>Logout</button>

      {/* main header/title centered */}
      <header style={styles.header}>
        <div style={styles.logo}>CyberPayGuard</div>
        <div style={styles.headerRight}> {/* placeholder for user info */} </div>
      </header>

      {/* GRID: three columns (landscape) */}
      <div style={styles.grid}>
        {/* left: payroll actions */}
        <div style={styles.cardLeft}>
          <h3 style={styles.cardTitle}>Payroll Processing</h3>
          <button style={styles.actionBtn} onClick={() => navigate("/compute")}>Compute Salaries</button>
          <button style={styles.actionBtn} onClick={() => navigate("/employees")}>View Employee Records</button>
          <button style={styles.actionBtn} onClick={() => navigate("/transactions")}>Process Transactions</button>
          <p style={styles.smallNote}>Upcoming Payroll: 15/10/2025<br/>Total Employees: 5,500</p>
        </div>

        {/* middle: employee overview + payroll table */}
        <div style={styles.cardMain}>
          <h3 style={styles.cardTitle}>Employee Records Overview</h3>

          <div style={styles.employeeCard}>
            <p><strong>Name:</strong> Kris Eduria</p>
            <p><strong>Position:</strong> Software Developer</p>
            <p><strong>Department:</strong> IT</p>
            <p><strong>Hired:</strong> 10 Jan 2023</p>
          </div>

          <h4 style={{ marginTop: 12 }}>Payroll Records</h4>
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Pay Period</th>
                  <th>Gross</th>
                  <th>Deductions</th>
                  <th>Net</th>
                </tr>
              </thead>
              <tbody>
                {payrollData.map((r, i) => (
                  <tr key={i}>
                    <td>{r.period}</td>
                    <td>₱{r.grossPay.toLocaleString()}</td>
                    <td>₱{r.deductions.toLocaleString()}</td>
                    <td>₱{r.netPay.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* right: security & audit */}
        <div style={styles.cardRight}>
          <h3 style={styles.cardTitle}>Security & Audit</h3>
          <div style={{ marginBottom: 12 }}>
            <p><strong>[18:20]</strong> Unauthorized login — Denied</p>
            <p><strong>[12:03]</strong> Payroll export — Admin</p>
            <p><strong>[08:15]</strong> Employee update — Success</p>
          </div>

          <h4>Threats Detected (24h)</h4>
          <div style={{ width: "100%", height: 140 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={threatData}>
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="threats" stroke="#e63946" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <button style={styles.reportBtn} onClick={() => navigate("/audit")}>Generate Audit Report</button>
        </div>
      </div>
    </div>
  );
}

/* STYLES: landscape oriented, smaller logout, grid is horizontal */
const styles = {
  outer: {
    minHeight: "100vh",
    boxSizing: "border-box",
    padding: 20,
    background: "#ffffff",
    color: "#000000",
    position: "relative", // for absolute small logout
    maxWidth: 1300,
    margin: "0 auto",
  },
  logoutSmall: {
    position: "absolute",
    top: 10,
    right: 12,
    padding: "6px 10px",
    fontSize: 12,
    borderRadius: 6,
    background: "#e63946",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  logo: { fontSize: 20, fontWeight: 700 },
  grid: {
    display: "grid",
    gridTemplateColumns: "300px 1fr 360px", // left, main, right - landscape layout
    gap: 18,
    alignItems: "start",
  },
  cardLeft: {
    background: "#f7f7f7",
    padding: 16,
    borderRadius: 8,
    boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
    height: "fit-content",
  },
  cardMain: {
    background: "#fafafa",
    padding: 16,
    borderRadius: 8,
    boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
  },
  cardRight: {
    background: "#f7f7f7",
    padding: 16,
    borderRadius: 8,
    boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
    height: "fit-content",
  },
  cardTitle: { marginTop: 0, marginBottom: 12 },
  actionBtn: {
    display: "block",
    width: "100%",
    margin: "8px 0",
    padding: 10,
    backgroundColor: "#1d3557",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 14,
  },
  smallNote: { fontSize: 13, color: "#333", marginTop: 10 },
  employeeCard: {
    background: "#fff",
    padding: 12,
    borderRadius: 6,
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    maxWidth: 420,
  },
  tableWrapper: { overflowX: "auto", marginTop: 8 },
  table: { width: "100%", borderCollapse: "collapse" },
  reportBtn: {
    marginTop: 12,
    padding: 10,
    width: "100%",
    backgroundColor: "#457b9d",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};
