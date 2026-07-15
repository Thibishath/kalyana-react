# Kalyana — Wedding Hall Booking Platform
### Northern Sri Lanka's Premier Wedding Venue Booking Website

Built with **React.js + Vite**

## Tech Stack
- ⚛️ React 18 + React Router v6
- ⚡ Vite (build tool)
- 💅 CSS-in-JS inline styles + globals.css
- 📦 No external UI library — fully custom design

## Project Structure
```
src/
├── App.jsx                  # Root app with router
├── main.jsx                 # Entry point
├── styles/
│   └── globals.css          # CSS variables & base styles
├── data/
│   └── halls.js             # All halls, services & testimonials data
├── components/
│   └── Navbar.jsx           # Navigation + Services mega-menu
└── pages/
    ├── HomePage.jsx         # Listing, search, services, calendar, reviews
    └── HallDetailPage.jsx   # Dynamic hall detail with tabs, booking, calendar
```

## Pages & Routes
| Route | Page |
|-------|------|
| `/` | Home — hall listing, search, services, availability, testimonials |
| `/halls/:slug` | Hall Detail — gallery, amenities, packages, reviews, booking |

## Getting Started

```bash
npm install
npm start        # Dev server at http://localhost:5173
npm run build    # Production build → /dist
```

## Features
- 🏛️ 8 wedding halls across Northern Sri Lanka
- 🔍 Filter by district, capacity, price
- 📅 Availability calendar per hall
- 🎁 7 wedding services including Invitations & Gifts
- 📋 Tabbed hall detail page (Overview, Gallery, Packages, Reviews, Location)
- 📝 Booking modal with confirmation
- 🗂️ Services mega-menu in navbar
- 🌐 Tamil / English language toggle (UI ready)
- 📱 Responsive design

## Adding More Halls
Add a new object to the `halls` array in `src/data/halls.js` — all pages update automatically.
