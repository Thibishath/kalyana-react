import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AuthModal({ onClose }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab]         = useState("login"); // login | register
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [success, setSuccess] = useState("");

  // Login form state
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  // Register form state
  const [regData, setRegData] = useState({
    firstName: "", lastName: "", email: "",
    phone: "", password: "", confirmPassword: "", district: ""
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    const res = await login(loginData.email, loginData.password);
    setLoading(false);
    if (res.success) {
      setSuccess("Welcome back! Logging you in...");
      setTimeout(() => { onClose(); if (res.user?.role === "admin") navigate("/admin"); }, 1000);
    } else {
      setError(res.message || "Login failed. Please try again.");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (regData.password !== regData.confirmPassword) {
      return setError("Passwords do not match.");
    }
    if (regData.password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }
    setLoading(true);
    const { confirmPassword, ...data } = regData;
    const res = await register(data);
    setLoading(false);
    if (res.success) {
      setSuccess("Account created! Welcome to Kalyana 🎊");
      setTimeout(() => onClose(), 1200);
    } else {
      setError(res.message || "Registration failed. Please try again.");
    }
  };

  const inputStyle = {
    width: "100%", background: "var(--cream)", border: "1px solid var(--border)",
    borderRadius: "var(--radius)", padding: "0.7rem 1rem",
    fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", outline: "none",
    transition: "border-color 0.2s",
  };
  const labelStyle = {
    fontSize: "0.72rem", letterSpacing: "0.1em",
    textTransform: "uppercase", color: "var(--text-muted)",
    display: "block", marginBottom: "0.35rem"
  };

  return (
    <div className="overlay-anim" onClick={e => e.target === e.currentTarget && onClose()}
      style={{ position: "fixed", inset: 0, background: "rgba(26,18,8,0.85)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div className="modal-anim" style={{ background: "var(--cream)", borderRadius: "var(--radius-lg)", maxWidth: 440, width: "100%", maxHeight: "90vh", overflowY: "auto", border: "1px solid var(--border)" }}>

        {/* Header */}
        <div style={{ padding: "1.75rem 2rem 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "var(--deep)" }}>
            Kaly<span style={{ color: "var(--gold)" }}>ana</span>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "1.4rem", color: "var(--text-muted)", cursor: "pointer" }}>✕</button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "2px solid var(--border)", margin: "1.25rem 0 0" }}>
          {[["login","Sign In"],["register","Register"]].map(([t, label]) => (
            <button key={t} onClick={() => { setTab(t); setError(""); setSuccess(""); }}
              style={{ flex: 1, background: "none", border: "none", borderBottom: `2px solid ${tab === t ? "var(--gold)" : "transparent"}`, marginBottom: -2, padding: "0.8rem", fontFamily: "'Jost',sans-serif", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", color: tab === t ? "var(--gold-dark)" : "var(--text-muted)", cursor: "pointer", transition: "all 0.2s" }}>{label}</button>
          ))}
        </div>

        <div style={{ padding: "1.75rem 2rem 2rem" }}>

          {/* Error / Success */}
          {error && (
            <div style={{ background: "#FEE2E2", border: "1px solid #FECACA", borderRadius: "var(--radius)", padding: "0.75rem 1rem", marginBottom: "1.25rem", fontSize: "0.85rem", color: "#991B1B" }}>
              ⚠️ {error}
            </div>
          )}
          {success && (
            <div style={{ background: "#D1FAE5", border: "1px solid #A7F3D0", borderRadius: "var(--radius)", padding: "0.75rem 1rem", marginBottom: "1.25rem", fontSize: "0.85rem", color: "#065F46" }}>
              ✅ {success}
            </div>
          )}

          {/* LOGIN FORM */}
          {tab === "login" && (
            <form onSubmit={handleLogin}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={labelStyle}>Email Address</label>
                  <input type="email" required placeholder="your@email.com" style={inputStyle}
                    value={loginData.email} onChange={e => setLoginData(p => ({ ...p, email: e.target.value }))}
                    onFocus={e => e.target.style.borderColor = "var(--gold)"}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
                <div>
                  <label style={labelStyle}>Password</label>
                  <input type="password" required placeholder="••••••••" style={inputStyle}
                    value={loginData.password} onChange={e => setLoginData(p => ({ ...p, password: e.target.value }))}
                    onFocus={e => e.target.style.borderColor = "var(--gold)"}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
              </div>
              <button type="submit" disabled={loading}
                style={{ width: "100%", marginTop: "1.5rem", background: loading ? "var(--text-muted)" : "var(--gold)", color: "var(--deep)", border: "none", padding: "0.9rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", cursor: loading ? "not-allowed" : "pointer", transition: "all 0.2s" }}>
                {loading ? "Signing in..." : "Sign In →"}
              </button>
              <p style={{ textAlign: "center", fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "1rem" }}>
                Don't have an account?{" "}
                <span onClick={() => setTab("register")} style={{ color: "var(--gold-dark)", cursor: "pointer", fontWeight: 500 }}>Register here</span>
              </p>
            </form>
          )}

          {/* REGISTER FORM */}
          {tab === "register" && (
            <form onSubmit={handleRegister}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                {[["First Name","text","firstName","Priya",false],["Last Name","text","lastName","Kumar",false]].map(([label,type,key,ph]) => (
                  <div key={key}>
                    <label style={labelStyle}>{label}</label>
                    <input type={type} required placeholder={ph} style={inputStyle}
                      value={regData[key]} onChange={e => setRegData(p => ({ ...p, [key]: e.target.value }))}
                      onFocus={e => e.target.style.borderColor = "var(--gold)"}
                      onBlur={e => e.target.style.borderColor = "var(--border)"} />
                  </div>
                ))}
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={labelStyle}>Email Address</label>
                  <input type="email" required placeholder="your@email.com" style={inputStyle}
                    value={regData.email} onChange={e => setRegData(p => ({ ...p, email: e.target.value }))}
                    onFocus={e => e.target.style.borderColor = "var(--gold)"}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
                <div>
                  <label style={labelStyle}>Phone</label>
                  <input type="tel" placeholder="+94 77 XXX XXXX" style={inputStyle}
                    value={regData.phone} onChange={e => setRegData(p => ({ ...p, phone: e.target.value }))}
                    onFocus={e => e.target.style.borderColor = "var(--gold)"}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
                <div>
                  <label style={labelStyle}>District</label>
                  <select style={{ ...inputStyle, cursor: "pointer" }}
                    value={regData.district} onChange={e => setRegData(p => ({ ...p, district: e.target.value }))}>
                    <option value="">Select district</option>
                    {["Jaffna","Kilinochchi","Vavuniya","Mullaitivu","Mannar","Other"].map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Password</label>
                  <input type="password" required placeholder="Min. 6 characters" style={inputStyle}
                    value={regData.password} onChange={e => setRegData(p => ({ ...p, password: e.target.value }))}
                    onFocus={e => e.target.style.borderColor = "var(--gold)"}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
                <div>
                  <label style={labelStyle}>Confirm Password</label>
                  <input type="password" required placeholder="Repeat password" style={inputStyle}
                    value={regData.confirmPassword} onChange={e => setRegData(p => ({ ...p, confirmPassword: e.target.value }))}
                    onFocus={e => e.target.style.borderColor = "var(--gold)"}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
              </div>
              <button type="submit" disabled={loading}
                style={{ width: "100%", marginTop: "1.5rem", background: loading ? "var(--text-muted)" : "var(--gold)", color: "var(--deep)", border: "none", padding: "0.9rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", cursor: loading ? "not-allowed" : "pointer", transition: "all 0.2s" }}>
                {loading ? "Creating account..." : "Create Account →"}
              </button>
              <p style={{ textAlign: "center", fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "1rem" }}>
                Already have an account?{" "}
                <span onClick={() => setTab("login")} style={{ color: "var(--gold-dark)", cursor: "pointer", fontWeight: 500 }}>Sign in</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
