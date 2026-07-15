import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { halls } from "../data/halls";



const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["S","M","T","W","T","F","S"];


export default function HallDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const hall = halls.find(h => h.slug === slug);
  const [activeTab, setActiveTab] = useState("overview");
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const [selDate, setSelDate] = useState(null);

  if (!hall) return <div style={{ padding: "10rem 2rem", textAlign: "center" }}><h2>Hall not found.</h2><button onClick={() => navigate("/")}>← Go Home</button></div>;

  const changeMonth = (d) => { let m = calMonth + d, y = calYear; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } setCalMonth(m); setCalYear(y); setSelDate(null); };
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const others = halls.filter(h => h.id !== hall.id).slice(0, 3);
  const TABS = ["overview","gallery","packages","reviews","location"];

  return (
    <div style={{ paddingTop: 70 }}>
      {/* HERO GALLERY */}
      <div className="detail-hero-anim" style={{ position: "relative", height: "70vh", minHeight: 500, overflow: "hidden", background: "var(--deep2)", display: "flex", alignItems: "flex-end" }}>
        <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "2fr 1fr", gridTemplateRows: "1fr 1fr", gap: 3 }}>
          <div style={{ gridRow: "1/3", background: `linear-gradient(135deg,${hall.gradientFrom},${hall.gradientTo})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8rem" }}>{hall.emoji}</div>
          <div style={{ background: `linear-gradient(135deg,${hall.gradientTo},${hall.gradientFrom})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem" }}>🌸</div>
          <div style={{ background: `linear-gradient(45deg,${hall.gradientFrom},${hall.gradientTo})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem" }}>✨</div>
        </div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,18,8,0.92) 0%, rgba(26,18,8,0.3) 50%, transparent 100%)" }} />
        <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1280, margin: "0 auto", padding: "0 2rem 3rem" }}>
          <div className="detail-badge-anim" style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
            {[hall.badge, "Available 2025", hall.district+" District"].map(b => <span key={b} style={{ background: b === hall.badge ? "var(--gold)" : "rgba(255,255,255,0.1)", color: b === hall.badge ? "var(--deep)" : "rgba(255,255,255,0.8)", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.3rem 0.85rem", borderRadius: 2, fontWeight: 500, border: b === hall.badge ? "none" : "1px solid rgba(255,255,255,0.2)" }}>{b}</span>)}
          </div>
          <h1 className="detail-title-anim" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2.5rem,5vw,4rem)", color: "#fff", fontWeight: 300, lineHeight: 1.1, marginBottom: "0.75rem" }}>{hall.name}</h1>
          <div className="detail-title-anim" style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem", marginBottom: "1.25rem" }}>📍 {hall.location}, Northern Province, Sri Lanka</div>
          <div className="detail-meta-anim" style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            {[["Capacity",`Up to ${hall.capacity.toLocaleString()} guests`],["Price from",hall.priceStr],["Rating",`★ ${hall.rating} (${hall.reviewCount} reviews)`],["District",hall.district]].map(([l,v]) => (
              <div key={l}>
                <div style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.45)" }}>{l}</div>
                <div style={{ fontSize: l === "Price from" ? "1.5rem" : "1rem", color: l === "Price from" ? "var(--gold-light)" : "rgba(255,255,255,0.9)", fontFamily: l === "Price from" ? "'Cormorant Garamond',serif" : "inherit", fontWeight: 500 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* STICKY BAR */}
      <div style={{ position: "sticky", top: 70, zIndex: 800, background: "var(--deep)", borderBottom: "2px solid var(--gold)", padding: "0.75rem 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.3rem", color: "var(--gold-light)" }}>{hall.name}</div>
            <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)" }}>From <span style={{ color: "var(--gold)", fontWeight: 500 }}>{hall.priceStr}</span></div>
          </div>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button onClick={() => navigate("/")} style={{ background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)", padding: "0.5rem 1rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>← All Venues</button>
            <button onClick={() => navigate(`/booking/${hall.slug}`)} style={{ background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.6rem 1.5rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>Book Now</button>
          </div>
        </div>
      </div>

      {/* DETAIL BODY */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "3rem 2rem 5rem", display: "grid", gridTemplateColumns: "1fr 380px", gap: "3rem" }}>
        {/* MAIN */}
        <div className="detail-body-anim">
          {/* TABS */}
          <div style={{ display: "flex", borderBottom: "2px solid var(--border)", marginBottom: "2.5rem", overflowX: "auto" }}>
            {TABS.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ background: "none", border: "none", borderBottom: `2px solid ${activeTab === tab ? "var(--gold)" : "transparent"}`, marginBottom: -2, padding: "0.9rem 1.5rem", fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", letterSpacing: "0.1em", textTransform: "uppercase", color: activeTab === tab ? "var(--gold-dark)" : "var(--text-muted)", cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.2s" }}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
            ))}
          </div>

          {/* OVERVIEW */}
          {activeTab === "overview" && <div className="tab-anim">
            <h3 style={{ fontSize: "1.5rem", color: "var(--deep)", marginBottom: "1rem" }}>About This Venue</h3>
            <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "2.5rem" }}>{hall.longDesc}</p>
            <h3 style={{ fontSize: "1.5rem", color: "var(--deep)", marginBottom: "1rem" }}>Amenities & Facilities</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: "0.75rem", marginBottom: "2.5rem" }}>
              {hall.amenities.map(a => <div key={a} style={{ display: "flex", alignItems: "center", gap: "0.75rem", background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "0.75rem 1rem", fontSize: "0.82rem" }}>{a}</div>)}
            </div>
            <h3 style={{ fontSize: "1.5rem", color: "var(--deep)", marginBottom: "1rem" }}>Nearby Landmarks</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {hall.nearbyLandmarks.map(l => <span key={l} style={{ background: "var(--cream-dark)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "0.3rem 0.75rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>📍 {l}</span>)}
            </div>
          </div>}

          {/* GALLERY */}
          {activeTab === "gallery" && <div className="tab-anim" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.75rem" }}>
            {["🏛️","🌸","✨","🕌","🌿","💐","🎊","🪔","🏮"].map((em, i) => (
              <div key={i} style={{ borderRadius: "var(--radius)", overflow: "hidden", aspectRatio: "4/3", background: `linear-gradient(135deg,${hall.gradientFrom},${hall.gradientTo})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem", cursor: "pointer", border: "2px solid transparent", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.transform = "scale(1.02)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.transform = "scale(1)"; }}>{em}</div>
            ))}
          </div>}

          {/* PACKAGES */}
          {activeTab === "packages" && <div className="tab-anim" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {hall.packages.map(p => (
              <div key={p.name} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.5rem", display: "grid", gridTemplateColumns: "1fr auto", gap: "1rem", alignItems: "start", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.boxShadow = "var(--shadow)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.25rem", color: "var(--deep)", marginBottom: "0.3rem" }}>{p.name}</div>
                  <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginTop: "0.75rem" }}>
                    {p.tags.map(t => <span key={t} style={{ background: "var(--cream-dark)", color: "var(--brown)", padding: "0.2rem 0.6rem", borderRadius: 2, fontSize: "0.72rem" }}>{t}</span>)}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.6rem", color: "var(--gold-dark)" }}>{p.price}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{p.note}</div>
                  <button onClick={() => navigate(`/booking/${hall.slug}`)} style={{ background: "var(--deep)", color: "var(--gold-light)", border: "none", padding: "0.5rem 1rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.75rem", cursor: "pointer", marginTop: "0.5rem", width: "100%", letterSpacing: "0.08em", textTransform: "uppercase" }}>Select →</button>
                </div>
              </div>
            ))}
          </div>}

          {/* REVIEWS */}
          {activeTab === "reviews" && <div className="tab-anim">
            <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "2rem", alignItems: "center", background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.5rem", marginBottom: "2rem" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "4rem", lineHeight: 1, color: "var(--deep)" }}>{hall.rating}</div>
                <div style={{ color: "var(--gold)", fontSize: "1.3rem", letterSpacing: 2 }}>★★★★★</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>{hall.reviewCount} reviews</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {[5,4,3,2,1].map(n => <div key={n} style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  <span style={{ width: 24, textAlign: "right" }}>{n}★</span>
                  <div style={{ flex: 1, height: 6, background: "var(--cream-dark)", borderRadius: 3, overflow: "hidden" }}><div style={{ height: "100%", background: "var(--gold)", borderRadius: 3, width: n >= 4 ? `${60 + n * 8}%` : `${n * 10}%` }} /></div>
                  <span>{n >= 4 ? `${60 + n * 8}%` : `${n * 10}%`}</span>
                </div>)}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {hall.reviewsList.map((r, i) => (
                <div key={i} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,var(--gold),var(--brown))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 600, color: "var(--cream)" }}>{r.initials}</div>
                      <div><div style={{ fontWeight: 500, fontSize: "0.9rem" }}>{r.name}</div><div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{r.date}</div></div>
                    </div>
                    <div style={{ color: "var(--gold)", fontSize: "0.85rem" }}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
                  </div>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: 1.7, fontStyle: "italic" }}>"{r.text}"</p>
                </div>
              ))}
            </div>
          </div>}

          {/* LOCATION */}
          {activeTab === "location" && <div className="tab-anim" style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "2rem" }}>
            <h3 style={{ fontSize: "1.5rem", color: "var(--deep)", marginBottom: "1rem" }}>Getting Here</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
              {hall.nearbyLandmarks.map(l => <span key={l} style={{ background: "var(--cream-dark)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "0.3rem 0.75rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>📍 {l}</span>)}
            </div>
            <div style={{ background: "var(--cream-dark)", borderRadius: "var(--radius)", height: 280, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--border)" }}>
              <div style={{ textAlign: "center", color: "var(--text-muted)" }}><div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>🗺️</div><p>{hall.name} — {hall.location}, Northern Sri Lanka</p></div>
            </div>
          </div>}
        </div>

        {/* SIDEBAR */}
        <div className="sidebar-anim">
          <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.75rem", position: "sticky", top: 140 }}>
            <h3 style={{ fontSize: "1.5rem", color: "var(--deep)", marginBottom: "0.25rem" }}>Book This Venue</h3>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "var(--gold-dark)", marginBottom: "1.5rem" }}>{hall.priceStr.split("/")[0]} <span style={{ fontFamily: "'Jost',sans-serif", fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 400 }}>/ day</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[["Wedding Date","date",""],["Guest Count","number","Estimated guests"]].map(([l,t,ph]) => (
                <div key={l}><div style={{ fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "0.35rem" }}>{l}</div>
                <input type={t} placeholder={ph} style={{ width: "100%", background: "var(--cream)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "0.65rem 0.9rem", fontFamily: "'Jost',sans-serif", fontSize: "0.88rem", outline: "none" }} /></div>
              ))}
            </div>
            <hr style={{ border: "none", borderTop: "1px solid var(--border)", margin: "1.25rem 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.95rem", fontWeight: 500, color: "var(--text)", padding: "0.5rem 0" }}><span>Estimated Total</span><span style={{ color: "var(--gold-dark)" }}>{hall.priceStr}</span></div>
            <button onClick={() => navigate(`/booking/${hall.slug}`)} style={{ width: "100%", background: "var(--gold)", color: "var(--deep)", border: "none", padding: "1rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "0.75rem" }}>Book Now →</button>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", textAlign: "center", marginTop: "0.75rem", lineHeight: 1.5 }}>No payment required to reserve. We'll confirm within 24 hours.</p>

            {/* MINI CALENDAR */}
            <hr style={{ border: "none", borderTop: "1px solid var(--border)", margin: "1.25rem 0" }} />
            <div style={{ fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "0.75rem" }}>Availability Calendar</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <span style={{ fontWeight: 500, fontSize: "0.88rem" }}>{MONTHS[calMonth]} {calYear}</span>
              <div style={{ display: "flex", gap: "0.3rem" }}>
                {["‹","›"].map((a, i) => <button key={i} onClick={() => changeMonth(i === 0 ? -1 : 1)} style={{ background: "none", border: "1px solid var(--border)", borderRadius: "var(--radius)", width: 26, height: 26, cursor: "pointer", fontSize: "0.9rem", color: "var(--text-muted)" }}>{a}</button>)}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2 }}>
              {DAYS.map(d => <div key={d} style={{ textAlign: "center", fontSize: "0.65rem", textTransform: "uppercase", color: "var(--text-muted)", padding: "0.3rem 0" }}>{d}</div>)}
              {Array(firstDay).fill(null).map((_, i) => <div key={i} />)}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(d => {
                const booked = hall.bookedDates.includes(d);
                const sel = selDate === d;
                return <div key={d} onClick={() => !booked && setSelDate(d)} style={{ textAlign: "center", fontSize: "0.78rem", padding: "0.35rem 0", borderRadius: "var(--radius)", cursor: booked ? "not-allowed" : "pointer", background: booked ? "#F5E6E6" : sel ? "var(--gold)" : "transparent", color: booked ? "#C0392B" : sel ? "var(--deep)" : "var(--text)", fontWeight: sel ? 600 : 400, transition: "all 0.15s" }}>{d}</div>;
              })}
            </div>
            <div style={{ display: "flex", gap: "1rem", marginTop: "0.75rem", fontSize: "0.72rem", color: "var(--text-muted)" }}>
              <span>🟡 Selected</span><span style={{ color: "#C0392B" }}>🔴 Booked</span><span>⚪ Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* SIMILAR HALLS */}
      <div style={{ background: "var(--cream-dark)", padding: "4rem 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", color: "var(--gold)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
              <span style={{ width: 24, height: 1, background: "var(--gold)", display: "inline-block" }} />More Venues<span style={{ width: 24, height: 1, background: "var(--gold)", display: "inline-block" }} />
            </div>
            <h2 style={{ fontSize: "2rem", color: "var(--deep)", fontWeight: 300 }}>Similar Halls You Might Like</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
            {others.map(h => (
              <div key={h.id} onClick={() => { navigate(`/halls/${h.slug}`); window.scrollTo(0,0); }} style={{ background: "#fff", borderRadius: "var(--radius-lg)", overflow: "hidden", border: "1px solid var(--border)", cursor: "pointer", transition: "all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow)"; e.currentTarget.style.borderColor = "var(--gold)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--border)"; }}>
                <div style={{ height: 160, background: `linear-gradient(135deg,${h.gradientFrom},${h.gradientTo})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem" }}>{h.emoji}</div>
                <div style={{ padding: "1rem 1.25rem" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", color: "var(--deep)", marginBottom: "0.25rem" }}>{h.name}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>📍 {h.location}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", color: "var(--gold-dark)" }}>{h.priceStr.split("/")[0]}</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>★ {h.rating} · {h.capacity} guests</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
