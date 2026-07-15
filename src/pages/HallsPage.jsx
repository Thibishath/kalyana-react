import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { halls } from "../data/halls";

function HallCard({ hall, onClick }) {
  const navigate  = useNavigate();
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: "#fff", borderRadius: "var(--radius-lg)", overflow: "hidden", border: `1px solid ${hovered ? "var(--gold)" : "var(--border)"}`, transition: "all 0.3s", cursor: "pointer", transform: hovered ? "translateY(-6px)" : "none", boxShadow: hovered ? "var(--shadow)" : "none" }}>
      <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
        <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg,${hall.gradientFrom},${hall.gradientTo})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem", transition: "transform 0.4s", transform: hovered ? "scale(1.04)" : "scale(1)" }}>{hall.emoji}</div>
        <div style={{ position: "absolute", top: "1rem", left: "1rem", background: hall.badge === "Available" ? "#2D6A4F" : "var(--gold)", color: hall.badge === "Available" ? "#fff" : "var(--deep)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.3rem 0.75rem", borderRadius: 2, fontWeight: 500 }}>{hall.badge}</div>
        {hovered && <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent,rgba(26,18,8,0.8))", padding: "1.5rem 1rem 0.6rem", color: "#fff", fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", textAlign: "center" }}>View Full Details →</div>}
      </div>
      <div style={{ padding: "1.25rem 1.5rem" }}>
        <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: "0.4rem" }}>📍 {hall.location}, Northern Province</div>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.4rem", color: "var(--deep)", marginBottom: "0.4rem", fontWeight: 500 }}>{hall.name}</div>
        <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.55, marginBottom: "1rem" }}>{hall.desc}</div>
        <div style={{ display: "flex", gap: "1.25rem", marginBottom: "1rem", flexWrap: "wrap" }}>
          <div><div style={{ fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)" }}>Capacity</div><div style={{ fontSize: "0.88rem", fontWeight: 500 }}>Up to {hall.capacity.toLocaleString()}</div></div>
          <div><div style={{ fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)" }}>Price</div><div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.3rem", color: "var(--gold-dark)" }}>{hall.priceStr}</div></div>
          <div><div style={{ fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)" }}>Rating</div><div style={{ fontSize: "0.88rem" }}>⭐ {hall.rating} ({hall.reviewCount})</div></div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.85rem 1.5rem", borderTop: "1px solid var(--border)", background: "var(--cream)" }}>
        <button onClick={onClick} style={{ background: "none", border: "1px solid var(--border)", color: "var(--text-muted)", padding: "0.45rem 1rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer" }}>View Details</button>
        <button onClick={e => { e.stopPropagation(); navigate(`/booking/${hall.slug}`); }} style={{ background: "var(--deep)", color: "var(--gold-light)", border: "none", padding: "0.5rem 1.25rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>Book Now →</button>
      </div>
    </div>
  );
}

const SORT_OPTIONS = [
  { value: "", label: "Default" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "capacity", label: "Largest First" },
];

export default function HallsPage() {
  const navigate = useNavigate();
  const [district, setDistrict]   = useState("");
  const [capacity, setCapacity]   = useState("");
  const [maxPrice, setMaxPrice]   = useState("");
  const [sort, setSort]           = useState("");
  const [search, setSearch]       = useState("");
  const [view, setView]           = useState("grid"); // grid | list

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const filtered = useMemo(() => {
    let list = halls.filter(h =>
      (!district || h.district === district) &&
      (!capacity || h.capacity >= parseInt(capacity)) &&
      (!maxPrice || h.price <= parseInt(maxPrice)) &&
      (!search || h.name.toLowerCase().includes(search.toLowerCase()) || h.location.toLowerCase().includes(search.toLowerCase()))
    );
    if (sort === "price_asc")  list = [...list].sort((a,b) => a.price - b.price);
    if (sort === "price_desc") list = [...list].sort((a,b) => b.price - a.price);
    if (sort === "rating")     list = [...list].sort((a,b) => b.rating - a.rating);
    if (sort === "capacity")   list = [...list].sort((a,b) => b.capacity - a.capacity);
    return list;
  }, [district, capacity, maxPrice, sort, search]);

  return (
    <div style={{ paddingTop: 70, minHeight: "100vh", background: "var(--cream)" }}>

      {/* PAGE HEADER */}
      <div style={{ background: "var(--deep2)", padding: "3.5rem 0 2.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.75rem" }}>All Venues</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,4vw,3.5rem)", color: "#fff", fontWeight: 300, lineHeight: 1.15 }}>
              Wedding Halls in<br /><em style={{ color: "var(--gold-light)" }}>Northern Sri Lanka</em>
            </h1>
            <button onClick={() => navigate("/")} style={{ background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)", padding: "0.55rem 1.25rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", cursor: "pointer" }}>← Back to Home</button>
          </div>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", marginTop: "0.75rem" }}>
            Browse all {halls.length} premium venues across Jaffna, Kilinochchi, Vavuniya, Mannar and Mullaitivu.
          </p>
          {/* Stats row */}
          <div style={{ display: "flex", gap: "2.5rem", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(201,168,76,0.2)", flexWrap: "wrap" }}>
            {[
              [halls.length+"", "Total Halls"],
              [halls.filter(h=>h.district==="Jaffna").length+"", "In Jaffna"],
              ["500+", "Weddings Hosted"],
              ["4.8★", "Avg Rating"],
            ].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "var(--gold-light)" }}>{n}</div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.45)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div style={{ background: "#fff", borderBottom: "1px solid var(--border)", padding: "0", position: "sticky", top: 70, zIndex: 900, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
        <style>{`
          .filter-select { appearance: none; -webkit-appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%237A6040' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 0.85rem center; padding-right: 2.2rem !important; }
          .filter-select:focus { border-color: var(--gold) !important; background-color: #fff !important; box-shadow: 0 0 0 3px rgba(201,168,76,0.12) !important; }
          .filter-input:focus { border-color: var(--gold) !important; box-shadow: 0 0 0 3px rgba(201,168,76,0.12) !important; }
          .filter-select:hover, .filter-input:hover { border-color: #C9A84C88 !important; }
          .sort-btn:hover { background: var(--cream-dark) !important; color: var(--gold-dark) !important; }
          .sort-btn.active { background: var(--deep) !important; color: var(--gold-light) !important; border-color: var(--deep) !important; }
          .view-btn { transition: all 0.2s; }
          .view-btn:hover { background: var(--cream-dark) !important; }
          .view-btn.active { background: var(--deep) !important; color: var(--gold-light) !important; }
        `}</style>

        {/* Top row — search + view toggle */}
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "1rem 2rem 0" }}>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>

            {/* Search input */}
            <div style={{ position: "relative", flex: 1 }}>
              <span style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", fontSize: "1rem", pointerEvents: "none", opacity: 0.5 }}>🔍</span>
              <input className="filter-input" placeholder="Search by hall name or location..." value={search} onChange={e => setSearch(e.target.value)}
                style={{ width: "100%", paddingLeft: "2.5rem", paddingRight: "1rem", paddingTop: "0.8rem", paddingBottom: "0.8rem", border: "1.5px solid var(--border)", borderRadius: "var(--radius-lg)", fontFamily: "'Jost',sans-serif", fontSize: "0.9rem", color: "var(--text)", background: "var(--cream)", outline: "none", transition: "all 0.2s" }} />
              {search && (
                <button onClick={() => setSearch("")} style={{ position: "absolute", right: "0.85rem", top: "50%", transform: "translateY(-50%)", background: "var(--text-muted)", color: "#fff", border: "none", borderRadius: "50%", width: 18, height: 18, fontSize: "0.65rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
              )}
            </div>

            {/* Results count */}
            <div style={{ flexShrink: 0, fontSize: "0.85rem", color: "var(--text-muted)", whiteSpace: "nowrap", background: "var(--cream-dark)", padding: "0.5rem 1rem", borderRadius: "var(--radius)", border: "1px solid var(--border)" }}>
              <span style={{ fontWeight: 600, color: filtered.length > 0 ? "var(--gold-dark)" : "#C0392B" }}>{filtered.length}</span> hall{filtered.length !== 1 ? "s" : ""} found
            </div>

            {/* View toggle */}
            <div style={{ display: "flex", border: "1.5px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden", flexShrink: 0 }}>
              {[["grid","▦ Grid"],["list","≡ List"]].map(([v, label]) => (
                <button key={v} onClick={() => setView(v)} className={`view-btn ${view === v ? "active" : ""}`}
                  style={{ background: view === v ? "var(--deep)" : "#fff", color: view === v ? "var(--gold-light)" : "var(--text-muted)", border: "none", padding: "0.55rem 1rem", cursor: "pointer", fontFamily: "'Jost',sans-serif", fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.05em", borderRight: v === "grid" ? "1px solid var(--border)" : "none" }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row — filter chips */}
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0.85rem 2rem 1rem", display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>

          {/* Filter label */}
          <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", fontWeight: 600, flexShrink: 0 }}>Filter by:</span>

          {/* District */}
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", fontSize: "0.85rem", pointerEvents: "none" }}>📍</span>
            <select className="filter-select" value={district} onChange={e => setDistrict(e.target.value)}
              style={{ paddingLeft: "2.1rem", paddingTop: "0.55rem", paddingBottom: "0.55rem", border: `1.5px solid ${district ? "var(--gold)" : "var(--border)"}`, borderRadius: 20, fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", color: district ? "var(--gold-dark)" : "var(--text-muted)", background: district ? "rgba(201,168,76,0.06)" : "#fff", outline: "none", cursor: "pointer", fontWeight: district ? 600 : 400, transition: "all 0.2s" }}>
              <option value="">All Districts</option>
              {["Jaffna","Kilinochchi","Vavuniya","Mullaitivu","Mannar"].map(d => <option key={d}>{d}</option>)}
            </select>
          </div>

          {/* Capacity */}
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", fontSize: "0.85rem", pointerEvents: "none" }}>👥</span>
            <select className="filter-select" value={capacity} onChange={e => setCapacity(e.target.value)}
              style={{ paddingLeft: "2.1rem", paddingTop: "0.55rem", paddingBottom: "0.55rem", border: `1.5px solid ${capacity ? "var(--gold)" : "var(--border)"}`, borderRadius: 20, fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", color: capacity ? "var(--gold-dark)" : "var(--text-muted)", background: capacity ? "rgba(201,168,76,0.06)" : "#fff", outline: "none", cursor: "pointer", fontWeight: capacity ? 600 : 400, transition: "all 0.2s" }}>
              <option value="">Any Capacity</option>
              {[["200","200+ guests"],["500","500+ guests"],["800","800+ guests"],["1000","1,000+ guests"]].map(([v,l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>

          {/* Price range */}
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", fontSize: "0.85rem", pointerEvents: "none" }}>💰</span>
            <select className="filter-select" value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
              style={{ paddingLeft: "2.1rem", paddingTop: "0.55rem", paddingBottom: "0.55rem", border: `1.5px solid ${maxPrice ? "var(--gold)" : "var(--border)"}`, borderRadius: 20, fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", color: maxPrice ? "var(--gold-dark)" : "var(--text-muted)", background: maxPrice ? "rgba(201,168,76,0.06)" : "#fff", outline: "none", cursor: "pointer", fontWeight: maxPrice ? 600 : 400, transition: "all 0.2s" }}>
              <option value="">Any Price</option>
              {[["150000","Up to LKR 150K"],["250000","Up to LKR 250K"],["400000","Up to LKR 400K"],["600000","Up to LKR 600K"]].map(([v,l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>

          {/* Sort by — button group */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginLeft: "0.5rem" }}>
            <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--text-muted)", fontWeight: 600, flexShrink: 0 }}>Sort:</span>
            {[["","Default"],["rating","Top Rated"],["price_asc","Cheapest"],["price_desc","Priciest"],["capacity","Largest"]].map(([val, label]) => (
              <button key={val} onClick={() => setSort(val)} className={`sort-btn ${sort === val ? "active" : ""}`}
                style={{ background: sort === val ? "var(--deep)" : "#fff", color: sort === val ? "var(--gold-light)" : "var(--text-muted)", border: `1px solid ${sort === val ? "var(--deep)" : "var(--border)"}`, borderRadius: 20, padding: "0.4rem 0.85rem", fontFamily: "'Jost',sans-serif", fontSize: "0.78rem", cursor: "pointer", fontWeight: sort === val ? 600 : 400, transition: "all 0.2s", whiteSpace: "nowrap" }}>
                {label}
              </button>
            ))}
          </div>

          {/* Clear all — only show when filters active */}
          {(district || capacity || maxPrice || search || sort) && (
            <button onClick={() => { setDistrict(""); setCapacity(""); setMaxPrice(""); setSearch(""); setSort(""); }}
              style={{ marginLeft: "auto", background: "none", border: "1px solid #FECACA", color: "#991B1B", padding: "0.4rem 0.9rem", borderRadius: 20, fontFamily: "'Jost',sans-serif", fontSize: "0.78rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.35rem", transition: "all 0.2s", flexShrink: 0 }}
              onMouseEnter={e => { e.currentTarget.style.background="#FEE2E2"; }}
              onMouseLeave={e => { e.currentTarget.style.background="none"; }}>
              ✕ Clear all
            </button>
          )}
        </div>

        {/* Active filter pills */}
        {(district || capacity || maxPrice || search) && (
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem 0.85rem", display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", flexShrink: 0 }}>Active:</span>
            {[
              district && ["📍 " + district, () => setDistrict("")],
              capacity && ["👥 " + capacity + "+ guests", () => setCapacity("")],
              maxPrice && ["💰 Up to LKR " + (parseInt(maxPrice)/1000) + "K", () => setMaxPrice("")],
              search && ['🔍 "' + search + '"', () => setSearch("")],
            ].filter(Boolean).map(([label, clear]) => (
              <span key={label} style={{ background: "var(--deep)", color: "var(--gold-light)", fontSize: "0.75rem", padding: "0.25rem 0.5rem 0.25rem 0.75rem", borderRadius: 20, display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                {label}
                <span onClick={clear} style={{ cursor: "pointer", opacity: 0.65, fontSize: "0.7rem", background: "rgba(255,255,255,0.15)", borderRadius: "50%", width: 14, height: 14, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>✕</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* HALLS LISTING */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "3rem 2rem 5rem" }}>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "5rem 2rem", background: "#fff", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🏛️</div>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "var(--deep)", marginBottom: "0.5rem" }}>No halls found</h3>
            <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>Try adjusting your filters or search term.</p>
            <button onClick={() => { setDistrict(""); setCapacity(""); setMaxPrice(""); setSearch(""); setSort(""); }}
              style={{ background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.75rem 2rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontWeight: 500, cursor: "pointer" }}>
              Clear Filters
            </button>
          </div>
        ) : view === "grid" ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(360px,1fr))", gap: "2rem" }}>
            {filtered.map((h, i) => (
              <div key={h.id} style={{ animation: `pageFadeUp 0.5s ${i * 0.06}s ease both` }}>
                <HallCard hall={h} onClick={() => navigate(`/halls/${h.slug}`)} />
              </div>
            ))}
          </div>
        ) : (
          /* LIST VIEW */
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {filtered.map((h, i) => (
              <div key={h.id} onClick={() => navigate(`/halls/${h.slug}`)}
                style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", display: "grid", gridTemplateColumns: "120px 1fr auto", gap: "1.5rem", alignItems: "center", padding: "1.25rem", cursor: "pointer", transition: "all 0.25s", animation: `pageFadeUp 0.4s ${i * 0.04}s ease both` }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.boxShadow = "var(--shadow)"; e.currentTarget.style.transform = "translateX(4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>
                <div style={{ width: 120, height: 90, borderRadius: "var(--radius-lg)", background: `linear-gradient(135deg,${h.gradientFrom},${h.gradientTo})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", flexShrink: 0 }}>{h.emoji}</div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.3rem" }}>
                    <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.3rem", color: "var(--deep)", fontWeight: 500 }}>{h.name}</span>
                    <span style={{ background: h.badge === "Available" ? "#2D6A4F" : "var(--gold)", color: h.badge === "Available" ? "#fff" : "var(--deep)", fontSize: "0.65rem", padding: "0.15rem 0.55rem", borderRadius: 2, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>{h.badge}</span>
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>📍 {h.location} &nbsp;·&nbsp; 👥 Up to {h.capacity.toLocaleString()} guests &nbsp;·&nbsp; ⭐ {h.rating}</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{h.desc}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.4rem", color: "var(--gold-dark)", marginBottom: "0.75rem" }}>{h.priceStr}</div>
                  <button onClick={e => { e.stopPropagation(); navigate(`/booking/${h.slug}`); }}
                    style={{ background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.55rem 1.25rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Book Now →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
