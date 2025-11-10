// src/pages/ViewEmployees.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const employees = [
  { id: 1, name: "John Smith", dept: "IT", title: "Software Engineer" },
  { id: 2, name: "Mary Johnson", dept: "HR", title: "HR Officer" },
  { id: 3, name: "Robert Garcia", dept: "Finance", title: "Accountant" },
  { id: 4, name: "Patricia Brown", dept: "Marketing", title: "Marketing Lead" },
  { id: 5, name: "Michael Lee", dept: "IT", title: "System Administrator" },
  { id: 6, name: "Linda Davis", dept: "Sales", title: "Sales Executive" },
  { id: 7, name: "James Wilson", dept: "Operations", title: "Operations Manager" },
  { id: 8, name: "Barbara Martinez", dept: "Support", title: "Customer Support" },
  { id: 9, name: "William Taylor", dept: "IT", title: "QA Engineer" },
  { id: 10, name: "Elizabeth Anderson", dept: "Legal", title: "Legal Advisor" },
];

export default function ViewEmployees() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Employee Records</h1>

      {/* 🔹 Back to Main Page button */}
      <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
        ← Back to Main Page
      </button>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Job Title</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>
                  <Link to={`/employees/${emp.id}`} style={styles.link}>
                    {emp.name}
                  </Link>
                </td>
                <td>{emp.dept}</td>
                <td>{emp.title}</td>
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
    background: "#fff",
    color: "#000",
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
  },
  title: {
    fontSize: "26px",
    marginBottom: "20px",
    borderBottom: "2px solid #ddd",
    paddingBottom: "10px",
  },
  backBtn: {
    background: "#007bff", // blue
    color: "#fff", // white text
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "20px",
  },
  tableWrapper: {
    background: "#f9f9f9",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  link: {
    color: "#007bff",
    textDecoration: "none",
    fontWeight: "bold",
  },
};
