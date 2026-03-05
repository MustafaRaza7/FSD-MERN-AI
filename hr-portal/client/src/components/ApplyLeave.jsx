import { useState } from "react";
import { createLeave } from "../services/leaveService";

function ApplyLeave() {
  const [numberOfLeaves, setNumberOfLeaves] = useState("");
  const [reasonForLeave, setReasonForLeave] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMessage] = useState("");
  const [error, setError] = useState("");
  const employeeEmail = localStorage.getItem("employeeEmail");

  const applyLeaveInfo = async (e) => {
    e.preventDefault();
    setMessage(""); setError("");
    setLoading(true);
    try {
      const leaveInfo = { employeeEmail, numberOfLeaves, reasonForLeave, status: "pending" };
      await createLeave(leaveInfo);
      setMessage("Your leave request has been submitted successfully!");
      setNumberOfLeaves("");
      setReasonForLeave("");
    } catch {
      setError("Failed to submit leave request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const presets = [
    { label: "Sick Leave", days: 1 },
    { label: "Short Break", days: 2 },
    { label: "Week Off", days: 5 },
    { label: "Annual Leave", days: 10 },
  ];

  return (
    <div style={{ animation: "fadeUp 0.4s ease", maxWidth: 560 }}>
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 22, fontWeight: 700 }}>Apply for Leave</h3>
        <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>
          Submit a leave request for HR approval
        </p>
      </div>

      {msg && (
        <div style={{
          background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.3)",
          color: "var(--success)", borderRadius: "var(--radius)",
          padding: "12px 16px", fontSize: 14, marginBottom: 20,
        }}>✅ {msg}</div>
      )}
      {error && (
        <div style={{
          background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.3)",
          color: "var(--danger)", borderRadius: "var(--radius)",
          padding: "12px 16px", fontSize: 14, marginBottom: 20,
        }}>⚠️ {error}</div>
      )}

      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: 32,
      }}>
        {/* Applying as */}
        <div style={{
          background: "var(--surface-2)",
          borderRadius: "var(--radius)",
          padding: "12px 16px",
          display: "flex", alignItems: "center", gap: 10,
          marginBottom: 28,
        }}>
          <span style={{ fontSize: 18 }}>✉️</span>
          <div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Applying as</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{employeeEmail}</div>
          </div>
        </div>

        <form onSubmit={applyLeaveInfo}>
          <div style={{ marginBottom: 22 }}>
            <label style={labelStyle}>Number of Days</label>
            {/* Quick presets */}
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              {presets.map((p) => (
                <button
                  type="button"
                  key={p.label}
                  onClick={() => setNumberOfLeaves(String(p.days))}
                  style={{
                    padding: "6px 12px",
                    background: numberOfLeaves === String(p.days) ? "var(--accent)" : "var(--surface-2)",
                    border: `1px solid ${numberOfLeaves === String(p.days) ? "var(--accent)" : "var(--border)"}`,
                    borderRadius: 99,
                    color: numberOfLeaves === String(p.days) ? "#fff" : "var(--text-muted)",
                    fontSize: 12, fontWeight: 500,
                    cursor: "pointer",
                    transition: "all 0.15s",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {p.label} ({p.days}d)
                </button>
              ))}
            </div>
            <input
              type="number"
              placeholder="Or enter number of days..."
              value={numberOfLeaves}
              onChange={(e) => setNumberOfLeaves(e.target.value)}
              min={1}
              required
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = "var(--accent-2)"}
              onBlur={(e) => e.target.style.borderColor = "var(--border)"}
            />
          </div>

          <div style={{ marginBottom: 28 }}>
            <label style={labelStyle}>Reason for Leave</label>
            <textarea
              placeholder="Please provide a brief reason for your leave request..."
              value={reasonForLeave}
              onChange={(e) => setReasonForLeave(e.target.value)}
              required
              rows={4}
              style={{
                ...inputStyle,
                resize: "vertical",
                lineHeight: 1.6,
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--accent-2)"}
              onBlur={(e) => e.target.style.borderColor = "var(--border)"}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%", padding: "13px",
              background: loading ? "var(--border)" : "linear-gradient(135deg, var(--accent-2), #ff9a9e)",
              border: "none", borderRadius: "var(--radius)",
              color: "#fff", fontSize: 15, fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "transform 0.15s",
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: loading ? "none" : "0 8px 24px rgba(255,101,132,0.25)",
            }}
            onMouseEnter={(e) => !loading && (e.target.style.transform = "translateY(-1px)")}
            onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
          >
            {loading ? "Submitting..." : "📝 Submit Leave Request"}
          </button>
        </form>
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block", fontSize: 13, fontWeight: 500,
  color: "var(--text-muted)", marginBottom: 8,
};

const inputStyle = {
  width: "100%",
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  padding: "11px 14px",
  color: "var(--text)",
  fontSize: 14, outline: "none",
  transition: "border-color 0.2s",
  fontFamily: "'DM Sans', sans-serif",
};

export default ApplyLeave;