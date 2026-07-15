import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { bookingsAPI, authAPI } from "../api";

const STATUS_COLORS = {
  pending:   { bg: "#FFF3CD", color: "#856404" },
  confirmed: { bg: "#D1FAE5", color: "#065F46" },
  cancelled: { bg: "#FEE2E2", color: "#991B1B" },
  completed: { bg: "#E0E7FF", color: "#3730A3" },
};

export default function DashboardPage() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab]           = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [loadingB, setLoadingB] = useState(true);
  const [profile, setProfile]   = useState({ firstName: user?.firstName || "", lastName: user?.lastName || "", phone: user?.phone || "", district: user?.district || "" });
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [saving, setSaving]     = useState(false);
  const [msg, setMsg]           = useState({ type: "", text: "" });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoadingB(true);
    const res = await bookingsAPI.getMyBookings();
    if (res.success) setBookings(res.bookings);
    setLoadingB(false);
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    const res = await bookingsAPI.cancel(id);
    if (res.success) fetchBookings();
    else setMsg({ type: "error", text: res.message });
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true); setMsg({ type: "", text: "" });
    const res = await authAPI.updateProfile(profile);
    setSaving(false);
    if (res.success) { updateUser(res.user); setMsg({ type: "success", text: "Profile updated successfully!" }); }
    else setMsg({ type: "error", text: res.message });
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) return setMsg({ type: "error", text: "Passwords do not match." });
    if (passwords.newPassword.length < 6) return setMsg({ type: "error", text: "Password must be at least 6 characters." });
    setSaving(true); setMsg({ type: "", text: "" });
    const res = await authAPI.changePassword({ currentPassword: passwords.currentPassword, newPassword: passwords.newPassword });
    setSaving(false);
    if (res.success) { setMsg({ type: "success", text: "Password changed!" }); setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" }); }
    else setMsg({ type: "error", text: res.message });
  };

  const inputStyle = { width: "100%", background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "0.7rem 1rem", fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", outline: "none" };
  const labelStyle = { fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" };

  return (
    <div style={{ paddingTop: 70, minHeight: "100vh", background: "var(--cream)" }}>
      {/* Header */}
      <div style={{ background: "var(--deep2)", padding: "3rem 0 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.5rem" }}>My Account</div>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2.5rem", color: "#fff", fontWeight: 300 }}>
              Welcome, {user?.firstName} 👋
            </h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.88rem", marginTop: "0.35rem" }}>{user?.email}</p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button onClick={() => navigate("/")} style={{ background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)", padding: "0.55rem 1.25rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", cursor: "pointer" }}>← Back to Home</button>
            <button onClick={() => { logout(); navigate("/"); }} style={{ background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.55rem 1.25rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", fontWeight: 500, cursor: "pointer" }}>Sign Out</button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: "var(--deep)", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "1rem 2rem", display: "flex", gap: "2.5rem", flexWrap: "wrap" }}>
          {[
            ["Total Bookings", bookings.length],
            ["Confirmed", bookings.filter(b => b.status === "confirmed").length],
            ["Pending", bookings.filter(b => b.status === "pending").length],
            ["Cancelled", bookings.filter(b => b.status === "cancelled").length],
          ].map(([label, val]) => (
            <div key={label}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "var(--gold-light)" }}>{val}</div>
              <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.45)" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "flex", borderBottom: "2px solid var(--border)", marginTop: "2rem" }}>
          {[["bookings","My Bookings"],["profile","Profile"],["password","Change Password"]].map(([t, label]) => (
            <button key={t} onClick={() => { setTab(t); setMsg({ type: "", text: "" }); }}
              style={{ background: "none", border: "none", borderBottom: `2px solid ${tab === t ? "var(--gold)" : "transparent"}`, marginBottom: -2, padding: "0.9rem 1.5rem", fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", letterSpacing: "0.1em", textTransform: "uppercase", color: tab === t ? "var(--gold-dark)" : "var(--text-muted)", cursor: "pointer" }}>
              {label}
            </button>
          ))}
        </div>

        {/* Message */}
        {msg.text && (
          <div style={{ margin: "1.25rem 0 0", background: msg.type === "success" ? "#D1FAE5" : "#FEE2E2", border: `1px solid ${msg.type === "success" ? "#A7F3D0" : "#FECACA"}`, borderRadius: "var(--radius)", padding: "0.75rem 1rem", fontSize: "0.85rem", color: msg.type === "success" ? "#065F46" : "#991B1B" }}>
            {msg.type === "success" ? "✅" : "⚠️"} {msg.text}
          </div>
        )}

        {/* ── BOOKINGS TAB ── */}
        {tab === "bookings" && (
          <div style={{ padding: "2rem 0 4rem" }}>
            {loadingB ? (
              <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>Loading your bookings...</div>
            ) : bookings.length === 0 ? (
              <div style={{ textAlign: "center", padding: "4rem 2rem", background: "#fff", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📅</div>
                <h3 style={{ fontSize: "1.5rem", color: "var(--deep)", marginBottom: "0.5rem" }}>No bookings yet</h3>
                <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>Start exploring wedding halls and book your perfect venue.</p>
                <button onClick={() => navigate("/")} style={{ background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.75rem 2rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontWeight: 500, cursor: "pointer" }}>Explore Halls →</button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {bookings.map(b => (
                  <div key={b._id} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden", transition: "box-shadow 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = "var(--shadow)"}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
                    <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "1.5rem", padding: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
                      {/* Hall emoji */}
                      <div style={{ width: 70, height: 70, borderRadius: "var(--radius-lg)", background: `linear-gradient(135deg,${b.hall?.gradientFrom || "#2D1B0E"},${b.hall?.gradientTo || "#5C3D1E"})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", flexShrink: 0 }}>
                        {b.hall?.emoji || "🏛️"}
                      </div>
                      {/* Info */}
                      <div>
                        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.3rem", color: "var(--deep)", marginBottom: "0.25rem" }}>{b.hall?.name || "Hall"}</div>
                        <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "0.4rem" }}>
                          📍 {b.hall?.location} &nbsp;·&nbsp; 📅 {new Date(b.eventDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} &nbsp;·&nbsp; 👥 {b.guestCount} guests
                        </div>
                        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                          Ref: <span style={{ fontFamily: "monospace", color: "var(--gold-dark)", fontWeight: 500 }}>{b.refId}</span>
                          &nbsp;·&nbsp; {b.brideName} & {b.groomName}
                        </div>
                      </div>
                      {/* Status + actions */}
                      <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: "0.6rem", alignItems: "flex-end" }}>
                        <span style={{ background: STATUS_COLORS[b.status]?.bg, color: STATUS_COLORS[b.status]?.color, padding: "0.3rem 0.85rem", borderRadius: 20, fontSize: "0.75rem", fontWeight: 500, textTransform: "capitalize" }}>{b.status}</span>
                        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.2rem", color: "var(--gold-dark)" }}>LKR {b.totalAmount?.toLocaleString()}</div>
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                          <button onClick={() => navigate(`/halls/${b.hall?.slug}`)} style={{ background: "none", border: "1px solid var(--border)", color: "var(--text-muted)", padding: "0.35rem 0.75rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.75rem", cursor: "pointer" }}>View Hall</button>
                          {b.status === "pending" && (
                            <button onClick={() => handleCancelBooking(b._id)} style={{ background: "none", border: "1px solid #FECACA", color: "#991B1B", padding: "0.35rem 0.75rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.75rem", cursor: "pointer" }}>Cancel</button>
                          )}
                        </div>
                      </div>
                    </div>
                    {/* Services row */}
                    {b.services && Object.values(b.services).some(Boolean) && (
                      <div style={{ padding: "0.75rem 1.5rem", background: "var(--cream)", borderTop: "1px solid var(--border)", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                        <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginRight: "0.25rem" }}>Add-ons:</span>
                        {b.services.photography && <span style={{ fontSize: "0.78rem", background: "var(--cream-dark)", padding: "0.2rem 0.6rem", borderRadius: 2 }}>📸 Photography</span>}
                        {b.services.decoration  && <span style={{ fontSize: "0.78rem", background: "var(--cream-dark)", padding: "0.2rem 0.6rem", borderRadius: 2 }}>🌸 Decoration</span>}
                        {b.services.catering    && <span style={{ fontSize: "0.78rem", background: "var(--cream-dark)", padding: "0.2rem 0.6rem", borderRadius: 2 }}>🍛 Catering</span>}
                        {b.services.music       && <span style={{ fontSize: "0.78rem", background: "var(--cream-dark)", padding: "0.2rem 0.6rem", borderRadius: 2 }}>🎶 Music</span>}
                        {b.services.mehendi     && <span style={{ fontSize: "0.78rem", background: "var(--cream-dark)", padding: "0.2rem 0.6rem", borderRadius: 2 }}>💅 Mehendi</span>}
                        {b.services.transport   && <span style={{ fontSize: "0.78rem", background: "var(--cream-dark)", padding: "0.2rem 0.6rem", borderRadius: 2 }}>🚗 Transport</span>}
                        {b.services.gifts       && <span style={{ fontSize: "0.78rem", background: "var(--cream-dark)", padding: "0.2rem 0.6rem", borderRadius: 2 }}>🎁 Gifts</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── PROFILE TAB ── */}
        {tab === "profile" && (
          <div style={{ padding: "2rem 0 4rem", maxWidth: 560 }}>
            <form onSubmit={handleProfileSave}>
              <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem", color: "var(--deep)" }}>Personal Information</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  {[["First Name","firstName","text","Priya"],["Last Name","lastName","text","Kumar"]].map(([label,key,type,ph]) => (
                    <div key={key}>
                      <label style={labelStyle}>{label}</label>
                      <input type={type} placeholder={ph} style={inputStyle} value={profile[key]}
                        onChange={e => setProfile(p => ({ ...p, [key]: e.target.value }))}
                        onFocus={e => e.target.style.borderColor = "var(--gold)"}
                        onBlur={e => e.target.style.borderColor = "var(--border)"} />
                    </div>
                  ))}
                  <div style={{ gridColumn: "1/-1" }}>
                    <label style={labelStyle}>Email Address</label>
                    <input type="email" value={user?.email} disabled style={{ ...inputStyle, background: "var(--cream-dark)", color: "var(--text-muted)", cursor: "not-allowed" }} />
                    <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>Email cannot be changed.</p>
                  </div>
                  <div>
                    <label style={labelStyle}>Phone Number</label>
                    <input type="tel" placeholder="+94 77 XXX XXXX" style={inputStyle} value={profile.phone}
                      onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                      onFocus={e => e.target.style.borderColor = "var(--gold)"}
                      onBlur={e => e.target.style.borderColor = "var(--border)"} />
                  </div>
                  <div>
                    <label style={labelStyle}>District</label>
                    <select style={{ ...inputStyle, cursor: "pointer" }} value={profile.district}
                      onChange={e => setProfile(p => ({ ...p, district: e.target.value }))}>
                      <option value="">Select district</option>
                      {["Jaffna","Kilinochchi","Vavuniya","Mullaitivu","Mannar","Other"].map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                </div>
                <button type="submit" disabled={saving} style={{ background: saving ? "var(--text-muted)" : "var(--gold)", color: "var(--deep)", border: "none", padding: "0.85rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.88rem", fontWeight: 600, cursor: saving ? "not-allowed" : "pointer", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── CHANGE PASSWORD TAB ── */}
        {tab === "password" && (
          <div style={{ padding: "2rem 0 4rem", maxWidth: 480 }}>
            <form onSubmit={handlePasswordChange}>
              <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem", color: "var(--deep)" }}>Change Password</h3>
                {[["Current Password","currentPassword","Enter current password"],["New Password","newPassword","Min. 6 characters"],["Confirm New Password","confirmPassword","Repeat new password"]].map(([label,key,ph]) => (
                  <div key={key}>
                    <label style={labelStyle}>{label}</label>
                    <input type="password" required placeholder={ph} style={inputStyle} value={passwords[key]}
                      onChange={e => setPasswords(p => ({ ...p, [key]: e.target.value }))}
                      onFocus={e => e.target.style.borderColor = "var(--gold)"}
                      onBlur={e => e.target.style.borderColor = "var(--border)"} />
                  </div>
                ))}
                <button type="submit" disabled={saving} style={{ background: saving ? "var(--text-muted)" : "var(--deep)", color: "var(--gold-light)", border: "none", padding: "0.85rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.88rem", fontWeight: 600, cursor: saving ? "not-allowed" : "pointer", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  {saving ? "Updating..." : "Update Password"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
