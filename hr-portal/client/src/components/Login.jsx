import { useState } from "react";
import { signIn } from "../services/loginService";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const signInHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await signIn();
      const user = result.find(
        (u) => u.email === email && u.password === password && u.role === role
      );
      if (user && role === "hr") {
        navigate("/hr-dashboard");
      } else if (user && role === "Employee") {
        localStorage.setItem("employeeEmail", email);
        navigate("/employee-dashboard");
      } else {
        setError("Invalid credentials. Please check your details.");
      }
    } catch {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background orbs */}
      <div style={{
        position: "absolute", top: "-10%", left: "-5%",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "-10%", right: "-5%",
        width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,101,132,0.1) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{
        width: "100%", maxWidth: 440,
        padding: "0 20px",
        animation: "fadeUp 0.6s ease forwards",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 56, height: 56, borderRadius: 16,
            background: "linear-gradient(135deg, var(--accent), var(--accent-2))",
            marginBottom: 16, fontSize: 24,
            boxShadow: "0 8px 32px var(--accent-glow)",
          }}>
            🏢
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 32, fontWeight: 800,
            background: "linear-gradient(135deg, #fff 0%, var(--text-muted) 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>HR Portal</h1>
          <p style={{ color: "var(--text-muted)", marginTop: 6, fontSize: 14 }}>
            Sign in to your workspace
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: 36,
          boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
        }}>
          {error && (
            <div style={{
              background: "rgba(248,113,113,0.1)",
              border: "1px solid rgba(248,113,113,0.3)",
              color: "var(--danger)",
              borderRadius: "var(--radius)",
              padding: "10px 14px",
              fontSize: 14,
              marginBottom: 20,
            }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={signInHandler}>
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--text-muted)", marginBottom: 8 }}>
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border)"}
              />
            </div>

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--text-muted)", marginBottom: 8 }}>
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border)"}
              />
            </div>

            <div style={{ marginBottom: 28 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--text-muted)", marginBottom: 8 }}>
                Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
                style={{ ...inputStyle, cursor: "pointer" }}
                onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border)"}
              >
                <option value="">— Select your role —</option>
                <option value="hr">HR Manager</option>
                <option value="Employee">Employee</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={btnPrimaryStyle(loading)}
              onMouseEnter={(e) => !loading && (e.target.style.transform = "translateY(-1px)")}
              onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
            >
              {loading ? "Signing in..." : "Sign In →"}
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--text-muted)" }}>
            Don't have an account?{" "}
            <Link to="/signup" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}>
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  padding: "12px 16px",
  color: "var(--text)",
  fontSize: 15,
  outline: "none",
  transition: "border-color 0.2s",
  fontFamily: "'DM Sans', sans-serif",
};

const btnPrimaryStyle = (disabled) => ({
  width: "100%",
  padding: "14px",
  background: disabled
    ? "var(--border)"
    : "linear-gradient(135deg, var(--accent), #8b85ff)",
  border: "none",
  borderRadius: "var(--radius)",
  color: "#fff",
  fontSize: 15,
  fontWeight: 600,
  cursor: disabled ? "not-allowed" : "pointer",
  transition: "transform 0.15s, box-shadow 0.15s",
  boxShadow: disabled ? "none" : "0 8px 24px var(--accent-glow)",
  fontFamily: "'DM Sans', sans-serif",
  letterSpacing: 0.3,
});

export default Login;