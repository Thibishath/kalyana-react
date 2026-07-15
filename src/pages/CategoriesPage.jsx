import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const ALL_CATEGORIES = [
  {
    title: "Venues",
    subtitle: "Banquet Halls, Marriage Gardens, Lawns...",
    bg: "#EAE8F5", emoji: "🏛️", rot: -5,
    items: ["Banquet Halls", "Marriage Garden / Lawns", "5-Star Hotels", "Beach Venues", "Heritage Buildings"],
  },
  {
    title: "Photographers",
    subtitle: "Photographers, Videographers",
    bg: "#F5EAE8", emoji: "📸", rot: 5,
    items: ["Wedding Photographers", "Cinematic Videography", "Drone Photography", "Pre-Wedding Shoot", "Photo Albums"],
  },
  {
    title: "Bridal Makeup",
    subtitle: "Bridal Makeup Artists, Family Makeup",
    bg: "#F5EAF0", emoji: "💄", rot: -3,
    items: ["Bridal Makeup Artists", "Family Makeup", "Hair Styling", "Full Bridal Package", "Airbrush Makeup"],
  },
  {
    title: "Planning & Decor",
    subtitle: "Wedding Planners, Decorators",
    bg: "#EAF5EA", emoji: "🌸", rot: 4,
    items: ["Wedding Planners", "Floral Decorations", "Mandap Setup", "Oonjal Decorations", "Stage Design"],
  },
  {
    title: "Catering",
    subtitle: "Saiva Saapadu, Full Banquet, Royal Feast",
    bg: "#F5F0EA", emoji: "🍛", rot: -4,
    items: ["Saiva Saapadu (Veg)", "Full Non-Veg Banquet", "Royal Feast Package", "Live Food Counters", "Bartenders"],
  },
  {
    title: "Mehndi & Beauty",
    subtitle: "Mehndi Artists, Bridal & Party Designs",
    bg: "#F5EAEA", emoji: "💅", rot: 6,
    items: ["Bridal Mehndi", "Party Mehndi", "Arabic Designs", "Traditional Tamil Designs", "Nail Art"],
  },
  {
    title: "Music & Entertainment",
    subtitle: "Live Nadaswaram, Thavil, DJ Services",
    bg: "#E7F5F0", emoji: "🎶", rot: -3,
    items: ["Live Nadaswaram", "Thavil Percussion", "DJ Services", "Band + DJ Combo", "Bharatanatyam"],
  },
  {
    title: "Invitations & Gifts",
    subtitle: "Print, Digital, Return Gifts, Trousseau",
    bg: "#F0F5E6", emoji: "🎁", rot: 4,
    items: ["Wedding Invitations", "Digital E-Invites", "Invitation Boxes", "Return Gifts", "Favour Bags", "Trousseau Packing"],
  },
  {
    title: "Transport",
    subtitle: "Bridal Cars, Guest Shuttles, Convoys",
    bg: "#EEF0F5", emoji: "🚗", rot: -5,
    items: ["Bridal Car Decoration", "Guest Shuttle Service", "Full Wedding Convoy", "Vintage Cars", "Palanquin"],
  },
  {
    title: "Guest Accommodation",
    subtitle: "Nearby Hotels, Guest Houses, Family Stays",
    bg: "#F0EEF9", emoji: "🏨", rot: 3,
    items: ["Nearby Hotels", "Guest Houses", "Budget Stays", "Family Accommodation", "Resort Bookings"],
  },
  {
    title: "Honeymoon Planning",
    subtitle: "Travel Agencies, Packages, Hotel Deals",
    bg: "#F9EEF0", emoji: "💑", rot: -4,
    items: ["Travel Agencies", "Honeymoon Packages", "Hotel Deals", "International Tours", "Beach Getaways"],
  },
  {
    title: "Furniture & Equipment",
    subtitle: "Chairs, Tables, Tents, Lighting, Sound",
    bg: "#F5F5EA", emoji: "🪑", rot: 5,
    items: ["Chairs & Tables", "Tents & Canopies", "Lighting & Stage Setup", "Sound Systems", "Generator Hire"],
  },
  {
    title: "Wedding Cakes & Sweets",
    subtitle: "Custom Cakes, Traditional Sri Lankan Sweets",
    bg: "#F9F0F5", emoji: "🎂", rot: -3,
    items: ["Custom Wedding Cakes", "Traditional Sri Lankan Sweets", "Dessert Tables", "Fruit Cakes", "Cupcake Towers"],
  },
  {
    title: "Bridal & Groom Wear",
    subtitle: "Sarees, Suits, Tailors & Designers",
    bg: "#F9EEE7", emoji: "👗", rot: 4,
    items: ["Bridal Sarees / Dresses", "Groom Suits", "Tailors & Designers", "Jewellery Rentals", "Blouse Stitching"],
  },
  {
    title: "Wedding Coordination",
    subtitle: "Planners, Event Teams, Day-of Services",
    bg: "#EAF5F5", emoji: "🗓️", rot: -5,
    items: ["Wedding Planners / Coordinators", "Event Management Teams", "Day-of Coordination", "Rehearsal Planning", "Guest Management"],
  },
  {
    title: "Jewellery",
    subtitle: "Bridal Jewellery, Rentals, Accessories",
    bg: "#FDF5E6", emoji: "💍", rot: 3,
    items: ["Bridal Jewellery Sets", "Gold & Diamond Jewellery", "Jewellery Rentals", "Flower Jewellery", "Accessories"],
  },
  {
    title: "Pandits & Priests",
    subtitle: "Hindu, Christian, Civil Ceremonies",
    bg: "#F5F0E6", emoji: "🕌", rot: -4,
    items: ["Hindu Pandits", "Christian Priests", "Civil Ceremony Officiants", "Pooja Arrangements", "Temple Bookings"],
  },
  {
    title: "Drone Videography",
    subtitle: "Aerial Photography & Cinematic Shots",
    bg: "#E6F0F5", emoji: "🎬", rot: 5,
    items: ["Aerial Photography", "Cinematic Drone Shots", "4K Drone Video", "Live Event Coverage", "Highlight Reels"],
  },
];

export default function CategoriesPage() {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={{ paddingTop: 70, minHeight: "100vh", background: "var(--cream)" }}>

      {/* Header */}
      <div style={{ background: "var(--deep2)", padding: "3.5rem 0 2.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.75rem" }}>All Services</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,4vw,3.5rem)", color: "#fff", fontWeight: 300 }}>
              All Wedding <em style={{ color: "var(--gold-light)" }}>Categories</em>
            </h1>
            <button onClick={() => navigate("/")} style={{ background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)", padding: "0.55rem 1.25rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.82rem", cursor: "pointer" }}>← Back to Home</button>
          </div>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", marginTop: "0.75rem" }}>
            Everything you need for your perfect wedding — all in one place.
          </p>
          {/* Stats */}
          <div style={{ display: "flex", gap: "2.5rem", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(201,168,76,0.2)", flexWrap: "wrap" }}>
            {[["18","Categories"],["50+","Sub-services"],["100+","Vendors"],["Northern SL","Coverage"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "var(--gold-light)" }}>{n}</div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.45)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* All categories grid */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "3.5rem 2rem 5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
          {ALL_CATEGORIES.map((cat, i) => (
            <div key={cat.title}
              style={{ position: "relative", background: cat.bg, borderRadius: "var(--radius-lg)", padding: "2rem 2rem 1.75rem", overflow: "hidden", cursor: "pointer", minHeight: 170, transition: "transform 0.25s, box-shadow 0.25s", animation: `pageFadeUp 0.5s ${i * 0.04}s ease both` }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.13)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>

              {/* Text */}
              <div style={{ position: "relative", zIndex: 2, maxWidth: "62%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.35rem" }}>
                  <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem", color: "var(--deep)", fontWeight: 500 }}>{cat.title}</h3>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>∨</span>
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.5, marginBottom: "0.85rem" }}>{cat.subtitle}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.22rem" }}>
                  {cat.items.slice(0, 4).map(item => (
                    <div key={item} style={{ fontSize: "0.78rem", color: "var(--brown-light)", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <span style={{ color: "var(--gold)", fontSize: "0.55rem", flexShrink: 0 }}>●</span> {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Big emoji */}
              <div style={{ position: "absolute", right: -8, bottom: -8, fontSize: "7rem", opacity: 0.88, transform: `rotate(${cat.rot}deg)`, zIndex: 0, lineHeight: 1, userSelect: "none" }}>
                {cat.emoji}
              </div>

              {/* Gradient overlay */}
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${cat.bg} 42%, transparent 100%)`, zIndex: 1, borderRadius: "var(--radius-lg)" }} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: "center", marginTop: "4rem", padding: "3rem 2rem", background: "var(--deep2)", borderRadius: "var(--radius-lg)" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2rem", color: "#fff", fontWeight: 300, marginBottom: "0.75rem" }}>Can't find what you need?</h3>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>Contact us and our wedding coordinators will find the right vendor for you.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => navigate("/")} style={{ background: "var(--gold)", color: "var(--deep)", border: "none", padding: "0.85rem 2rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>Explore Halls →</button>
            <button style={{ background: "none", border: "1px solid rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.8)", padding: "0.85rem 2rem", borderRadius: "var(--radius)", fontFamily: "'Jost',sans-serif", fontSize: "0.85rem", cursor: "pointer" }}>Contact Us</button>
          </div>
        </div>
      </div>
    </div>
  );
}
