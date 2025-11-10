// src/pages/EmployeeDetail.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// 🔹 Mock employee records (10 employees)
const employees = {
  1: {
    name: "John Smith",
    personal: {
      id: "EMP001",
      dob: "1990-02-15",
      phone: "09171234567",
      email: "john.smith@email.com",
      address: "123 Main St, Manila"
    },
    job: {
      title: "Software Engineer",
      dept: "IT",
      manager: "Jane Doe",
      hireDate: "2018-06-01"
    },
    payroll: {
      salary: "₱60,000",
      frequency: "Monthly",
      bank: "BPI •••• 1234",
      tax: "Single, 2 exemptions"
    },
    leave: {
      vacation: "10 days",
      sick: "5 days",
      attendance: "98%"
    },
    benefits: {
      health: "Maxicare HMO",
      retirement: "401(k) equivalent"
    },
    compliance: {
      ssn: "XXX-XX-1234",
      visa: "N/A (Citizen)"
    }
  },
  2: {
    name: "Mary Johnson",
    personal: {
      id: "EMP002",
      dob: "1992-07-11",
      phone: "09184561234",
      email: "mary.johnson@email.com",
      address: "45 Katipunan Ave, QC"
    },
    job: {
      title: "HR Officer",
      dept: "Human Resources",
      manager: "Anna Cruz",
      hireDate: "2020-09-15"
    },
    payroll: {
      salary: "₱40,000",
      frequency: "Monthly",
      bank: "BDO •••• 5678",
      tax: "Married, 1 exemption"
    },
    leave: {
      vacation: "12 days",
      sick: "6 days",
      attendance: "97%"
    },
    benefits: {
      health: "Intellicare HMO",
      retirement: "Gov. Pension + 401(k)"
    },
    compliance: {
      ssn: "XXX-XX-5678",
      visa: "N/A (Citizen)"
    }
  },
  3: {
    name: "Robert Garcia",
    personal: {
      id: "EMP003",
      dob: "1988-05-20",
      phone: "09182345678",
      email: "robert.garcia@email.com",
      address: "Cebu City, Philippines"
    },
    job: {
      title: "Accountant",
      dept: "Finance",
      manager: "Carlos Santos",
      hireDate: "2016-03-12"
    },
    payroll: {
      salary: "₱55,000",
      frequency: "Monthly",
      bank: "Metrobank •••• 8888",
      tax: "Single, 1 exemption"
    },
    leave: {
      vacation: "15 days",
      sick: "7 days",
      attendance: "96%"
    },
    benefits: {
      health: "PhilHealth + HMO",
      retirement: "Company Pension"
    },
    compliance: {
      ssn: "XXX-XX-3344",
      visa: "N/A (Citizen)"
    }
  },
  4: {
    name: "Patricia Brown",
    personal: {
      id: "EMP004",
      dob: "1991-09-02",
      phone: "09193456781",
      email: "patricia.brown@email.com",
      address: "Makati City, Philippines"
    },
    job: {
      title: "Marketing Lead",
      dept: "Marketing",
      manager: "Leo Mendoza",
      hireDate: "2019-01-25"
    },
    payroll: {
      salary: "₱48,000",
      frequency: "Monthly",
      bank: "UnionBank •••• 4455",
      tax: "Single, no exemptions"
    },
    leave: {
      vacation: "10 days",
      sick: "5 days",
      attendance: "94%"
    },
    benefits: {
      health: "Intellicare",
      retirement: "Gov. Pension"
    },
    compliance: {
      ssn: "XXX-XX-7788",
      visa: "N/A (Citizen)"
    }
  },
  5: {
    name: "Michael Lee",
    personal: {
      id: "EMP005",
      dob: "1987-04-18",
      phone: "09176543210",
      email: "michael.lee@email.com",
      address: "Pasig City, Philippines"
    },
    job: {
      title: "System Administrator",
      dept: "IT",
      manager: "Jane Doe",
      hireDate: "2015-10-10"
    },
    payroll: {
      salary: "₱65,000",
      frequency: "Monthly",
      bank: "Security Bank •••• 5566",
      tax: "Single, 1 exemption"
    },
    leave: {
      vacation: "14 days",
      sick: "8 days",
      attendance: "99%"
    },
    benefits: {
      health: "Maxicare",
      retirement: "Company Pension"
    },
    compliance: {
      ssn: "XXX-XX-1122",
      visa: "N/A (Citizen)"
    }
  },
  6: {
    name: "Linda Davis",
    personal: {
      id: "EMP006",
      dob: "1993-06-30",
      phone: "09223456789",
      email: "linda.davis@email.com",
      address: "Quezon City, Philippines"
    },
    job: {
      title: "Sales Executive",
      dept: "Sales",
      manager: "Carlos Reyes",
      hireDate: "2021-07-18"
    },
    payroll: {
      salary: "₱35,000",
      frequency: "Monthly",
      bank: "BPI •••• 7788",
      tax: "Single, no exemptions"
    },
    leave: {
      vacation: "8 days",
      sick: "5 days",
      attendance: "92%"
    },
    benefits: {
      health: "PhilHealth + HMO",
      retirement: "Gov. Pension"
    },
    compliance: {
      ssn: "XXX-XX-8899",
      visa: "N/A (Citizen)"
    }
  },
  7: {
    name: "James Wilson",
    personal: {
      id: "EMP007",
      dob: "1985-11-10",
      phone: "09187776655",
      email: "james.wilson@email.com",
      address: "Cavite, Philippines"
    },
    job: {
      title: "Operations Manager",
      dept: "Operations",
      manager: "Maria Cruz",
      hireDate: "2012-02-05"
    },
    payroll: {
      salary: "₱80,000",
      frequency: "Monthly",
      bank: "PNB •••• 9999",
      tax: "Married, 2 exemptions"
    },
    leave: {
      vacation: "20 days",
      sick: "10 days",
      attendance: "95%"
    },
    benefits: {
      health: "Intellicare",
      retirement: "Company Pension + 401(k)"
    },
    compliance: {
      ssn: "XXX-XX-6677",
      visa: "N/A (Citizen)"
    }
  },
  8: {
    name: "Barbara Martinez",
    personal: {
      id: "EMP008",
      dob: "1994-03-08",
      phone: "09223334444",
      email: "barbara.martinez@email.com",
      address: "Taguig, Philippines"
    },
    job: {
      title: "Customer Support",
      dept: "Support",
      manager: "Angela Reyes",
      hireDate: "2022-04-20"
    },
    payroll: {
      salary: "₱28,000",
      frequency: "Monthly",
      bank: "BDO •••• 3333",
      tax: "Single, no exemptions"
    },
    leave: {
      vacation: "5 days",
      sick: "3 days",
      attendance: "93%"
    },
    benefits: {
      health: "PhilHealth + HMO",
      retirement: "Gov. Pension"
    },
    compliance: {
      ssn: "XXX-XX-4455",
      visa: "N/A (Citizen)"
    }
  },
  9: {
    name: "William Taylor",
    personal: {
      id: "EMP009",
      dob: "1989-01-22",
      phone: "09189992222",
      email: "william.taylor@email.com",
      address: "Davao City, Philippines"
    },
    job: {
      title: "QA Engineer",
      dept: "IT",
      manager: "Jane Doe",
      hireDate: "2017-11-11"
    },
    payroll: {
      salary: "₱50,000",
      frequency: "Monthly",
      bank: "Metrobank •••• 6666",
      tax: "Single, 1 exemption"
    },
    leave: {
      vacation: "12 days",
      sick: "5 days",
      attendance: "96%"
    },
    benefits: {
      health: "Maxicare",
      retirement: "Company Pension"
    },
    compliance: {
      ssn: "XXX-XX-2233",
      visa: "N/A (Citizen)"
    }
  },
  10: {
    name: "Elizabeth Anderson",
    personal: {
      id: "EMP010",
      dob: "1995-08-14",
      phone: "09224445555",
      email: "elizabeth.anderson@email.com",
      address: "Bacolod City, Philippines"
    },
    job: {
      title: "Legal Advisor",
      dept: "Legal",
      manager: "Carlos Reyes",
      hireDate: "2023-02-01"
    },
    payroll: {
      salary: "₱70,000",
      frequency: "Monthly",
      bank: "UnionBank •••• 4444",
      tax: "Single, 1 exemption"
    },
    leave: {
      vacation: "10 days",
      sick: "4 days",
      attendance: "97%"
    },
    benefits: {
      health: "PhilHealth + HMO",
      retirement: "Company Pension"
    },
    compliance: {
      ssn: "XXX-XX-5566",
      visa: "N/A (Citizen)"
    }
  }
};

export default function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const employee = employees[id];

  const [open, setOpen] = useState({});

  if (!employee) {
    return (
      <div style={styles.container}>
        <h2>Employee not found</h2>
        <button style={styles.backBtn} onClick={() => navigate("/employees")}>
          ← Back to Employees
        </button>
      </div>
    );
  }

  const toggle = (section) => {
    setOpen((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const renderSection = (title, data) => (
    <div style={styles.card}>
      <div style={styles.cardHeader} onClick={() => toggle(title)}>
        <strong>{title}</strong>
        <span>{open[title] ? "▲" : "▼"}</span>
      </div>
      {open[title] && (
        <div style={styles.cardContent}>
          {Object.entries(data).map(([key, value]) => (
            <p key={key}>
              <strong>{key.replace(/^\w/, (c) => c.toUpperCase())}:</strong>{" "}
              {value}
            </p>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div style={styles.container}>
      <button style={styles.backBtn} onClick={() => navigate("/employees")}>
        ← Back to Employees
      </button>

      <h1 style={styles.title}>{employee.name}</h1>

      {renderSection("Personal Information", employee.personal)}
      {renderSection("Job Information", employee.job)}
      {renderSection("Payroll Information", employee.payroll)}
      {renderSection("Leave & Attendance", employee.leave)}
      {renderSection("Benefits Information", employee.benefits)}
      {renderSection("Compliance & Legal", employee.compliance)}
    </div>
  );
}

const styles = {
  container: {
    background: "#fff",
    color: "#000",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh"
  },
  title: {
    fontSize: "26px",
    marginBottom: "20px",
    borderBottom: "2px solid #ddd",
    paddingBottom: "10px"
  },
  backBtn: {
    background: "#e0e0e0",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "20px"
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginBottom: "15px",
    overflow: "hidden",
    background: "#fafafa"
  },
  cardHeader: {
    padding: "12px 16px",
    background: "#f5f5f5",
    display: "flex",
    justifyContent: "space-between",
    cursor: "pointer"
  },
  cardContent: {
    padding: "12px 16px",
    background: "#fff"
  }
};
