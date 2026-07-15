import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { halls } from "../data/halls";
import { bookingsAPI } from "../api";
import { useAuth } from "../context/AuthContext";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["S","M","T","W","T","F","S"];

const SERVICE_LIST = [
  { key: "photography", label: "📸 Photography & Videography", price: 85000 },
  { key: "decoration",  label: "🌸 Floral Decorations",        price: 120000 },
  { key: "catering",    label: "🍛 Catering Services",          price: 0, perHead: 1200 },
  { key: "music",       label: "🎶 Music & DJ Services",        price: 65000 },
  { key: "mehendi",     label: "💅 Mehendi & Beauty",           price: 25000 },
  { key: "transport",   label: "🚗 Wedding Transport",          price: 40000 },
  { key: "gifts",       label: "🎁 Invitations & Gifts",        price: 45000 },
];

function MiniCalendar({ hall, selectedDate, onSelect }) {
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear]   = useState(new Date().getFullYear());
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay   = new Date(year, month, 1).getDay();
  const changeMonth = (d) => {
    let m = month + d, y = year;
    if (m < 0) { m = 11; y--; }
    if (m > 11) { m = 0; y++; }
    setMonth(m); setYear(y);
  };
  const selDay = selectedDate ? new Date(selectedDate).getDate() : null;
  const selMonth = selectedDate ? new Date(selectedDate).getMonth() : null;
  const selYear  = selectedDate ? new Date(selectedDate).getFullYear() : null;

  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
      {/* Cal header */}
      <div style={{ background: "var(--deep)", padding: "0.85rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", color: "#fff" }}>{MONTHS[month]} {year}</span>
        <div style={{ display: "flex", gap: "0.4rem" }}>
          {["‹","›"].map((a, i) => (
            <button key={i} onClick={() => changeMonth(i === 0 ? -1 : 1)}
              style={{ background: "none", border: "1px solid rgba(201,168,76,0.3)", borderRadius: "var(--radius)", width: 28, height: 28, color: "var(--gold)", cursor: "pointer", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center" }}>{a}</button>
          ))}
        </div>
      </div>
      {/* Day headers */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", background: "var(--cream-dark)" }}>
        {DAYS.map(d => <div key={d} style={{ textAlign: "center", fontSize: "0.68rem", textTransform: "uppercase", color: "var(--text-muted)", padding: "0.5rem 0", fontWeight: 500 }}>{d}</div>)}
      </div>
      {/* Days */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", padding: "0.5rem", gap: 2 }}>
        {Array(firstDay).fill(null).map((_, i) => <div key={i} />)}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(d => {
          const booked  = hall.bookedDates.includes(d);
          const isSel   = selDay === d && selMonth === month && selYear === year;
          const isToday = new Date().getDate() === d && new Date().getMonth() === month && new Date().getFullYear() === year;
          return (
            <div key={d} onClick={() => {
              if (booked) return;
              const m = String(month + 1).padStart(2,"0");
              const ds = String(d).padStart(2,"0");
              onSelect(`${year}-${m}-${ds}`);
            }}
              style={{
                textAlign: "center", padding: "0.5rem 0", fontSize: "0.85rem", borderRadius: "var(--radius)", cursor: booked ? "not-allowed" : "pointer",
                background: isSel ? "var(--gold)" : booked ? "#F5E6E6" : isToday ? "var(--cream-dark)" : "transparent",
                color: isSel ? "var(--deep)" : booked ? "#C0392B" : isToday ? "var(--gold-dark)" : "var(--text)",
                fontWeight: isSel ? 700 : isToday ? 600 : 400,
                border: isToday && !isSel ? "1px solid var(--gold)" : "1px solid transparent",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => { if (!booked && !isSel) e.currentTarget.style.background = "var(--cream-dark)"; }}
              onMouseLeave={e => { if (!booked && !isSel) e.currentTarget.style.background = "transparent"; }}>
              {d}
            </div>
          );
        })}
      </div>
      {/* Legend */}
      <div style={{ display: "flex", gap: "1.25rem", padding: "0.6rem 1rem", borderTop: "1px solid var(--border)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
        <span><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: "var(--gold)", marginRight: 4 }} />Selected</span>
        <span><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: "#F5E6E6", border: "1px solid #C0392B", marginRight: 4 }} />Booked</span>
        <span><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: "var(--cream-dark)", border: "1px solid var(--gold)", marginRight: 4 }} />Today</span>
      </div>
    </div>
  );
}

export default function BookingPage() {
  const { slug }  = useParams();
  const navigate  = useNavigate();
  const { user }  = useAuth();
  const hall      = halls.find(h => h.slug === slug);

  const [form, setForm] = useState({
    brideName: "", groomName: "",
    phone: user?.phone || "", email: user?.email || "",
    eventDate: "", guestCount: "",
    package: "",
    services: { photography: false, decoration: false, catering: false, music: false, mehendi: false, transport: false, gifts: false },
    specialRequests: "",
  });
  const [step, setStep]       = useState(1); // 1=details, 2=services, 3=review
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  if (!hall) return (
    <div style={{ paddingTop: 70, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2rem", marginBottom: "1rem" }}>Hall not found</h2>
        <button onClick={() => navigate("/")} style={{ background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.75rem 2rem", borderRadius: "var(--radius)", cursor: "pointer", fontFamily: "'Jost',sans-serif" }}>← Back to Home</button>
      </div>
    </div>
  );

  const set    = (key, val) => setForm(p => ({ ...p, [key]: val }));
  const setSvc = (key, val) => setForm(p => ({ ...p, services: { ...p.services, [key]: val } }));

  const total = hall.price + SERVICE_LIST.reduce((sum, s) => {
    if (!form.services[s.key]) return sum;
    if (s.perHead) return sum + (parseInt(form.guestCount) || 0) * s.perHead;
    return sum + s.price;
  }, 0);

  const inputStyle = {
    width: "100%", background: "#FAFAF8", border: "1.5px solid #E8E0D0",
    borderRadius: "var(--radius)", padding: "0.85rem 1.1rem",
    fontFamily: "'Jost',sans-serif", fontSize: "0.95rem", color: "var(--text)",
    outline: "none", transition: "border-color 0.2s, background 0.2s",
  };
  const labelStyle = {
    fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase",
    color: "var(--text-muted)", display: "block", marginBottom: "0.5rem", fontWeight: 500,
  };

  const handleSubmit = async () => {
    setError("");
    if (!form.brideName || !form.groomName || !form.phone || !form.email || !form.eventDate || !form.guestCount) {
      return setError("Please fill all required fields in Step 1.");
    }
    setLoading(true);
    const res = await bookingsAPI.create({ hallId: hall.id, ...form, totalAmount: total });
    setLoading(false);
    if (res.success) setConfirmed(res.booking);
    else setError(res.message || "Booking failed. Please try again.");
  };

  // ── CONFIRMED ────────────────────────────────────────────
  if (confirmed) return (
    <div style={{ paddingTop: 70, minHeight: "100vh", background: "var(--cream)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ maxWidth: 560, width: "100%", textAlign: "center", animation: "pageFadeUp 0.6s ease" }}>
        <div style={{ background: "linear-gradient(135deg, var(--deep), var(--brown))", borderRadius: "var(--radius-lg)", padding: "4rem 2rem", marginBottom: "1.5rem" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎊</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2.5rem", color: "var(--gold-light)", marginBottom: "0.5rem", fontWeight: 300 }}>Booking Submitted!</h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
            Thank you! We'll contact you within 24 hours to confirm your reservation for <strong style={{ color: "#fff" }}>{hall.name}</strong>.
          </p>
          <div style={{ display: "inline-block", background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.4)", borderRadius: "var(--radius)", padding: "0.5rem 1.5rem", fontFamily: "monospace", fontSize: "1.1rem", color: "var(--gold-light)", letterSpacing: "0.15em" }}>
            {confirmed.refId}
          </div>
          <div style={{ marginTop: "1rem", fontSize: "0.82rem", color: "rgba(255,255,255,0.5)" }}>Save this reference number</div>
        </div>
        {/* Summary */}
        <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.5rem", marginBottom: "1.5rem", textAlign: "left" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.25rem", color: "var(--deep)", marginBottom: "1rem" }}>Booking Summary</h3>
          {[
            ["Venue", hall.name],
            ["Date", new Date(form.eventDate).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })],
            ["Couple", `${form.brideName} & ${form.groomName}`],
            ["Guests", `${form.guestCount} guests`],
            ["Total", `LKR ${total.toLocaleString()}`],
          ].map(([label, val]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid var(--border)", fontSize: "0.88rem" }}>
              <span style={{ color: "var(--text-muted)" }}>{label}</span>
              <span style={{ color: label === "Total" ? "var(--gold-dark)" : "var(--text)", fontWeight: label === "Total" ? 600 : 400, fontFamily: label === "Total" ? "'Cormorant Garamond',serif" : "inherit", fontSize: label === "Total" ? "1.1rem" : "inherit" }}>{val}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button onClick={() => navigate("/")} style={{ flex: 1, background: "none", border: "1px solid var(--border)", color: "var(--text)", padding: "0.85rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.85rem", cursor: "pointer" }}>← Back to Home</button>
          <button onClick={() => navigate("/dashboard")} style={{ flex: 1, background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.85rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer" }}>View My Bookings →</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: 70, minHeight: "100vh", background: "var(--cream)" }}>

      {/* ── PAGE HEADER ── */}
      <div style={{ background: "var(--deep2)", padding: "2.5rem 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.5rem" }}>Book Your Venue</div>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(1.8rem,3vw,2.8rem)", color: "#fff", fontWeight: 300 }}>{hall.name}</h1>
            <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.88rem", marginTop: "0.3rem" }}>📍 {hall.location}, Northern Province &nbsp;·&nbsp; From {hall.priceStr}</div>
          </div>
          <button onClick={() => navigate(`/halls/${hall.slug}`)} style={{ background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)", padding: "0.55rem 1.25rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", cursor: "pointer" }}>← Back to Hall</button>
        </div>
      </div>

      {/* ── STEP INDICATOR ── */}
      <div style={{ background: "#fff", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem", display: "flex" }}>
          {[["1","Your Details"],["2","Add-on Services"],["3","Review & Confirm"]].map(([num, label], i) => {
            const active  = step === i + 1;
            const done    = step > i + 1;
            return (
              <div key={num} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "1.1rem 1.5rem", borderBottom: `2px solid ${active ? "var(--gold)" : "transparent"}`, cursor: done ? "pointer" : "default", transition: "all 0.2s" }}
                onClick={() => done && setStep(i + 1)}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: active ? "var(--gold)" : done ? "var(--deep)" : "var(--cream-dark)", color: active ? "var(--deep)" : done ? "var(--gold-light)" : "var(--text-muted)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.82rem", fontWeight: 600, flexShrink: 0, transition: "all 0.2s" }}>
                  {done ? "✓" : num}
                </div>
                <span style={{ fontSize: "0.82rem", letterSpacing: "0.05em", color: active ? "var(--gold-dark)" : done ? "var(--text)" : "var(--text-muted)", fontWeight: active ? 500 : 400, whiteSpace: "nowrap" }}>{label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── BODY ── */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "3rem 2rem 5rem", display: "grid", gridTemplateColumns: "1fr 360px", gap: "3rem", alignItems: "start" }}>

        {/* LEFT — form */}
        <div style={{ animation: "pageFadeUp 0.4s ease" }}>

          {/* Error */}
          {error && (
            <div style={{ background: "#FEE2E2", border: "1px solid #FECACA", borderRadius: "var(--radius)", padding: "0.85rem 1.1rem", marginBottom: "1.5rem", fontSize: "0.88rem", color: "#991B1B" }}>
              ⚠️ {error}
            </div>
          )}

          {/* ── STEP 1: DETAILS ── */}
          {step === 1 && (
            <div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "var(--deep)", marginBottom: "0.5rem" }}>Your Details</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginBottom: "2rem" }}>Tell us about the couple and the event.</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                {[
                  ["Bride's Name *","brideName","text","Full name"],
                  ["Groom's Name *","groomName","text","Full name"],
                  ["Contact Phone *","phone","tel","+94 77 XXX XXXX"],
                  ["Email Address *","email","email","your@email.com"],
                ].map(([label, key, type, ph]) => (
                  <div key={key}>
                    <label style={labelStyle}>{label}</label>
                    <input type={type} placeholder={ph} value={form[key]} style={inputStyle}
                      onChange={e => set(key, e.target.value)}
                      onFocus={e => { e.target.style.borderColor = "var(--gold)"; e.target.style.background = "#fff"; }}
                      onBlur={e => { e.target.style.borderColor = "#E8E0D0"; e.target.style.background = "#FAFAF8"; }} />
                  </div>
                ))}

                {/* Wedding date */}
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={labelStyle}>Wedding Date *</label>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>Click an available date on the calendar, or type below.</p>
                  <MiniCalendar hall={hall} selectedDate={form.eventDate} onSelect={d => set("eventDate", d)} />
                  {form.eventDate && (
                    <div style={{ marginTop: "0.75rem", background: "var(--cream-dark)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "0.65rem 1rem", fontSize: "0.88rem", color: "var(--gold-dark)", fontWeight: 500 }}>
                      ✅ Selected: {new Date(form.eventDate).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                    </div>
                  )}
                </div>

                {/* Guest count */}
                <div>
                  <label style={labelStyle}>Guest Count *</label>
                  <input type="number" min="1" max={hall.capacity} placeholder={`Max ${hall.capacity}`} value={form.guestCount} style={inputStyle}
                    onChange={e => set("guestCount", e.target.value)}
                    onFocus={e => { e.target.style.borderColor = "var(--gold)"; e.target.style.background = "#fff"; }}
                    onBlur={e => { e.target.style.borderColor = "#E8E0D0"; e.target.style.background = "#FAFAF8"; }} />
                  <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>Hall capacity: up to {hall.capacity.toLocaleString()} guests</p>
                </div>

                {/* Package */}
                <div>
                  <label style={labelStyle}>Select Package</label>
                  <select value={form.package} onChange={e => set("package", e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}
                    onFocus={e => { e.target.style.borderColor = "var(--gold)"; e.target.style.background = "#fff"; }}
                    onBlur={e => { e.target.style.borderColor = "#E8E0D0"; e.target.style.background = "#FAFAF8"; }}>
                    <option value="">Choose a package</option>
                    {hall.packages.map(p => <option key={p.name} value={p.name}>{p.name} — {p.price}</option>)}
                  </select>
                </div>

                {/* Special requests */}
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={labelStyle}>Special Requests</label>
                  <textarea placeholder="Any special arrangements, dietary requirements, accessibility needs..." value={form.specialRequests}
                    onChange={e => set("specialRequests", e.target.value)}
                    style={{ ...inputStyle, minHeight: 100, resize: "vertical" }} />
                </div>
              </div>

              <button onClick={() => {
                if (!form.brideName || !form.groomName || !form.phone || !form.email || !form.eventDate || !form.guestCount) {
                  setError("Please fill all required fields."); return;
                }
                setError(""); setStep(2);
              }} style={{ marginTop: "2rem", background: "var(--gold)", color: "var(--deep)", border: "none", padding: "1rem 2.5rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", width: "100%" }}>
                Continue to Services →
              </button>
            </div>
          )}

          {/* ── STEP 2: SERVICES ── */}
          {step === 2 && (
            <div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "var(--deep)", marginBottom: "0.5rem" }}>Add-on Services</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginBottom: "2rem" }}>Enhance your wedding with our partner services. All optional.</p>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {SERVICE_LIST.map(svc => {
                  const on = form.services[svc.key];
                  return (
                    <div key={svc.key} onClick={() => setSvc(svc.key, !on)}
                      style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: on ? "rgba(201,168,76,0.06)" : "#fff", border: `1.5px solid ${on ? "var(--gold)" : "#E8E0D0"}`, borderRadius: "var(--radius-lg)", padding: "1.1rem 1.25rem", cursor: "pointer", transition: "all 0.2s" }}
                      onMouseEnter={e => { if (!on) e.currentTarget.style.borderColor = "var(--gold)"; }}
                      onMouseLeave={e => { if (!on) e.currentTarget.style.borderColor = "#E8E0D0"; }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${on ? "var(--gold)" : "#ccc"}`, background: on ? "var(--gold)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s" }}>
                          {on && <span style={{ color: "var(--deep)", fontSize: "0.7rem", fontWeight: 700 }}>✓</span>}
                        </div>
                        <div>
                          <div style={{ fontSize: "0.92rem", fontWeight: 500, color: "var(--text)" }}>{svc.label}</div>
                          {svc.key === "catering" && form.guestCount && (
                            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
                              {form.guestCount} guests × LKR 1,200 = LKR {(parseInt(form.guestCount) * 1200).toLocaleString()}
                            </div>
                          )}
                        </div>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.15rem", color: on ? "var(--gold-dark)" : "var(--text-muted)", fontWeight: 500 }}>
                          {svc.perHead ? `LKR 1,200/head` : `+ LKR ${svc.price.toLocaleString()}`}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
                <button onClick={() => setStep(1)} style={{ flex: 1, background: "none", border: "1.5px solid var(--border)", color: "var(--text)", padding: "1rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.88rem", cursor: "pointer" }}>← Back</button>
                <button onClick={() => { setError(""); setStep(3); }} style={{ flex: 2, background: "var(--gold)", color: "var(--deep)", border: "none", padding: "1rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>Review Booking →</button>
              </div>
            </div>
          )}

          {/* ── STEP 3: REVIEW ── */}
          {step === 3 && (
            <div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "var(--deep)", marginBottom: "0.5rem" }}>Review & Confirm</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginBottom: "2rem" }}>Please review your booking details before confirming.</p>

              {/* Couple details review */}
              <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden", marginBottom: "1.25rem" }}>
                <div style={{ padding: "1rem 1.5rem", background: "var(--cream-dark)", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", fontWeight: 500 }}>Your Details</span>
                  <button onClick={() => setStep(1)} style={{ background: "none", border: "none", color: "var(--gold-dark)", fontSize: "0.8rem", cursor: "pointer", fontFamily: "'Jost',sans-serif" }}>Edit</button>
                </div>
                <div style={{ padding: "1.25rem 1.5rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  {[["Bride","brideName"],["Groom","groomName"],["Phone","phone"],["Email","email"],["Date","eventDate"],["Guests","guestCount"]].map(([label, key]) => (
                    <div key={key}>
                      <div style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "0.2rem" }}>{label}</div>
                      <div style={{ fontSize: "0.9rem", color: "var(--text)", fontWeight: 500 }}>
                        {key === "eventDate" ? new Date(form[key]).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : key === "guestCount" ? `${form[key]} guests` : form[key]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Services review */}
              {Object.values(form.services).some(Boolean) && (
                <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden", marginBottom: "1.25rem" }}>
                  <div style={{ padding: "1rem 1.5rem", background: "var(--cream-dark)", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", fontWeight: 500 }}>Add-on Services</span>
                    <button onClick={() => setStep(2)} style={{ background: "none", border: "none", color: "var(--gold-dark)", fontSize: "0.8rem", cursor: "pointer", fontFamily: "'Jost',sans-serif" }}>Edit</button>
                  </div>
                  <div style={{ padding: "1.25rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {SERVICE_LIST.filter(s => form.services[s.key]).map(s => (
                      <div key={s.key} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem" }}>
                        <span style={{ color: "var(--text)" }}>{s.label}</span>
                        <span style={{ color: "var(--gold-dark)", fontWeight: 500 }}>{s.perHead ? `LKR ${((parseInt(form.guestCount)||0)*s.perHead).toLocaleString()}` : `LKR ${s.price.toLocaleString()}`}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Special requests */}
              {form.specialRequests && (
                <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.25rem 1.5rem", marginBottom: "1.25rem" }}>
                  <div style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "0.5rem" }}>Special Requests</div>
                  <p style={{ fontSize: "0.88rem", color: "var(--text)", lineHeight: 1.6 }}>{form.specialRequests}</p>
                </div>
              )}

              <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                <button onClick={() => setStep(2)} style={{ flex: 1, background: "none", border: "1.5px solid var(--border)", color: "var(--text)", padding: "1rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.88rem", cursor: "pointer" }}>← Back</button>
                <button onClick={handleSubmit} disabled={loading}
                  style={{ flex: 2, background: loading ? "var(--text-muted)" : "var(--gold)", color: "var(--deep)", border: "none", padding: "1rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", cursor: loading ? "not-allowed" : "pointer" }}>
                  {loading ? "Confirming..." : "✓ Confirm Booking"}
                </button>
              </div>
              <p style={{ textAlign: "center", fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "1rem" }}>No payment required now. We'll confirm within 24 hours.</p>
            </div>
          )}
        </div>

        {/* RIGHT — booking summary sidebar */}
        <div style={{ position: "sticky", top: 100 }}>
          <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
            {/* Hall preview */}
            <div style={{ height: 160, background: `linear-gradient(135deg,${hall.gradientFrom},${hall.gradientTo})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "5rem", position: "relative" }}>
              {hall.emoji}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent,rgba(26,18,8,0.7))", padding: "1rem" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.2rem", color: "#fff" }}>{hall.name}</div>
                <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.65)" }}>📍 {hall.location}</div>
              </div>
            </div>

            {/* Price breakdown */}
            <div style={{ padding: "1.25rem" }}>
              <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: "1rem", fontWeight: 500 }}>Price Breakdown</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem" }}>
                  <span style={{ color: "var(--text-muted)" }}>Hall Rental</span>
                  <span style={{ color: "var(--text)" }}>{hall.priceStr}</span>
                </div>
                {SERVICE_LIST.filter(s => form.services[s.key]).map(s => (
                  <div key={s.key} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
                    <span style={{ color: "var(--text-muted)" }}>{s.label.split(" ").slice(1).join(" ")}</span>
                    <span style={{ color: "var(--text)" }}>+ LKR {(s.perHead ? (parseInt(form.guestCount)||0)*s.perHead : s.price).toLocaleString()}</span>
                  </div>
                ))}
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: "0.75rem", marginTop: "0.25rem", display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 500, color: "var(--text)" }}>Estimated Total</span>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.4rem", color: "var(--gold-dark)", fontWeight: 500 }}>LKR {total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div style={{ padding: "1rem 1.25rem", background: "var(--cream-dark)", borderTop: "1px solid var(--border)" }}>
              {[["Capacity", `Up to ${hall.capacity.toLocaleString()} guests`],["Rating", `★ ${hall.rating} (${hall.reviewCount} reviews)`]].map(([l,v]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", padding: "0.3rem 0" }}>
                  <span style={{ color: "var(--text-muted)" }}>{l}</span>
                  <span style={{ color: "var(--text)", fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>

            {/* Step indicator */}
            <div style={{ padding: "1rem 1.25rem", borderTop: "1px solid var(--border)", background: "#fff" }}>
              <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "0.75rem" }}>Booking Progress</div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {["Details","Services","Confirm"].map((s, i) => (
                  <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: step > i ? "var(--gold)" : "var(--cream-dark)", transition: "background 0.3s" }} />
                ))}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.5rem", textAlign: "center" }}>Step {step} of 3</div>
            </div>
          </div>

          {/* Hall packages quick view */}
          <div style={{ marginTop: "1rem", background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.25rem" }}>
            <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "0.75rem", fontWeight: 500 }}>Available Packages</div>
            {hall.packages.map(p => (
              <div key={p.name} onClick={() => set("package", p.name)}
                style={{ padding: "0.65rem 0.85rem", borderRadius: "var(--radius)", marginBottom: "0.4rem", background: form.package === p.name ? "rgba(201,168,76,0.08)" : "var(--cream)", border: `1px solid ${form.package === p.name ? "var(--gold)" : "var(--border)"}`, cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.85rem", color: "var(--text)", fontWeight: 500 }}>{p.name}</span>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1rem", color: "var(--gold-dark)" }}>{p.price}</span>
                </div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>{p.note}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
