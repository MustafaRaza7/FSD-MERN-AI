import { useState } from "react";
import { signIn, signUp } from "../services/loginService";
import { Link, useNavigate } from "react-router-dom";
import { createEmployees } from "../services/employeeService";

function SignUp() {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const signUpHandler = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    setLoading(true);
    try {
      const result = await signIn();
      const userFound = result.find((u) => u.email === email);
      if (userFound) {
        setError("An account with this email already exists.");
        return;
      }
      const newLogin = { email, password, role: "Employee" };
      const res = await signUp(newLogin);
      if (res) {
        await createEmployees({ fname, lname, age, email });
        setSuccess("Account created! Redirecting to login...");
        setTimeout(() => navigate("/"), 1500);
      } else {
        setError("Sign up failed. Please try again.");
      }
    } catch {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { label: "First Name", type: "text", val: fname, set: setFname, placeholder: "John" },
    { label: "Last Name", type: "text", val: lname, set: setLname, placeholder: "Doe" },
    { label: "Age", type: "number", val: age, set: setAge, placeholder: "25" },
    { label: "Email Address", type: "email", val: email, set: setEmail, placeholder: "john@company.com" },
    { label: "Password", type: "password", val: password, set: setPassword, placeholder: "••••••••" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
      padding: "40px 20px",
    }}>
      <div style={{
        position: "absolute", top: "-10%", right: "-5%",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,101,132,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "-10%", left: "-5%",
        width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(108,99,255,0.1) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{
        width: "100%", maxWidth: 480,
        animation: "fadeUp 0.6s ease forwards",
      }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 56, height: 56, borderRadius: 16,
            background: "linear-gradient(135deg, var(--accent-2), #ff9a9e)",
            marginBottom: 16, fontSize: 24,
            boxShadow: "0 8px 32px rgba(255,101,132,0.25)",
          }}>
            ✨
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 30, fontWeight: 800,
            background: "linear-gradient(135deg, #fff 0%, var(--text-muted) 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Create Account</h1>
          <p style={{ color: "var(--text-muted)", marginTop: 6, fontSize: 14 }}>
            Join the HR Portal as an Employee
          </p>
        </div>

        <div style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: 36,
          boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
        }}>
          {error && (
            <div style={{
              background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.3)",
              color: "var(--danger)", borderRadius: "var(--radius)",
              padding: "10px 14px", fontSize: 14, marginBottom: 20,
            }}>⚠️ {error}</div>
          )}
          {success && (
            <div style={{
              background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.3)",
              color: "var(--success)", borderRadius: "var(--radius)",
              padding: "10px 14px", fontSize: 14, marginBottom: 20,
            }}>✅ {success}</div>
          )}

          <form onSubmit={signUpHandler}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {fields.slice(0, 2).map((f) => (
                <div key={f.label}>
                  <label style={labelStyle}>{f.label}</label>
                  <input
                    type={f.type} placeholder={f.placeholder} value={f.val}
                    onChange={(e) => f.set(e.target.value)} required
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                    onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                  />
                </div>
              ))}
            </div>

            {fields.slice(2).map((f) => (
              <div key={f.label} style={{ marginTop: 14 }}>
                <label style={labelStyle}>{f.label}</label>
                <input
                  type={f.type} placeholder={f.placeholder} value={f.val}
                  onChange={(e) => f.set(e.target.value)} required
                  style={{ ...inputStyle, width: "100%" }}
                  onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                  onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                />
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              style={btnPrimaryStyle(loading)}
              onMouseEnter={(e) => !loading && (e.target.style.transform = "translateY(-1px)")}
              onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
            >
              {loading ? "Creating account..." : "Create Account →"}
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--text-muted)" }}>
            Already have an account?{" "}
            <Link to="/" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}>
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block", fontSize: 13, fontWeight: 500,
  color: "var(--text-muted)", marginBottom: 6,
};

const inputStyle = {
  width: "100%",
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  padding: "11px 14px",
  color: "var(--text)",
  fontSize: 14,
  outline: "none",
  transition: "border-color 0.2s",
  fontFamily: "'DM Sans', sans-serif",
};

const btnPrimaryStyle = (disabled) => ({
  width: "100%",
  padding: "14px",
  marginTop: 24,
  background: disabled
    ? "var(--border)"
    : "linear-gradient(135deg, var(--accent-2), #ff9a9e)",
  border: "none",
  borderRadius: "var(--radius)",
  color: "#fff",
  fontSize: 15,
  fontWeight: 600,
  cursor: disabled ? "not-allowed" : "pointer",
  transition: "transform 0.15s",
  boxShadow: disabled ? "none" : "0 8px 24px rgba(255,101,132,0.25)",
  fontFamily: "'DM Sans', sans-serif",
});

export default SignUp;