import { useEffect, useState } from "react";
import { viewEmployees } from "../services/employeeService";

function ViewEmployee() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadEmployees = async () => {
    try {
      const result = await viewEmployees();
      setEmployees(result);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadEmployees(); }, []);

  const filtered = employees.filter(
    (e) =>
      e.fname?.toLowerCase().includes(search.toLowerCase()) ||
      e.lname?.toLowerCase().includes(search.toLowerCase()) ||
      e.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h3 style={{ fontSize: 22, fontWeight: 700 }}>All Employees</h3>
          <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>
            {employees.length} total employees
          </p>
        </div>
        <input
          type="text"
          placeholder="🔍  Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            background: "var(--surface-2)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "10px 16px",
            color: "var(--text)",
            fontSize: 14,
            outline: "none",
            width: 240,
            fontFamily: "'DM Sans', sans-serif",
          }}
          onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
        />
      </div>

      {/* Table */}
      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
              {["#", "Name", "Age", "Email", "Status"].map((h) => (
                <th key={h} style={{
                  padding: "14px 20px",
                  textAlign: "left",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: 0.8,
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} style={{ padding: 40, textAlign: "center", color: "var(--text-muted)" }}>
                  Loading employees...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: 40, textAlign: "center", color: "var(--text-muted)" }}>
                  No employees found
                </td>
              </tr>
            ) : (
              filtered.map((emp, idx) => (
                <tr
                  key={emp.id}
                  style={{
                    borderBottom: idx < filtered.length - 1 ? "1px solid var(--border)" : "none",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-2)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                >
                  <td style={tdStyle}>
                    <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{idx + 1}</span>
                  </td>
                  <td style={tdStyle}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: "50%",
                        background: `hsl(${(idx * 73) % 360}, 60%, 45%)`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 13, fontWeight: 700, color: "#fff",
                      }}>
                        {emp.fname?.charAt(0).toUpperCase()}
                      </div>
                      <span style={{ fontWeight: 500 }}>{emp.fname} {emp.lname}</span>
                    </div>
                  </td>
                  <td style={tdStyle}>{emp.age}</td>
                  <td style={tdStyle}>
                    <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{emp.email}</span>
                  </td>
                  <td style={tdStyle}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 5,
                      background: "rgba(74,222,128,0.1)",
                      border: "1px solid rgba(74,222,128,0.3)",
                      color: "var(--success)",
                      borderRadius: 99,
                      padding: "3px 10px",
                      fontSize: 12, fontWeight: 600,
                    }}>
                      ● Active
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const tdStyle = {
  padding: "14px 20px",
  fontSize: 14,
  color: "var(--text)",
};

export default ViewEmployee;