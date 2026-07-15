import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const { user, logout, isLoggedIn, isAdmin } = useAuth();
  const [megaOpen, setMegaOpen]   = useState(false);
  const [authOpen, setAuthOpen]   = useState(false);
  const [userMenu, setUserMenu]   = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const megaRef = useRef();
  const userRef = useRef();
  const navigate  = useNavigate();
  const location  = useLocation();
  const isDetail  = location.pathname.startsWith("/halls/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) setMegaOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserMenu(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const scrollTo = (id) => {
    setMegaOpen(false);
    if (location.pathname !== "/") { navigate("/"); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 300); }
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navBtn = { background: "none", border: "none", color: "var(--text-muted)", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", padding: "0.25rem 0", fontFamily: "'Jost',sans-serif" };

  return (
    <>
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 1000, background: scrolled ? "rgba(250,247,242,0.97)" : "rgba(250,247,242,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)", transition: "all 0.3s" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", height: 70, display: "flex", alignItems: "center", justifyContent: "space-between" }}>

          {/* Logo */}
          <div onClick={() => navigate("/")} style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", fontWeight: 500, color: "var(--deep)", letterSpacing: "0.05em", cursor: "pointer" }}>
            Kaly<span style={{ color: "var(--gold)" }}>ana</span>
          </div>

          {/* Nav links or breadcrumb */}
          {isDetail ? (
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
              <span onClick={() => navigate("/")} style={{ cursor: "pointer" }}>Home</span>
              <span style={{ color: "var(--gold)", opacity: 0.5 }}>›</span>
              <span onClick={() => navigate("/")} style={{ cursor: "pointer" }}>Venues</span>
              <span style={{ color: "var(--gold)", opacity: 0.5 }}>›</span>
              <span style={{ color: "var(--gold-dark)", fontWeight: 500 }}>Hall Details</span>
            </div>
          ) : (
            <div ref={megaRef} style={{ position: "relative", display: "flex", gap: "2rem", alignItems: "center" }}>
              <button onClick={() => navigate("/halls")} style={navBtn}>Venues</button>

              {/* Services mega trigger */}
              <button onClick={() => setMegaOpen(o => !o)} style={{ ...navBtn, display: "flex", alignItems: "center", gap: "0.35rem", color: megaOpen ? "var(--gold)" : "var(--text-muted)" }}>
                Services
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ transition: "transform 0.25s", transform: megaOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>

              <button onClick={() => scrollTo("calendar-sect")} style={navBtn}>Availability</button>
              <button onClick={() => scrollTo("testimonials")} style={navBtn}>Reviews</button>

              {/* Mega Menu */}
              {megaOpen && (
                <div style={{ position: "fixed", top: 70, left: 0, right: 0, background: "#fff", borderTop: "2px solid var(--gold)", borderBottom: "1px solid var(--border)", boxShadow: "0 24px 60px rgba(26,18,8,0.15)", zIndex: 999, animation: "megaSlide 0.2s ease", maxHeight: "82vh", overflowY: "auto" }}>
                  <style>{`@keyframes megaSlide{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}} .mega-item:hover{color:var(--gold-dark)!important;padding-left:0.4rem!important}`}</style>
                  <div style={{ maxWidth: 1380, margin: "0 auto", padding: "1.75rem 2rem 1.5rem" }}>

                    {/* Section label */}
                    <div style={{ fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold)", fontWeight: 600, marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <span style={{ width: 20, height: 1, background: "var(--gold)", display: "inline-block" }} />
                      All Wedding Services
                      <span style={{ width: 20, height: 1, background: "var(--gold)", display: "inline-block" }} />
                    </div>

                    {/* ROW 1 — 5 columns */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 0, marginBottom: "0", paddingBottom: "1.5rem", borderBottom: "1px solid var(--border)" }}>
                      {[
                        { title: "📸 Photography",          items: ["Wedding Photographers","Cinematic Videography","Pre-Wedding Shoot","Drone Photography"] },
                        { title: "🌸 Planning & Decor",      items: ["Floral Decorations","Mandap & Stage Setup","Maapillai Arch","Oonjal Decorations","Wedding Planners"] },
                        { title: "🍛 Food & Catering",       items: ["Saiva Saapadu (Veg)","Full Non-Veg Banquet","Royal Feast Package","Cake & Desserts","Bartenders & Beverages"] },
                        { title: "🎶 Music & Entertainment", items: ["Live Nadaswaram","Thavil Percussion","DJ Services","Band + DJ Combo","Bharatanatyam Performance"] },
                        { title: "🎁 Invitations & Gifts",   items: ["Wedding Invitations","Digital E-Invites","Invitation Boxes","Return Gifts","Favour Bags","Trousseau Packing"] },
                      ].map((col, i) => (
                        <div key={i} style={{ padding: "0 1.1rem", borderRight: i < 4 ? "1px solid var(--border)" : "none" }}>
                          <div style={{ fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold-dark)", fontWeight: 700, marginBottom: "0.75rem", paddingBottom: "0.4rem", borderBottom: "1px solid var(--border)" }}>{col.title}</div>
                          {col.items.map(item => (
                            <a key={item} className="mega-item" onClick={() => { setMegaOpen(false); scrollTo("services"); }}
                              style={{ display: "block", fontSize: "0.82rem", color: "var(--text-muted)", padding: "0.32rem 0", cursor: "pointer", transition: "all 0.15s" }}>
                              {item}
                            </a>
                          ))}
                          <a onClick={() => { setMegaOpen(false); scrollTo("services"); }} style={{ display: "block", fontSize: "0.75rem", color: "var(--gold-dark)", fontWeight: 600, marginTop: "0.5rem", cursor: "pointer" }}>View All →</a>
                        </div>
                      ))}
                    </div>

                    {/* ROW 2 — 6 new categories + featured */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr) 200px", gap: 0, paddingTop: "1.5rem" }}>
                      {[
                        { title: "🏨 Guest Accommodation",       items: ["Nearby Hotels","Guest Houses","Budget Stays","Family Accommodation"] },
                        { title: "💑 Honeymoon Planning",         items: ["Travel Agencies","Honeymoon Packages","Hotel Deals","International Tours","Beach Getaways"] },
                        { title: "🪑 Furniture & Equipment",      items: ["Chairs & Tables","Tents & Canopies","Lighting & Stage Setup","Sound Systems","Generator Hire"] },
                        { title: "🎂 Wedding Cakes & Sweets",     items: ["Custom Wedding Cakes","Traditional Sri Lankan Sweets","Dessert Tables","Fruit Cakes","Cupcake Towers"] },
                        { title: "👗 Bridal & Groom Wear",        items: ["Bridal Sarees / Dresses","Groom Suits","Tailors & Designers","Jewellery Rentals","Blouse Stitching"] },
                        { title: "🗓️ Wedding Coordination",       items: ["Wedding Planners","Event Management Teams","Day-of Coordination","Rehearsal Planning","Guest Management"] },
                      ].map((col, i) => (
                        <div key={i} style={{ padding: "0 1.1rem", borderRight: i < 5 ? "1px solid var(--border)" : "none" }}>
                          <div style={{ fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold-dark)", fontWeight: 700, marginBottom: "0.75rem", paddingBottom: "0.4rem", borderBottom: "1px solid var(--border)" }}>{col.title}</div>
                          {col.items.map(item => (
                            <a key={item} className="mega-item" onClick={() => { setMegaOpen(false); scrollTo("services"); }}
                              style={{ display: "block", fontSize: "0.82rem", color: "var(--text-muted)", padding: "0.32rem 0", cursor: "pointer", transition: "all 0.15s" }}>
                              {item}
                            </a>
                          ))}
                          <a onClick={() => { setMegaOpen(false); scrollTo("services"); }} style={{ display: "block", fontSize: "0.75rem", color: "var(--gold-dark)", fontWeight: 600, marginTop: "0.5rem", cursor: "pointer" }}>View All →</a>
                        </div>
                      ))}

                      {/* Featured panel */}
                      <div style={{ paddingLeft: "1.1rem" }}>
                        <div style={{ background: "var(--cream)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1rem", marginBottom: "0.6rem" }}>
                          <div style={{ fontSize: "1.3rem", marginBottom: "0.4rem" }}>✨</div>
                          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1rem", color: "var(--deep)", marginBottom: "0.3rem" }}>All-Inclusive Package</div>
                          <div style={{ fontSize: "0.73rem", color: "var(--text-muted)", lineHeight: 1.5, marginBottom: "0.75rem" }}>Bundle hall + services and save up to 20%.</div>
                          <button onClick={() => { setMegaOpen(false); scrollTo("services"); }} style={{ width: "100%", background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.4rem 0.75rem", borderRadius: "var(--radius)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer" }}>Get a Quote →</button>
                        </div>
                        <div style={{ background: "rgba(45,106,79,0.06)", border: "1px solid rgba(45,106,79,0.2)", borderRadius: "var(--radius-lg)", padding: "1rem" }}>
                          <div style={{ fontSize: "1.3rem", marginBottom: "0.4rem" }}>🔥</div>
                          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1rem", color: "var(--deep)", marginBottom: "0.3rem" }}>Popular This Season</div>
                          <div style={{ fontSize: "0.73rem", color: "var(--text-muted)", lineHeight: 1.5, marginBottom: "0.75rem" }}>Weekend dates filling fast!</div>
                          <button onClick={() => { setMegaOpen(false); navigate("/halls/nallur-palace-banquet"); }} style={{ width: "100%", background: "#2D6A4F", color: "#fff", border: "none", padding: "0.4rem 0.75rem", borderRadius: "var(--radius)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer" }}>View Venue →</button>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              )}
            </div>
          )}

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            {/* Language toggle */}
            <div style={{ display: "flex", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" }}>
              {["EN","த"].map((l, i) => (
                <button key={l} style={{ background: i === 0 ? "var(--gold)" : "none", color: i === 0 ? "var(--deep)" : "var(--text-muted)", border: "none", padding: "0.3rem 0.6rem", fontSize: "0.75rem", cursor: "pointer" }}>{l}</button>
              ))}
            </div>

            {/* Auth buttons */}
            {isLoggedIn ? (
              <div ref={userRef} style={{ position: "relative" }}>
                <button onClick={() => setUserMenu(o => !o)}
                  style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "var(--cream-dark)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "0.4rem 0.85rem", cursor: "pointer", fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", color: "var(--text)" }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", background: "linear-gradient(135deg,var(--gold),var(--brown))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: 700, color: "#fff" }}>
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </div>
                  {user?.firstName}
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ transition: "transform 0.2s", transform: userMenu ? "rotate(180deg)" : "none" }}>
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </button>

                {/* User dropdown */}
                {userMenu && (
                  <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow)", minWidth: 200, zIndex: 1100, animation: "megaSlide 0.2s ease", overflow: "hidden" }}>
                    <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid var(--border)", background: "var(--cream)" }}>
                      <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>{user?.firstName} {user?.lastName}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{user?.email}</div>
                    </div>
                    {[
                      { label: "📅 My Bookings", action: () => { navigate("/dashboard"); setUserMenu(false); } },
                      { label: "👤 My Profile",  action: () => { navigate("/dashboard?tab=profile"); setUserMenu(false); } },
                      ...(isAdmin ? [{ label: "🛠️ Admin Panel", action: () => { navigate("/admin"); setUserMenu(false); } }] : []),
                    ].map(item => (
                      <button key={item.label} onClick={item.action}
                        style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", padding: "0.75rem 1.25rem", fontFamily: "'Jost',sans-serif", fontSize: "0.85rem", color: "var(--text)", cursor: "pointer", borderBottom: "1px solid var(--border)", transition: "background 0.15s" }}
                        onMouseEnter={e => e.target.style.background = "var(--cream)"}
                        onMouseLeave={e => e.target.style.background = "none"}>
                        {item.label}
                      </button>
                    ))}
                    <button onClick={() => { logout(); setUserMenu(false); navigate("/"); }}
                      style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", padding: "0.75rem 1.25rem", fontFamily: "'Jost',sans-serif", fontSize: "0.85rem", color: "#991B1B", cursor: "pointer", transition: "background 0.15s" }}
                      onMouseEnter={e => e.target.style.background = "#FEE2E2"}
                      onMouseLeave={e => e.target.style.background = "none"}>
                      🚪 Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={() => setAuthOpen(true)} style={{ background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.5rem 1.25rem", borderRadius: "var(--radius)", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, cursor: "pointer", fontFamily: "'Jost',sans-serif" }}>
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}
    </>
  );
}
