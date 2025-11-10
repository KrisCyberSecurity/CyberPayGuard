// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard"; // ✅ employee dashboard
import ComputeSalaries from "./pages/ComputeSalaries";
import ViewEmployees from "./pages/ViewEmployees";
import ProcessTransactions from "./pages/ProcessTransactions";
import AuditReport from "./pages/AuditReport";
import EmployeeDetail from "./pages/EmployeeDetail";
import Register from "./pages/Register";

/** 🔐 Protected route wrapper */
function Protected({ children }) {
  const token = localStorage.getItem("accessToken");
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const tokenExists = !!localStorage.getItem("accessToken");

  return (
    <BrowserRouter>
      <Routes>
        {/* 🔸 Root route: redirect depending on auth */}
        <Route
          path="/"
          element={<Navigate to={tokenExists ? "/redirect" : "/login"} replace />}
        />

        {/* 🔸 Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔸 Role-based redirect page */}
        <Route
          path="/redirect"
          element={
            <Protected>
              <RoleRedirect />
            </Protected>
          }
        />

        {/* 🔹 Admin dashboard */}
        <Route
          path="/dashboard"
          element={
            <Protected>
              <Dashboard />
            </Protected>
          }
        />

        {/* 🔹 Employee dashboard */}
        <Route
          path="/employee-dashboard"
          element={
            <Protected>
              <EmployeeDashboard />
            </Protected>
          }
        />

        {/* 🔹 Other protected pages */}
        <Route
          path="/compute"
          element={
            <Protected>
              <ComputeSalaries />
            </Protected>
          }
        />
        <Route
          path="/employees"
          element={
            <Protected>
              <ViewEmployees />
            </Protected>
          }
        />
        <Route
          path="/employees/:id"
          element={
            <Protected>
              <EmployeeDetail />
            </Protected>
          }
        />
        <Route
          path="/transactions"
          element={
            <Protected>
              <ProcessTransactions />
            </Protected>
          }
        />
        <Route
          path="/audit"
          element={
            <Protected>
              <AuditReport />
            </Protected>
          }
        />

        {/* 🔸 fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

/** 🔄 Redirects user based on backend role or email */
function RoleRedirect() {
  const [redirect, setRedirect] = React.useState(null);

  React.useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      setRedirect("/login");
      return;
    }

    fetch("http://localhost:4000/api/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("User Data:", data);

        // ✅ First, check backend role
        if (data?.role === "admin" || data?.email === "kriseduria@gmail.com") {
          setRedirect("/dashboard"); // Admin or main account
        } else if (data?.role === "employee") {
          setRedirect("/employee-dashboard"); // Employee route
        } else {
          // default for unknown roles
          setRedirect("/login");
        }
      })
      .catch((err) => {
        console.error("Role redirect error:", err);
        setRedirect("/login");
      });
  }, []);

  if (!redirect) return <p style={{ textAlign: "center", marginTop: "40px" }}>Loading...</p>;
  return <Navigate to={redirect} replace />;
}
