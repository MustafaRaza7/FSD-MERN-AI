import { useEffect, useState } from "react";
import { updateLeaveStatus, viewLeaveDetails } from "../services/leaveService";

function ViewLeave() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMessage] = useState("");

  const loadLeaves = async () => {
    try {
      const result = await viewLeaveDetails();
      setLeaves(result.filter((l) => l.status === "pending"));
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  const changeLeaveStatus = async (leaveId, leaveInfo, newStatus) => {
    try {
      await updateLeaveStatus(leaveId, { ...leaveInfo, status: newStatus });
      setMessage(`Leave ${newStatus} successfully`);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => { loadLeaves(); }, [msg]);

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 22, fontWeight: 700 }}>Leave Requests</h3>
        <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>
          {leaves.length} pending request{leaves.length !== 1 ? "s" : ""} awaiting review
        </p>
      </div>

      {msg && (
        <div style={{
          background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.3)",
          color: "var(--success)", borderRadius: "var(--radius)",
          padding: "10px 16px", fontSize: 14, marginBottom: 20,
        }}>
          ✅ {msg}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", color: "var(--text-muted)", padding: 60 }}>
          Loading requests...
        </div>
      ) : leaves.length === 0 ? (
        <div style={{
          background: "var(--surface)", border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)", padding: 60,
          textAlign: "center",
        }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
          <div style={{ color: "var(--text-muted)" }}>No pending leave requests</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {leaves.map((leave, idx) => (
            <div
              key={leave.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                animation: `fadeUp 0.4s ease ${idx * 0.05}s both`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1 }}>
                <div style={{
                  width: 42, height: 42, borderRadius: "50%",
                  background: `hsl(${(idx * 97) % 360}, 55%, 45%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, fontWeight: 700, color: "#fff",
                  flexShrink: 0,
                }}>
                  {leave.employeeEmail?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{leave.employeeEmail}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 3 }}>
                    {leave.reasonForLeave}
                  </div>
                </div>
              </div>

              <div style={{
                background: "var(--surface-2)", borderRadius: "var(--radius)",
                padding: "8px 16px", textAlign: "center",
              }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: "var(--warning)" }}>
                  {leave.numberOfLeaves}
                </div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>days</div>
              </div>

              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <button
                  onClick={() => changeLeaveStatus(leave.id, leave, "approved")}
                  style={{
                    padding: "9px 18px",
                    background: "rgba(74,222,128,0.15)",
                    border: "1px solid rgba(74,222,128,0.4)",
                    borderRadius: "var(--radius)",
                    color: "var(--success)",
                    fontSize: 13, fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => e.target.style.background = "rgba(74,222,128,0.25)"}
                  onMouseLeave={(e) => e.target.style.background = "rgba(74,222,128,0.15)"}
                >
                  ✓ Approve
                </button>
                <button
                  onClick={() => changeLeaveStatus(leave.id, leave, "rejected")}
                  style={{
                    padding: "9px 18px",
                    background: "rgba(248,113,113,0.1)",
                    border: "1px solid rgba(248,113,113,0.3)",
                    borderRadius: "var(--radius)",
                    color: "var(--danger)",
                    fontSize: 13, fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => e.target.style.background = "rgba(248,113,113,0.2)"}
                  onMouseLeave={(e) => e.target.style.background = "rgba(248,113,113,0.1)"}
                >
                  ✕ Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewLeave;