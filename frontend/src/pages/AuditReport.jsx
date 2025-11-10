import React from "react";
import { useNavigate } from "react-router-dom";

export default function AuditReport() {
  const nav = useNavigate();
  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <button onClick={() => nav("/dashboard")} style={backStyle}>← Back</button>
      <h2>Audit Report</h2>
      <p>This would trigger generation of an audit report. In demo, you can download a PDF or show logs.</p>
      <button style={actionStyle}>Download Demo Report</button>
    </div>
  );
}
const backStyle = { marginBottom: 12, padding: "6px 10px", borderRadius: 6, cursor: "pointer" };
const actionStyle = { padding: "10px 14px", background: "#457b9d", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" };
