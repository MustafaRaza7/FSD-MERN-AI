import { useEffect, useState } from "react";
import { viewLeaveDetails } from "../services/leaveService";

function LeaveStatus() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const employeeEmail = localStorage.getItem("employeeEmail");

  const loadLeaveStatus = async () => {
    try {
      const result = await viewLeaveDetails();
      const myLeaves = result.filter((l) => l.employeeEmail === employeeEmail);
      setLeaves(myLeaves.reverse());
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadLeaveStatus(); }, []);

  const statusConfig = {
    pending:  { color: "var(--warning)", bg: "rgba(251,191,36,0.1)",  border: "rgba(251,191,36,0.3)",  label: "Pending",  icon: "⏳" },
    approved: { color: "var(--success)", bg: "rgba(74,222,128,0.1)", border: "rgba(74,222,128,0.3)", label: "Approved", icon: "✅" },
    rejected: { color: "var(--danger)",  bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.3)", label: "Rejected", icon: "❌" },
  };

  const counts = leaves.reduce((acc, l) => {
    acc[l.status] = (acc[l.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 22, fontWeight: 700 }}>Leave Status</h3>
        <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>
          Track all your leave requests
        </p>
      </div>

      {/* Summary chips */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        {Object.entries(statusConfig).map(([key, cfg]) => (
          <div key={key} style={{
            background: cfg.bg, border: `1px solid ${cfg.border}`,
            borderRadius: "var(--radius)", padding: "10px 18px",
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span>{cfg.icon}</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: cfg.color }}>
              {counts[key] || 0} {cfg.label}
            </span>
          </div>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: "center", color: "var(--text-muted)", padding: 60 }}>
          Loading your leaves...
        </div>
      ) : leaves.length === 0 ? (
        <div style={{
          background: "var(--surface)", border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)", padding: 60, textAlign: "center",
        }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
          <div style={{ color: "var(--text-muted)" }}>No leave requests yet</div>
        </div>
      ) : (
        <div style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
                {["#", "Days", "Reason", "Status"].map((h) => (
                  <th key={h} style={{
                    padding: "13px 20px", textAlign: "left",
                    fontSize: 12, fontWeight: 600,
                    color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.8,
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leaves.map((leave, idx) => {
                const cfg = statusConfig[leave.status] || statusConfig.pending;
                return (
                  <tr
                    key={leave.id}
                    style={{
                      borderBottom: idx < leaves.length - 1 ? "1px solid var(--border)" : "none",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-2)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                  >
                    <td style={tdStyle}><span style={{ color: "var(--text-muted)" }}>{idx + 1}</span></td>
                    <td style={tdStyle}>
                      <span style={{ fontWeight: 600, color: "var(--warning)" }}>
                        {leave.numberOfLeaves} days
                      </span>
                    </td>
                    <td style={{ ...tdStyle, color: "var(--text-muted)", maxWidth: 300 }}>
                      {leave.reasonForLeave}
                    </td>
                    <td style={tdStyle}>
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 5,
                        background: cfg.bg, border: `1px solid ${cfg.border}`,
                        color: cfg.color, borderRadius: 99,
                        padding: "3px 10px", fontSize: 12, fontWeight: 600,
                      }}>
                        {cfg.icon} {cfg.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const tdStyle = { padding: "14px 20px", fontSize: 14, color: "var(--text)" };

export default LeaveStatus;