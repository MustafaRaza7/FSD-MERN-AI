import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";

function EmployeesDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const employeeEmail = localStorage.getItem("employeeEmail") || "";
  const displayName = employeeEmail.includes("@") ? employeeEmail.split("@")[0] : employeeEmail;
  const initials = displayName.charAt(0).toUpperCase();

  const navItems = [
    { path: "viewProfile", label: "My Profile", icon: "🪪" },
    { path: "applyLeave", label: "Apply Leave", icon: "📝" },
    { path: "viewLeaveStatus", label: "Leave Status", icon: "📊" },
  ];

  const isActive = (path) => location.pathname.includes(path);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      {/* Sidebar */}
      <aside style={{
        width: 260,
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        top: 0, left: 0, bottom: 0,
        zIndex: 100,
      }}>
        {/* Brand */}
        <div style={{
          padding: "28px 24px 24px",
          borderBottom: "1px solid var(--border)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: "linear-gradient(135deg, var(--accent-2), #ff9a9e)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, boxShadow: "0 4px 16px rgba(255,101,132,0.25)", cursor: "pointer",
            }} onClick={() => navigate("/employee-dashboard")}>🏢</div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16 }}>HR Portal</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1 }}>Employee Panel</div>
            </div>
          </div>
        </div>

        {/* User badge */}
        <div style={{ padding: "20px 24px" }}>
          <div style={{
            background: "var(--surface-2)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "14px 16px",
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: "50%",
              background: "linear-gradient(135deg, var(--accent-2), #ff9a9e)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, fontWeight: 700, color: "#fff",
            }}>{initials}</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, textTransform: "capitalize" }}>{displayName}</div>
              <div style={{ fontSize: 11, color: "var(--success)", fontWeight: 500 }}>● Active Employee</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: "0 16px", flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase", padding: "0 8px", marginBottom: 8 }}>
            My Space
          </div>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 16px",
                borderRadius: "var(--radius)",
                textDecoration: "none",
                marginBottom: 4,
                background: isActive(item.path)
                  ? "linear-gradient(135deg, rgba(255,101,132,0.2), rgba(255,101,132,0.05))"
                  : "transparent",
                border: isActive(item.path) ? "1px solid rgba(255,101,132,0.3)" : "1px solid transparent",
                color: isActive(item.path) ? "var(--accent-2)" : "var(--text-muted)",
                fontSize: 14, fontWeight: isActive(item.path) ? 600 : 400,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!isActive(item.path)) e.currentTarget.style.background = "var(--surface-2)";
              }}
              onMouseLeave={(e) => {
                if (!isActive(item.path)) e.currentTarget.style.background = "transparent";
              }}
            >
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <div style={{ padding: 16, borderTop: "1px solid var(--border)" }}>
          <button
            onClick={() => {
              localStorage.removeItem("employeeEmail");
              navigate("/");
            }}
            style={{
              width: "100%", padding: "11px",
              background: "rgba(248,113,113,0.1)",
              border: "1px solid rgba(248,113,113,0.25)",
              borderRadius: "var(--radius)",
              color: "var(--danger)",
              fontSize: 14, fontWeight: 600,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => e.target.style.background = "rgba(248,113,113,0.18)"}
            onMouseLeave={(e) => e.target.style.background = "rgba(248,113,113,0.1)"}
          >
            🚪 Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ marginLeft: 260, flex: 1, padding: 36, minHeight: "100vh" }}>
        <div style={{ marginBottom: 32 }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 28, fontWeight: 800,
            background: "linear-gradient(135deg, #fff 0%, var(--text-muted) 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            Hello, {displayName.charAt(0).toUpperCase() + displayName.slice(1)} 👋
          </h2>
          <p style={{ color: "var(--text-muted)", marginTop: 4, fontSize: 14 }}>
            Manage your profile and leave requests
          </p>
        </div>

        {!location.pathname.includes("viewProfile") &&
         !location.pathname.includes("applyLeave") &&
         !location.pathname.includes("viewLeaveStatus") && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {navItems.map((item) => (
              <Link to={item.path} key={item.path} style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: 28,
                textDecoration: "none",
                transition: "border-color 0.2s, transform 0.2s",
                display: "block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-2)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.transform = "translateY(0)";
              }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{item.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text)" }}>{item.label}</div>
              </Link>
            ))}
          </div>
        )}

        <Outlet />
      </main>
    </div>
  );
}

export default EmployeesDashboard;