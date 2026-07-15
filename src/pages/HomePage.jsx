import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { halls, testimonials } from "../data/halls";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["S","M","T","W","T","F","S"];

const ADS = [
  {
    id: 1,
    tag: "🌟 Featured Venue",
    title: "Nallur Palace Banquet",
    subtitle: "Jaffna's Most Celebrated Wedding Hall",
    desc: "Grand 800-guest capacity · 5-acre estate · Nallur Temple vicinity · In-house kitchen",
    cta: "Book for 2025",
    ctaLink: "/booking/nallur-palace-banquet",
    secondaryCta: "View Details",
    secondaryLink: "/halls/nallur-palace-banquet",
    bg: "linear-gradient(120deg, #1A1208 0%, #3D2010 50%, #5C3D1E 100%)",
    accent: "#C9A84C",
    emoji: "🏛️",
    badge: "Limited Dates Available",
    badgeBg: "#C0392B",
    price: "From LKR 350,000/day",
  },
  {
    id: 2,
    tag: "💎 Luxury Exclusive",
    title: "Vavuniya Crystal Gardens",
    subtitle: "Northern Sri Lanka's Grandest Venue",
    desc: "1,000 guests · 5-acre gardens · Crystal canopy entrance · On-site guest lodge",
    cta: "Reserve Your Date",
    ctaLink: "/booking/vavuniya-crystal-gardens",
    secondaryCta: "Explore Venue",
    secondaryLink: "/halls/vavuniya-crystal-gardens",
    bg: "linear-gradient(120deg, #0A1F0A 0%, #0E2D1A 50%, #1A4D2E 100%)",
    accent: "#C9A84C",
    emoji: "💎",
    badge: "5-Star Rated",
    badgeBg: "#2D6A4F",
    price: "From LKR 420,000/day",
  },
  {
    id: 3,
    tag: "🎁 lucky Offer",
    title: "Book Hall + Services Bundle",
    subtitle: "Save Up to 20% on Combined Packages",
    desc: "Photography · Catering · Decorations · Music · Transport — all in one booking",
    cta: "Get a Quote",
    ctaLink: "/halls",
    secondaryCta: "View Services",
    secondaryLink: "/categories",
    bg: "linear-gradient(120deg, #1A0820 0%, #2D1040 50%, #3D1A5C 100%)",
    accent: "#C9A84C",
    emoji: "✨",
    badge: "Limited Time Offer",
    badgeBg: "#8B4513",
    price: "Bundle deals available",
  },
  {
    id: 4,
    tag: "👑 Premium Choice",
    title: "Pallai Grand Banquets",
    subtitle: "Gold-Leaf Interiors · Swarovski Chandeliers",
    desc: "1,200 guests · 4 independent halls · 5-star kitchen · World-class luxury",
    cta: "Book Now",
    ctaLink: "/booking/pallai-grand-banquets",
    secondaryCta: "See the Hall",
    secondaryLink: "/halls/pallai-grand-banquets",
    bg: "linear-gradient(120deg, #200A0A 0%, #3D1010 50%, #5C1A1A 100%)",
    accent: "#C9A84C",
    emoji: "👑",
    badge: "Most Luxurious",
    badgeBg: "#8B6914",
    price: "From LKR 500,000/day",
  },
];

function AdSlider() {
  const navigate   = useNavigate();
  const [current, setCurrent]   = useState(0);
  const [paused, setPaused]     = useState(false);
  const intervalRef = useRef(null);
  const DURATION = 5000;

  const goTo = (idx) => { setCurrent(idx); };
  const next = () => goTo((current + 1) % ADS.length);
  const prev = () => goTo((current - 1 + ADS.length) % ADS.length);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(next, DURATION);
    return () => clearInterval(intervalRef.current);
  }, [current, paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      style={{ position: "relative", height: 340, overflow: "hidden" }}>

      <style>{`
        @keyframes adIn  { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .ad-slide-active { animation: adIn 0.55s cubic-bezier(0.22,1,0.36,1) both; }
      `}</style>

      {/* All slides stacked — only active one visible */}
      {ADS.map((ad, i) => (
        <div key={ad.id}
          style={{ position: "absolute", inset: 0, background: ad.bg, opacity: i === current ? 1 : 0, transition: "opacity 0.55s ease", pointerEvents: i === current ? "auto" : "none", zIndex: i === current ? 2 : 1 }}>

          {/* Pattern */}
          <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "repeating-linear-gradient(45deg,#C9A84C 0,#C9A84C 1px,transparent 0,transparent 50%),repeating-linear-gradient(-45deg,#C9A84C 0,#C9A84C 1px,transparent 0,transparent 50%)", backgroundSize: "24px 24px", pointerEvents: "none" }} />

          {/* Big background emoji */}
          <div style={{ position: "absolute", right: "5%", bottom: 0, fontSize: "13rem", opacity: 0.1, userSelect: "none", pointerEvents: "none", lineHeight: 1 }}>{ad.emoji}</div>

          {/* Content — only animate when this slide is active */}
          <div className={i === current ? "ad-slide-active" : ""}
            style={{ position: "relative", zIndex: 3, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 1280, margin: "0 auto", padding: "0 4rem" }}>

            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.1rem", flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", color: ad.accent, fontWeight: 600 }}>{ad.tag}</span>
              <span style={{ background: ad.badgeBg, color: "#fff", fontSize: "0.68rem", letterSpacing: "0.08em", textTransform: "uppercase", padding: "0.2rem 0.65rem", borderRadius: 2, fontWeight: 600 }}>{ad.badge}</span>
            </div>

            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,4vw,3.2rem)", color: "#fff", fontWeight: 300, lineHeight: 1.15, marginBottom: "0.5rem", maxWidth: 600 }}>{ad.title}</h2>
            <div style={{ fontSize: "1rem", color: ad.accent, fontWeight: 500, marginBottom: "0.55rem" }}>{ad.subtitle}</div>
            <div style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.6, marginBottom: "1.6rem", maxWidth: 520 }}>{ad.desc}</div>

            <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
              <button onClick={() => navigate(ad.ctaLink)}
                style={{ background: ad.accent, color: "#1A1208", border: "none", padding: "0.85rem 2rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.88rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background="#fff"}
                onMouseLeave={e => e.currentTarget.style.background=ad.accent}>
                {ad.cta} →
              </button>
              <button onClick={() => navigate(ad.secondaryLink)}
                style={{ background: "transparent", color: "rgba(255,255,255,0.75)", border: "1px solid rgba(255,255,255,0.25)", padding: "0.85rem 1.75rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.88rem", letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=ad.accent; e.currentTarget.style.color=ad.accent; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.25)"; e.currentTarget.style.color="rgba(255,255,255,0.75)"; }}>
                {ad.secondaryCta}
              </button>
              <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>{ad.price}</span>
            </div>
          </div>
        </div>
      ))}

      {/* Prev / Next arrows — always on top */}
      {[{ pos: { left: 16 }, icon: "‹", fn: prev }, { pos: { right: 16 }, icon: "›", fn: next }].map((a, i) => (
        <button key={i} onClick={a.fn}
          style={{ position: "absolute", ...a.pos, top: "50%", transform: "translateY(-50%)", zIndex: 20, width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", fontSize: "1.2rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", backdropFilter: "blur(4px)" }}
          onMouseEnter={e => { e.currentTarget.style.background="rgba(201,168,76,0.3)"; e.currentTarget.style.borderColor="var(--gold)"; }}
          onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.1)"; e.currentTarget.style.borderColor="rgba(255,255,255,0.2)"; }}>
          {a.icon}
        </button>
      ))}

      {/* Bottom — dots only */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 20 }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "0.6rem", padding: "0.85rem" }}>
          {ADS.map((_, i) => (
            <button key={i} onClick={() => goTo(i)}
              style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 4, border: "none", background: i === current ? ADS[current].accent : "rgba(255,255,255,0.3)", cursor: "pointer", transition: "all 0.35s cubic-bezier(0.34,1.56,0.64,1)", padding: 0 }} />
          ))}
          <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.72rem", marginLeft: "0.4rem" }}>
            {paused ? "⏸" : "▶"} {current + 1}/{ADS.length}
          </span>
        </div>
      </div>
    </div>
  );
}

function MiniCalendar({ hall }) {
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [selected, setSelected] = useState(null);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const changeMonth = (d) => { let m = month + d, y = year; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } setMonth(m); setYear(y); setSelected(null); };
  return (
    <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
      <div style={{ background: "var(--deep)", padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.3rem", color: "#fff" }}>{MONTHS[month]} {year}</span>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {["‹","›"].map((a, i) => <button key={i} onClick={() => changeMonth(i === 0 ? -1 : 1)} style={{ background: "none", border: "none", color: "var(--gold)", fontSize: "1.1rem", padding: "0.3rem" }}>{a}</button>)}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", padding: "0.5rem" }}>
        {DAYS.map(d => <div key={d} style={{ textAlign: "center", fontSize: "0.7rem", textTransform: "uppercase", color: "var(--text-muted)", padding: "0.5rem 0" }}>{d}</div>)}
        {Array(firstDay).fill(null).map((_, i) => <div key={i} />)}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(d => {
          const booked = hall.bookedDates.includes(d);
          const sel = selected === d;
          return <div key={d} onClick={() => !booked && setSelected(d)} style={{ textAlign: "center", padding: "0.5rem 0", fontSize: "0.82rem", cursor: booked ? "not-allowed" : "pointer", background: booked ? "#F5E6E6" : sel ? "var(--gold)" : "transparent", color: booked ? "#C0392B" : sel ? "var(--deep)" : "var(--text)", borderRadius: "var(--radius)", margin: 2, fontWeight: sel ? 600 : 400 }}>{d}</div>;
        })}
      </div>
      <div style={{ display: "flex", gap: "1rem", padding: "0.75rem 1rem", borderTop: "1px solid var(--border)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
        <span>🟡 Selected</span><span style={{ color: "#C0392B" }}>🔴 Booked</span><span>⚪ Available</span>
      </div>
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [calVenue, setCalVenue] = useState(0);

  return (
    <div style={{ paddingTop: 70 }}>
      {/* HERO */}
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", background: "linear-gradient(135deg,#1A1208 0%,#2D2010 40%,#3D2815 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: "repeating-linear-gradient(45deg,#C9A84C 0,#C9A84C 1px,transparent 0,transparent 50%),repeating-linear-gradient(-45deg,#C9A84C 0,#C9A84C 1px,transparent 0,transparent 50%)", backgroundSize: "30px 30px" }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "4rem 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", position: "relative", zIndex: 1, width: "100%" }}>
          <div style={{ color: "#fff" }}>
            <div className="hero-eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--gold)", fontSize: "0.8rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
              <span style={{ width: 30, height: 1, background: "var(--gold)", display: "inline-block" }} />Northern Sri Lanka's Finest<span style={{ width: 30, height: 1, background: "var(--gold)", display: "inline-block" }} />
            </div>
            <h1 className="hero-title" style={{ fontSize: "clamp(3rem,5vw,5rem)", lineHeight: 1.1, fontWeight: 300, marginBottom: "1.5rem", color: "#fff" }}>Your <em style={{ color: "var(--gold-light)" }}>Perfect</em> Wedding Begins Here</h1>
            <p className="hero-subtitle" style={{ fontSize: "1rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.7, marginBottom: "2rem", fontWeight: 300 }}>Discover breathtaking wedding halls across Jaffna, Kilinochchi, Vavuniya and beyond.</p>
            <p className="hero-subtitle" style={{ fontSize: "0.85rem", color: "var(--gold)", marginBottom: "2rem" }}>உங்கள் கனவு திருமணத்திற்கான சிறந்த இடங்கள் 💛</p>
            <div className="hero-actions" style={{ display: "flex", gap: "1rem" }}>
              <button onClick={() => document.getElementById("halls")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.85rem 2rem", borderRadius: "var(--radius)", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>Explore Venues</button>
              <button onClick={() => navigate("/halls/nallur-palace-banquet")} style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", padding: "0.85rem 2rem", borderRadius: "var(--radius)", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>See a Hall →</button>
            </div>
            <div className="hero-stats" style={{ display: "flex", gap: "2.5rem", marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid rgba(201,168,76,0.2)" }}>
              {[["8","Premium Halls"],["500+","Weddings Hosted"],["4.9★","Avg Rating"],["6","Districts"]].map(([n, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2rem", color: "var(--gold-light)" }}>{n}</div>
                  <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual" style={{ position: "relative", height: 500 }}>
            {[{w:"85%",b:0,r:0,h:340,rot:2,e:"🏛️",g:"#2D1B0E,#5C3D1E"},{w:"75%",t:0,l:0,h:280,rot:-1.5,e:"🌸",g:"#1A0E2D,#3D2060"},{w:"60%",t:120,r:20,h:200,rot:1,e:"✨",g:"#0E1A2D,#20405C"}].map((c, i) => (
              <div key={i} style={{ position: "absolute", width: c.w, bottom: c.b, right: c.r, top: c.t, left: c.l, height: c.h, borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.5)", transform: `rotate(${c.rot}deg)`, zIndex: i === 2 ? 5 : 1, background: `linear-gradient(135deg,${c.g})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem" }}>{c.e}</div>
            ))}
          </div>
        </div>
      </div>

      {/* POPULAR HALLS */}
      <section id="halls" style={{ padding: "5rem 0", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>

          {/* Section header */}
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", color: "var(--gold)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
              <span style={{ width: 24, height: 1, background: "var(--gold)", display: "inline-block" }} />Top Rated Venues<span style={{ width: 24, height: 1, background: "var(--gold)", display: "inline-block" }} />
            </div>
            <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", color: "var(--deep)", fontWeight: 300 }}>
              Popular Wedding Halls in<br /><em style={{ fontStyle: "italic", color: "var(--gold-dark)" }}>Northern Sri Lanka</em>
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginTop: "0.75rem", maxWidth: 520, margin: "0.75rem auto 0" }}>
              Hand-picked venues loved by hundreds of couples across Jaffna, Kilinochchi, Vavuniya and beyond.
            </p>
          </div>

          {/* Hall card slider */}
          <div style={{ position: "relative", overflow: "hidden" }}>

            {/* Left arrow */}
            <button onClick={() => { document.getElementById("hall-slider").scrollBy({ left: -420, behavior: "smooth" }); }}
              style={{ position: "absolute", left: 0, top: "45%", transform: "translateY(-50%)", zIndex: 10, width: 46, height: 46, borderRadius: "50%", background: "#fff", border: "1.5px solid var(--border)", boxShadow: "0 4px 20px rgba(0,0,0,0.13)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", color: "var(--text-muted)", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="var(--gold)"; e.currentTarget.style.color="var(--gold)"; e.currentTarget.style.boxShadow="0 6px 24px rgba(201,168,76,0.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.color="var(--text-muted)"; e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.13)"; }}>‹</button>

            {/* Right arrow */}
            <button onClick={() => { document.getElementById("hall-slider").scrollBy({ left: 420, behavior: "smooth" }); }}
              style={{ position: "absolute", right: 0, top: "45%", transform: "translateY(-50%)", zIndex: 10, width: 46, height: 46, borderRadius: "50%", background: "#fff", border: "1.5px solid var(--border)", boxShadow: "0 4px 20px rgba(0,0,0,0.13)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", color: "var(--text-muted)", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="var(--gold)"; e.currentTarget.style.color="var(--gold)"; e.currentTarget.style.boxShadow="0 6px 24px rgba(201,168,76,0.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.color="var(--text-muted)"; e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.13)"; }}>›</button>

            {/* Slider CSS */}
            <style>{`
              #hall-slider { scrollbar-width: none; -ms-overflow-style: none; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; }
              #hall-slider::-webkit-scrollbar { display: none; }
              .hall-slide { scroll-snap-align: start; }
              .hall-slide-card { transition: transform 0.3s cubic-bezier(0.34,1.3,0.64,1), box-shadow 0.3s ease, border-color 0.3s ease !important; }
              .hall-slide-card:hover { transform: translateY(-8px) !important; box-shadow: 0 20px 50px rgba(26,18,8,0.15) !important; border-color: var(--gold) !important; }
              .hall-slide-card:hover .hall-slide-img { transform: scale(1.05) !important; }
              .hall-slide-img { transition: transform 0.45s ease !important; }            `}</style>

            {/* Slider track */}
            <div id="hall-slider" style={{ display: "flex", gap: "1.5rem", overflowX: "auto", padding: "0.5rem 3.5rem 1.5rem", scrollBehavior: "smooth" }}>
              {halls.map(h => (
                <div key={h.id} className="hall-slide" style={{ flexShrink: 0, width: 380 }}>
                  <div className="hall-slide-card"
                    style={{ background: "#fff", borderRadius: 0, overflow: "hidden", border: "1px solid var(--border)", cursor: "pointer", height: "100%" }}
                    onClick={() => navigate(`/halls/${h.slug}`)}>

                    {/* Image */}
                    <div style={{ position: "relative", height: 230, overflow: "hidden" }}>
                      <div className="hall-slide-img"
                        style={{ width: "100%", height: "100%", background: `linear-gradient(135deg,${h.gradientFrom},${h.gradientTo})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "5rem" }}>
                        {h.emoji}
                      </div>
                      {/* Badge */}
                      <div style={{ position: "absolute", top: "1rem", left: "1rem", background: h.badge === "Available" ? "#2D6A4F" : "var(--gold)", color: h.badge === "Available" ? "#fff" : "var(--deep)", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.3rem 0.75rem", borderRadius: 2, fontWeight: 600 }}>{h.badge}</div>
                      {/* Rating pill */}
                      <div style={{ position: "absolute", top: "1rem", right: "1rem", background: "rgba(26,18,8,0.75)", color: "var(--gold-light)", fontSize: "0.78rem", padding: "0.25rem 0.65rem", borderRadius: 20, fontWeight: 500 }}>★ {h.rating}</div>
                      {/* Hover overlay */}
                      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(26,18,8,0.75))", padding: "1.5rem 1rem 0.65rem", color: "#fff", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", textAlign: "center", opacity: 0, transition: "opacity 0.25s" }}
                        className="slide-hover-hint">View Full Details →</div>
                    </div>

                    {/* Body */}
                    <div style={{ padding: "1.25rem 1.5rem 1rem" }}>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: "0.35rem" }}>📍 {h.location}</div>
                      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.4rem", color: "var(--deep)", fontWeight: 500, marginBottom: "0.4rem" }}>{h.name}</div>
                      <div style={{ fontSize: "0.83rem", color: "var(--text-muted)", lineHeight: 1.55, marginBottom: "1rem" }}>{h.desc}</div>
                      <div style={{ display: "flex", gap: "1.5rem" }}>
                        <div>
                          <div style={{ fontSize: "0.67rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)" }}>Capacity</div>
                          <div style={{ fontSize: "0.88rem", fontWeight: 500, color: "var(--text)" }}>Up to {h.capacity.toLocaleString()}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: "0.67rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)" }}>Price</div>
                          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.3rem", color: "var(--gold-dark)" }}>{h.priceStr}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: "0.67rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)" }}>Reviews</div>
                          <div style={{ fontSize: "0.88rem", fontWeight: 500, color: "var(--text)" }}>{h.reviewCount} reviews</div>
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.85rem 1.5rem", borderTop: "1px solid var(--border)", background: "var(--cream)" }}>
                      <button onClick={e => { e.stopPropagation(); navigate(`/halls/${h.slug}`); }}
                        style={{ background: "none", border: "1px solid var(--border)", color: "var(--text-muted)", padding: "0.45rem 1rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.76rem", letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor="var(--gold)"; e.currentTarget.style.color="var(--gold-dark)"; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.color="var(--text-muted)"; }}>
                        View Details
                      </button>
                      <button onClick={e => { e.stopPropagation(); navigate(`/booking/${h.slug}`); }}
                        style={{ background: "var(--deep)", color: "var(--gold-light)", border: "none", padding: "0.5rem 1.25rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.76rem", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
                        onMouseEnter={e => { e.currentTarget.style.background="var(--gold)"; e.currentTarget.style.color="var(--deep)"; }}
                        onMouseLeave={e => { e.currentTarget.style.background="var(--deep)"; e.currentTarget.style.color="var(--gold-light)"; }}>
                        Book Now →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Explore More button */}
          <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "1.25rem" }}>
              Browsing all {halls.length} wedding halls &nbsp;·&nbsp; Swipe or use arrows to explore
            </p>
            <button onClick={() => navigate("/halls")}
              style={{ background: "var(--deep)", color: "var(--gold-light)", border: "2px solid var(--deep)", padding: "1rem 3rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.25s", display: "inline-flex", alignItems: "center", gap: "0.75rem" }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.color = "var(--deep)"; e.currentTarget.style.borderColor = "var(--gold)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "var(--deep)"; e.currentTarget.style.color = "var(--gold-light)"; e.currentTarget.style.borderColor = "var(--deep)"; }}>
              Explore More Wedding Halls
              <span style={{ fontSize: "1.1rem" }}>→</span>
            </button>
          </div>

        </div>
      </section>

      {/* WEDDING CATEGORIES — slider only */}
      <section id="services" style={{ padding: "4rem 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>

          {/* Header row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", color: "var(--gold)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                <span style={{ width: 24, height: 1, background: "var(--gold)", display: "inline-block" }} />Wedding Services
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", color: "var(--deep)", fontWeight: 400, fontFamily: "'Cormorant Garamond',serif" }}>Wedding Categories</h2>
            </div>
            <a onClick={() => navigate("/categories")}
              style={{ color: "var(--gold-dark)", fontSize: "0.9rem", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "0.35rem", textDecoration: "none" }}>
              View all Categories <span style={{ fontSize: "1.1rem" }}>›</span>
            </a>
          </div>

          {/* Smooth draggable slider */}
          <div style={{ position: "relative" }}>


            {/* Left arrow */}
            <button onClick={() => { const el = document.getElementById("cat-slider"); el.scrollBy({ left: -360, behavior: "smooth" }); }}
              style={{ position: "absolute", left: 8, top: "40%", transform: "translateY(-50%)", zIndex: 10, width: 40, height: 40, borderRadius: "50%", background: "#fff", border: "1.5px solid var(--border)", boxShadow: "0 4px 16px rgba(0,0,0,0.12)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", color: "var(--text-muted)", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="var(--gold)"; e.currentTarget.style.color="var(--gold)"; e.currentTarget.style.boxShadow="0 4px 20px rgba(201,168,76,0.25)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.color="var(--text-muted)"; e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,0.12)"; }}>‹</button>

            {/* Right arrow */}
            <button onClick={() => { const el = document.getElementById("cat-slider"); el.scrollBy({ left: 360, behavior: "smooth" }); }}
              style={{ position: "absolute", right: 8, top: "40%", transform: "translateY(-50%)", zIndex: 10, width: 40, height: 40, borderRadius: "50%", background: "#fff", border: "1.5px solid var(--border)", boxShadow: "0 4px 16px rgba(0,0,0,0.12)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", color: "var(--text-muted)", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="var(--gold)"; e.currentTarget.style.color="var(--gold)"; e.currentTarget.style.boxShadow="0 4px 20px rgba(201,168,76,0.25)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.color="var(--text-muted)"; e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,0.12)"; }}>›</button>

            {/* Slider track */}
            <style>{`
              #cat-slider { scrollbar-width: none; -ms-overflow-style: none; }
              #cat-slider::-webkit-scrollbar { display: none; }
              #cat-slider { scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; }
              .cat-item { scroll-snap-align: start; }
              .cat-box { transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease, border-color 0.25s ease !important; }
              .cat-box:hover { transform: translateY(-8px) scale(1.04) !important; box-shadow: 0 12px 32px rgba(0,0,0,0.13) !important; border-color: var(--gold) !important; }
              .cat-label { transition: color 0.2s; }
              .cat-item:hover .cat-label { color: var(--gold-dark) !important; }
            `}</style>

            <div id="cat-slider" style={{ display: "flex", gap: "1rem", overflowX: "auto", padding: "1rem 3rem 1.25rem", scrollBehavior: "smooth" }}>
              {[
                { icon: "👗", label: "Bridal Wear",           bg: "#F9EEE7" },
                { icon: "💄", label: "Bridal Makeup",         bg: "#F5E6EE" },
                { icon: "👔", label: "Groom Wear",            bg: "#E8EEF5" },
                { icon: "📸", label: "Photographers",         bg: "#E7EEF9" },
                { icon: "💌", label: "Invitations & Gifts",   bg: "#F0F5E6" },
                { icon: "🍛", label: "Catering",              bg: "#F9F0E7" },
                { icon: "🌸", label: "Decorations",           bg: "#F5EEF9" },
                { icon: "🎶", label: "Music & DJ",            bg: "#E7F5F0" },
                { icon: "🚗", label: "Transport",             bg: "#EEF0F5" },
                { icon: "🏨", label: "Guest Stays",           bg: "#F0EEF9" },
                { icon: "💑", label: "Honeymoon",             bg: "#F9EEF0" },
                { icon: "🪑", label: "Furniture & Equipment", bg: "#F5F5EA" },
                { icon: "🎂", label: "Cakes & Sweets",        bg: "#F9F0F5" },
                { icon: "🗓️", label: "Coordination",         bg: "#EAF5F5" },
              ].map((cat, i) => (
                <div key={cat.label} className="cat-item"
                  onClick={() => navigate("/categories")}
                  style={{ flexShrink: 0, textAlign: "center", cursor: "pointer", width: 105 }}>
                  <div className="cat-box"
                    style={{ width: 100, height: 100, borderRadius: 18, background: cat.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", marginBottom: "0.6rem", border: "1.5px solid transparent" }}>
                    {cat.icon}
                  </div>
                  <div className="cat-label" style={{ fontSize: "0.77rem", color: "var(--text)", fontWeight: 500, lineHeight: 1.3 }}>{cat.label}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ADVERTISEMENT SLIDER */}
      <AdSlider />

      {/* AVAILABILITY */}
      <section id="calendar-sect" style={{ padding: "5rem 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", color: "var(--gold)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
              <span style={{ width: 24, height: 1, background: "var(--gold)", display: "inline-block" }} />Live Availability<span style={{ width: 24, height: 1, background: "var(--gold)", display: "inline-block" }} />
            </div>
            <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", color: "var(--deep)", fontWeight: 300 }}>Check Venue Availability</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", alignItems: "start" }}>
            <div>
              <div style={{ marginBottom: "1rem" }}>
                <div style={{ fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "0.4rem" }}>Select Venue</div>
                <select onChange={e => setCalVenue(parseInt(e.target.value))} style={{ width: "100%", padding: "0.7rem 1rem", border: "1px solid var(--border)", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", background: "#fff" }}>
                  {halls.map((h, i) => <option key={h.id} value={i}>{h.name} — {h.location}</option>)}
                </select>
              </div>
              <MiniCalendar hall={halls[calVenue]} />
            </div>
            <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.5rem" }}>
              <h3 style={{ fontSize: "1.3rem", color: "var(--deep)", marginBottom: "1rem" }}>Selected Venue Info</h3>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.6rem", color: "var(--gold-dark)", marginBottom: "0.5rem" }}>{halls[calVenue].name}</div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>📍 {halls[calVenue].location} · Up to {halls[calVenue].capacity.toLocaleString()} guests</div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "1.25rem" }}>From {halls[calVenue].priceStr}</div>
              <button onClick={() => navigate(`/halls/${halls[calVenue].slug}`)} style={{ width: "100%", background: "var(--deep)", color: "var(--gold-light)", border: "none", padding: "0.85rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>View Full Details & Book →</button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" style={{ padding: "5rem 0", background: "var(--cream-dark)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", color: "var(--gold)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
              <span style={{ width: 24, height: 1, background: "var(--gold)", display: "inline-block" }} />Reviews & Ratings<span style={{ width: 24, height: 1, background: "var(--gold)", display: "inline-block" }} />
            </div>
            <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", color: "var(--deep)", fontWeight: 300 }}>Happy Couples</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "1.5rem" }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "var(--radius-lg)", padding: "2rem", border: "1px solid var(--border)", position: "relative" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "5rem", color: "var(--gold)", opacity: 0.15, position: "absolute", top: "0.5rem", left: "1rem", lineHeight: 1 }}>"</div>
                <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "1.25rem", fontStyle: "italic" }}>{t.text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg,var(--gold),var(--brown))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 600, color: "var(--cream)", flexShrink: 0 }}>{t.initials}</div>
                  <div><div style={{ fontWeight: 500, fontSize: "0.9rem" }}>{t.author}</div><div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{t.hall}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "var(--deep)", color: "rgba(255,255,255,0.6)", padding: "3rem 0 2rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "2rem" }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem", color: "var(--gold-light)", marginBottom: "0.75rem" }}>Kaly<span style={{ color: "var(--gold)" }}>ana</span></div>
            <p style={{ fontSize: "0.82rem", lineHeight: 1.7, maxWidth: 260 }}>Northern Sri Lanka's premier wedding venue booking platform.</p>
            <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", marginTop: "0.75rem" }}>வட இலங்கையின் சிறந்த திருமண மண்டப தேர்வு தளம்</p>
          </div>
          {[["Venues",["Jaffna Halls","Kilinochchi Halls","Vavuniya Halls","Mannar Halls"]],
            ["Services",["Photography","Decorations","Catering","Music & DJ","Invitations & Gifts"]],
            ["Support",["How It Works","FAQ","Contact Us","Privacy Policy"]]
          ].map(([title, items]) => (
            <div key={title}>
              <h4 style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--gold)", marginBottom: "1rem" }}>{title}</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {items.map(item => <li key={item}><a style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", cursor: "pointer" }}>{item}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ maxWidth: 1280, margin: "2rem auto 0", padding: "1.25rem 2rem 0", borderTop: "1px solid rgba(201,168,76,0.15)", display: "flex", justifyContent: "space-between", fontSize: "0.78rem", flexWrap: "wrap", gap: "0.5rem" }}>
          <span>© 2025 Kalyana. All rights reserved.</span>
          <span>📞 +94 21 222 3456 &nbsp;|&nbsp; ✉ hello@kalyana.lk &nbsp;|&nbsp; 📍 Jaffna, Northern Province, Sri Lanka</span>
        </div>
      </footer>
    </div>
  );
}
