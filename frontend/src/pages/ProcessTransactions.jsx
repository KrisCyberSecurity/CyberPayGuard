import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProcessTransactions() {
  const nav = useNavigate();
  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <button onClick={() => nav("/dashboard")} style={backStyle}>← Back</button>
      <h2>Process Transactions</h2>
      <p>Demo: process payroll transactions here.</p>
      <button style={actionStyle}>Process (demo)</button>
    </div>
  );
}
const backStyle = { marginBottom: 12, padding: "6px 10px", borderRadius: 6, cursor: "pointer" };
const actionStyle = { padding: "10px 14px", background: "#1d3557", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" };
