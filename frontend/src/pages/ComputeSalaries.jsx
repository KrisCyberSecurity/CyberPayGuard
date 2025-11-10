// src/pages/ComputeSalaries.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ComputeSalaries() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    id: "",
    jobTitle: "",
    basicSalary: "",
    allowances: "",
    bonuses: "",
    tax: "",
    retirement: "",
    otherDeductions: "",
    overtimeHours: "",
    overtimeRate: "",
    hoursWorked: "",
    bankAccount: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Computations
  const grossSalary =
    Number(form.basicSalary) +
    Number(form.allowances) +
    Number(form.bonuses) +
    Number(form.overtimeHours) * Number(form.overtimeRate);

  const totalDeductions =
    Number(form.tax) + Number(form.retirement) + Number(form.otherDeductions);

  const netSalary = grossSalary - totalDeductions;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Compute Salaries</h1>
          <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
            ← Back to Main Page
          </button>
        </div>

        <div style={styles.grid}>
          {/* 1. Employee Info */}
          <div style={styles.card}>
            <h2>1. Employee Info</h2>
            <label>Employee Name</label>
            <input
              style={styles.input}
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
            <label>Employee ID</label>
            <input
              style={styles.input}
              type="text"
              name="id"
              value={form.id}
              onChange={handleChange}
            />
            <label>Job Title</label>
            <input
              style={styles.input}
              type="text"
              name="jobTitle"
              value={form.jobTitle}
              onChange={handleChange}
            />
          </div>

          {/* 2. Salary Details */}
          <div style={styles.card}>
            <h2>2. Salary Details</h2>
            <label>Basic Salary</label>
            <input
              style={styles.input}
              type="number"
              name="basicSalary"
              value={form.basicSalary}
              onChange={handleChange}
            />
            <label>Allowances</label>
            <input
              style={styles.input}
              type="number"
              name="allowances"
              value={form.allowances}
              onChange={handleChange}
            />
            <label>Bonuses</label>
            <input
              style={styles.input}
              type="number"
              name="bonuses"
              value={form.bonuses}
              onChange={handleChange}
            />
          </div>

          {/* 3. Deductions */}
          <div style={styles.card}>
            <h2>3. Deductions</h2>
            <label>Tax Deductions</label>
            <input
              style={styles.input}
              type="number"
              name="tax"
              value={form.tax}
              onChange={handleChange}
            />
            <label>Retirement/Insurance Contributions</label>
            <input
              style={styles.input}
              type="number"
              name="retirement"
              value={form.retirement}
              onChange={handleChange}
            />
            <label>Other Deductions</label>
            <input
              style={styles.input}
              type="number"
              name="otherDeductions"
              value={form.otherDeductions}
              onChange={handleChange}
            />
          </div>

          {/* 4. Overtime & Hours */}
          <div style={styles.card}>
            <h2>4. Overtime & Hours</h2>
            <label>Overtime Hours</label>
            <input
              style={styles.input}
              type="number"
              name="overtimeHours"
              value={form.overtimeHours}
              onChange={handleChange}
            />
            <label>Overtime Rate</label>
            <input
              style={styles.input}
              type="number"
              name="overtimeRate"
              value={form.overtimeRate}
              onChange={handleChange}
            />
            <label>Total Hours Worked</label>
            <input
              style={styles.input}
              type="number"
              name="hoursWorked"
              value={form.hoursWorked}
              onChange={handleChange}
            />
          </div>

          {/* 5. Net Salary */}
          <div style={styles.cardWide}>
            <h2>5. Net Salary</h2>
            <p><strong>Gross Salary:</strong> ₱{grossSalary.toLocaleString()}</p>
            <p><strong>Total Deductions:</strong> ₱{totalDeductions.toLocaleString()}</p>
            <p><strong>Net Salary:</strong> ₱{netSalary.toLocaleString()}</p>
          </div>

          {/* 6. Payment Method */}
          <div style={styles.card}>
            <h2>6. Payment Method</h2>
            <label>Bank Account Info</label>
            <input
              style={styles.input}
              type="text"
              name="bankAccount"
              value={form.bankAccount}
              onChange={handleChange}
            />
          </div>

          {/* 7. Approval */}
          <div style={styles.card}>
            <h2>7. Approval/Processing</h2>
            <button
              style={styles.approveBtn}
              onClick={() =>
                alert(
                  `✅ Salary for ${form.name || "Employee"} approved!\nNet Salary: ₱${netSalary.toLocaleString()}`
                )
              }
            >
              Approve Salary
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    justifyContent: "center", // center horizontally
    background: "#fff",
    minHeight: "100vh",
    padding: "20px",
  },
  container: {
    width: "90%",
    maxWidth: "1100px",
    color: "#000",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    alignItems: "center",
  },
  title: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  backBtn: {
    background: "#007bff",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "15px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "6px",
    padding: "12px",
    background: "#f9f9f9",
    fontSize: "14px",
  },
  cardWide: {
    gridColumn: "span 2",
    border: "1px solid #ddd",
    borderRadius: "6px",
    padding: "12px",
    background: "#f1f1f1",
    fontSize: "14px",
  },
  input: {
    display: "block",
    marginBottom: "8px",
    padding: "5px",
    width: "100%",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "13px",
  },
  approveBtn: {
    background: "#28a745",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
    width: "100%",
  },
};
