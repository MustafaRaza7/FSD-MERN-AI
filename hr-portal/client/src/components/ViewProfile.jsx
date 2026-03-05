import { useEffect, useState } from "react";
import { viewEmployees } from "../services/employeeService";

function ViewProfile() {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const employeeEmail = localStorage.getItem("employeeEmail");

  const viewProfileDetails = async () => {
    try {
      const result = await viewEmployees();
      const found = result.find((emp) => emp.email === employeeEmail);
      setEmployee(found);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { viewProfileDetails(); }, []);

  if (loading) return (
    <div style={{ textAlign: "center", color: "var(--text-muted)", padding: 60 }}>Loading profile...</div>
  );

  if (!employee) return (
    <div style={{ textAlign: "center", color: "var(--text-muted)", padding: 60 }}>Profile not found</div>
  );

  const fields = [
    { label: "First Name", value: employee.fname, icon: "👤" },
    { label: "Last Name", value: employee.lname, icon: "👤" },
    { label: "Age", value: employee.age, icon: "🎂" },
    { label: "Email Address", value: employee.email, icon: "✉️" },
  ];

  const displayName = employee.fname + " " + employee.lname;

  return (
    <div style={{ animation: "fadeUp 0.4s ease", maxWidth: 640 }}>
      {/* Profile hero */}
      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: 36,
        display: "flex",
        alignItems: "center",
        gap: 24,
        marginBottom: 20,
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -40, right: -40,
          width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,101,132,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: "linear-gradient(135deg, var(--accent-2), #ff9a9e)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 32, fontWeight: 800, color: "#fff",
          boxShadow: "0 8px 24px rgba(255,101,132,0.3)",
          flexShrink: 0,
        }}>
          {employee.fname?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 style={{ fontSize: 24, fontWeight: 700 }}>{displayName}</h3>
          <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>{employee.email}</p>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 5,
            background: "rgba(74,222,128,0.1)",
            border: "1px solid rgba(74,222,128,0.3)",
            color: "var(--success)",
            borderRadius: 99, padding: "3px 10px",
            fontSize: 12, fontWeight: 600, marginTop: 10,
          }}>
            ● Active Employee
          </span>
        </div>
      </div>

      {/* Detail cards */}
      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
      }}>
        <div style={{
          padding: "14px 24px",
          borderBottom: "1px solid var(--border)",
          fontSize: 13, fontWeight: 600,
          color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.8,
        }}>
          Personal Information
        </div>
        {fields.map((field, idx) => (
          <div
            key={field.label}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 24px",
              borderBottom: idx < fields.length - 1 ? "1px solid var(--border)" : "none",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 16 }}>{field.icon}</span>
              <span style={{ fontSize: 14, color: "var(--text-muted)" }}>{field.label}</span>
            </div>
            <span style={{ fontSize: 14, fontWeight: 500 }}>{field.value || "—"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewProfile;