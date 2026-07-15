export const halls = [
  {
    id: 1, slug: "nallur-palace-banquet",
    name: "Nallur Palace Banquet", location: "Jaffna", district: "Jaffna",
    capacity: 800, price: 350000, priceStr: "LKR 350,000/day",
    rating: 4.9, reviewCount: 87, badge: "Popular",
    emoji: "🏛️", gradientFrom: "#2D1B0E", gradientTo: "#5C3D1E",
    desc: "Majestic hall near the historic Nallur Temple. Grand columns, AC, and sprawling lawns.",
    longDesc: "Standing in the shadow of the legendary Nallur Kandaswamy Kovil, Nallur Palace Banquet is Jaffna's most celebrated wedding venue. The hall features soaring 30-foot ceilings, imported marble flooring, and a grand chandelier. The 5-acre estate includes manicured gardens, a bridal suite, and a dedicated Maapillai entrance archway draped in jasmine.",
    bookedDates: [5, 8, 12, 15, 20, 22, 28],
    amenities: ["❄️ Full AC", "🅿️ 250 Parking", "🎤 Pro Sound", "💡 LED Lighting", "🍽️ In-House Kitchen", "👰 Bridal Suite", "🌿 Garden Lawns", "🔌 Generator", "♿ Accessible", "📸 Photo Spaces", "🎪 Mandap Setup", "🔒 24/7 Security"],
    packages: [
      { name: "Classic Tamil Package", price: "LKR 420,000", tags: ["300 guests", "8 hrs", "Basic Decor"], note: "Minimum booking" },
      { name: "Grand Celebration Package", price: "LKR 650,000", tags: ["600 guests", "12 hrs", "Premium Decor"], note: "Most popular" },
      { name: "Royal Palace Package", price: "LKR 1,200,000", tags: ["800 guests", "Full Day", "All Inclusive"], note: "All inclusive" }
    ],
    reviewsList: [
      { name: "Kavitha & Sutharshan", initials: "KS", date: "March 2024", rating: 5, text: "Absolutely breathtaking. Our 600 guests were in awe. The staff went above and beyond." },
      { name: "Thilaga Nadeswaran", initials: "TN", date: "Feb 2024", rating: 5, text: "Best decision we ever made. Proximity to the temple made everything spiritually perfect." },
      { name: "Rajan & Priya", initials: "RP", date: "Jan 2024", rating: 4, text: "Beautiful hall with excellent facilities. Fantastic experience overall." }
    ],
    nearbyLandmarks: ["Nallur Kandaswamy Kovil (400m)", "Jaffna Town Centre (2.5km)", "Jaffna Bus Stand (3km)"]
  },
  {
    id: 2, slug: "yarl-mahal-grand-hall",
    name: "Yarl Mahal Grand Hall", location: "Jaffna", district: "Jaffna",
    capacity: 500, price: 220000, priceStr: "LKR 220,000/day",
    rating: 4.8, reviewCount: 64, badge: "Top Rated",
    emoji: "🌊", gradientFrom: "#1A0E2D", gradientTo: "#3D2060",
    desc: "Elegant hall with traditional Tamil architecture and lagoon views.",
    longDesc: "Yarl Mahal Grand Hall occupies a privileged position overlooking the shimmering Jaffna Lagoon. The main hall features a distinctive barrel-vaulted roof, hand-carved wooden pillars, and terracotta tile flooring. The open-air terrace garden has a jasmine-lined pathway and an ornate Oonjal swing pavilion with stunning sunset views.",
    bookedDates: [3, 7, 14, 18, 25, 29],
    amenities: ["❄️ Air Conditioning", "🅿️ 150 Parking", "🌊 Lagoon View", "🎤 Sound System", "👰 Bridal Suite", "🌿 Garden Terrace", "🔌 Generator", "🪔 Oonjal Pavilion", "🍽️ Partner Caterers"],
    packages: [
      { name: "Lagoon Breeze Package", price: "LKR 280,000", tags: ["200 guests", "6 hrs"], note: "Weekday special" },
      { name: "Heritage Grand Package", price: "LKR 480,000", tags: ["400 guests", "10 hrs", "Oonjal Setup"], note: "Most popular" },
      { name: "Lagoon Sunset Package", price: "LKR 700,000", tags: ["500 guests", "Full Day", "Photography"], note: "Premium choice" }
    ],
    reviewsList: [
      { name: "Niroshan & Prithika", initials: "NP", date: "April 2024", rating: 5, text: "The lagoon view made our photos absolutely magical. Best backdrop in all of Jaffna." },
      { name: "Arunmozhi Family", initials: "AF", date: "March 2024", rating: 5, text: "Evening reception on the terrace garden was beyond beautiful." }
    ],
    nearbyLandmarks: ["Jaffna Fort (300m)", "Jaffna Town (2km)", "Casuarina Beach (18km)"]
  },
  {
    id: 3, slug: "kilinochchi-star-convention",
    name: "Kilinochchi Star Convention", location: "Kilinochchi", district: "Kilinochchi",
    capacity: 600, price: 180000, priceStr: "LKR 180,000/day",
    rating: 4.7, reviewCount: 45, badge: "New",
    emoji: "✨", gradientFrom: "#0E1A2D", gradientTo: "#20405C",
    desc: "Modern hall with state-of-the-art sound and 3 separate function rooms.",
    longDesc: "Opened in 2022, Kilinochchi Star Convention is a purpose-built, state-of-the-art facility. The centrepiece Main Hall seats 600 guests with professional LED-lit stage. Three modular function rooms provide unmatched flexibility for any event size — combine or use separately.",
    bookedDates: [2, 10, 16, 23, 30],
    amenities: ["❄️ Full AC", "🅿️ 200 Parking", "🎤 Professional PA", "💡 LED Stage", "🍽️ 3 Kitchens", "🎪 3 Function Rooms", "🔌 Dual Generator", "📽️ 4K Projection", "♿ Full Access", "📶 High-Speed WiFi"],
    packages: [
      { name: "Standard Package", price: "LKR 220,000", tags: ["300 guests", "6 hrs"], note: "Affordable" },
      { name: "Star Package", price: "LKR 380,000", tags: ["500 guests", "10 hrs", "AV Setup"], note: "Best value" },
      { name: "Constellation Package", price: "LKR 580,000", tags: ["600 guests", "Full Day", "Livestream"], note: "Complete" }
    ],
    reviewsList: [
      { name: "Sivashankar Family", initials: "SF", date: "May 2024", rating: 5, text: "Fantastic new venue. The sound system is incredible. 3-room layout worked perfectly." }
    ],
    nearbyLandmarks: ["Kilinochchi Town Centre (1km)", "A9 Highway (200m)", "Iranamadu Tank (15km)"]
  },
  {
    id: 4, slug: "vavuniya-crystal-gardens",
    name: "Vavuniya Crystal Gardens", location: "Vavuniya", district: "Vavuniya",
    capacity: 1000, price: 420000, priceStr: "LKR 420,000/day",
    rating: 4.9, reviewCount: 112, badge: "Exclusive",
    emoji: "💎", gradientFrom: "#0E2D1A", gradientTo: "#205C40",
    desc: "Northern Sri Lanka's largest venue — 5 acres of manicured gardens.",
    longDesc: "Vavuniya Crystal Gardens is without equal in Northern Sri Lanka for grandeur and scale. The 5-acre estate features a palatial main hall for 1,000 guests, a crystal-canopied entrance, and sweeping manicured gardens. The venue offers end-to-end event management, its own bridal vehicle fleet, and an on-site guest lodge.",
    bookedDates: [1, 6, 11, 17, 24],
    amenities: ["❄️ Industrial AC", "🅿️ 400 Parking", "🌿 5-Acre Gardens", "🎤 Concert Sound", "💡 Full Production", "👰 2 Bridal Suites", "🏨 Guest Lodge", "🚗 Bridal Fleet", "🍽️ Grand Kitchen", "🎪 5 Function Spaces"],
    packages: [
      { name: "Crystal Standard", price: "LKR 550,000", tags: ["400-600 guests", "8 hrs"], note: "Weekend rate" },
      { name: "Crystal Grand", price: "LKR 950,000", tags: ["600-800 guests", "12 hrs", "All Spaces"], note: "Most popular" },
      { name: "Crystal Royal", price: "LKR 1,800,000", tags: ["1000 guests", "Full Weekend", "All Inclusive"], note: "Ultimate luxury" }
    ],
    reviewsList: [
      { name: "Thangavel Family", initials: "TF", date: "June 2024", rating: 5, text: "A destination event our family will remember for life. Incomparable." },
      { name: "Ranjini & Balachandran", initials: "RB", date: "May 2024", rating: 5, text: "When you want perfection, there is only one choice in Northern Sri Lanka." }
    ],
    nearbyLandmarks: ["Vavuniya Town (5km)", "A9 Highway (2km)", "Vavuniya Hospital (6km)"]
  },
  {
    id: 5, slug: "mannar-pearl-ballroom",
    name: "Mannar Pearl Ballroom", location: "Mannar", district: "Mannar",
    capacity: 350, price: 150000, priceStr: "LKR 150,000/day",
    rating: 4.6, reviewCount: 38, badge: "Available",
    emoji: "🐚", gradientFrom: "#0E1A2D", gradientTo: "#20405C",
    desc: "Beachside venue with ocean views. Intimate and romantic for smaller ceremonies.",
    longDesc: "Mannar Pearl Ballroom is a stunning beachside venue where the Indian Ocean breeze flows through open arches. Set in a beautifully restored Dutch colonial building with whitewashed walls, terracotta floors, and a wrap-around veranda facing the sea.",
    bookedDates: [4, 9, 19, 26],
    amenities: ["🌊 Beachside Location", "🏛️ Colonial Architecture", "❄️ Air Conditioning", "🅿️ 100 Parking", "🌅 Ocean Veranda", "🎤 Sound System", "👰 Bridal Suite", "🐚 Beach Access"],
    packages: [
      { name: "Coastal Breeze Package", price: "LKR 200,000", tags: ["150 guests", "6 hrs", "Beach"], note: "Intimate" },
      { name: "Pearl Package", price: "LKR 360,000", tags: ["280 guests", "10 hrs", "Beach Ceremony"], note: "Most popular" },
      { name: "Ocean Pearl Package", price: "LKR 550,000", tags: ["350 guests", "Full Day", "Seafood"], note: "Complete" }
    ],
    reviewsList: [
      { name: "Arjunan & Anitha", initials: "AA", date: "March 2024", rating: 5, text: "Saying our vows with the ocean behind us was a dream. Our guests loved the fresh seafood feast." }
    ],
    nearbyLandmarks: ["Mannar Town (1km)", "Mannar Fort (3km)", "Adam's Bridge (25km)"]
  },
  {
    id: 6, slug: "mullaitivu-sunrise-hall",
    name: "Mullaitivu Sunrise Hall", location: "Mullaitivu", district: "Mullaitivu",
    capacity: 450, price: 160000, priceStr: "LKR 160,000/day",
    rating: 4.7, reviewCount: 29, badge: "Available",
    emoji: "🌅", gradientFrom: "#2D200E", gradientTo: "#5C4020",
    desc: "Peaceful coastal venue with sunrise views over the Bay of Bengal.",
    longDesc: "Mullaitivu Sunrise Hall stands at the eastern edge of Northern Sri Lanka where the first light breaks over the Bay of Bengal. A dedicated sunrise ceremony terrace allows early morning rituals as the sky transforms from indigo to gold.",
    bookedDates: [13, 21, 27],
    amenities: ["🌅 Sunrise Terrace", "❄️ Air Conditioning", "🅿️ 120 Parking", "🎤 Sound System", "👰 Bridal Suite", "🌊 Coastal Views", "🔌 Generator", "🌿 Garden Courtyard"],
    packages: [
      { name: "Sunrise Basic", price: "LKR 210,000", tags: ["200 guests", "6 hrs"], note: "Simple ceremony" },
      { name: "Bay of Bengal Package", price: "LKR 370,000", tags: ["350 guests", "10 hrs", "Beach Photos"], note: "Recommended" },
      { name: "Full Sunrise Experience", price: "LKR 530,000", tags: ["450 guests", "Full Day", "Beach Photos"], note: "Complete" }
    ],
    reviewsList: [
      { name: "Rajini & Kanagasabai", initials: "RK", date: "April 2024", rating: 5, text: "The sunrise ceremony was the most spiritual moment of our wedding. Absolutely unforgettable." }
    ],
    nearbyLandmarks: ["Mullaitivu Town (3km)", "Mullaitivu Beach (1.5km)", "Trincomalee (90km)"]
  },
  {
    id: 7, slug: "chavakachcheri-heritage-hall",
    name: "Chavakachcheri Heritage Hall", location: "Jaffna", district: "Jaffna",
    capacity: 700, price: 280000, priceStr: "LKR 280,000/day",
    rating: 4.8, reviewCount: 55, badge: "Heritage",
    emoji: "🏺", gradientFrom: "#1A2D0E", gradientTo: "#40601A",
    desc: "1920s heritage building with grand chandeliers and private garden court.",
    longDesc: "Chavakachcheri Heritage Hall occupies a magnificent 1920s colonial mansion. The 3-year restoration preserved pressed tin ceilings, arched colonnades, original Italian mosaic floors, and famous twin staircases — while adding modern event infrastructure invisibly.",
    bookedDates: [5, 12, 19, 26, 30],
    amenities: ["🏛️ 1920s Heritage", "❄️ Discreet AC", "🅿️ 180 Parking", "💡 Period Chandeliers", "🌿 Garden Court", "👰 Heritage Bridal Room", "🎤 Sound System", "🪞 Antique Mirrors", "🎭 Theatre Stage"],
    packages: [
      { name: "Heritage Classic", price: "LKR 350,000", tags: ["400 guests", "8 hrs", "Garden"], note: "Classic elegance" },
      { name: "Grand Heritage Package", price: "LKR 580,000", tags: ["600 guests", "12 hrs", "All Rooms"], note: "Most popular" },
      { name: "Heritage Royal", price: "LKR 850,000", tags: ["700 guests", "Full Day", "Photography"], note: "Ultimate" }
    ],
    reviewsList: [
      { name: "Vignesh & Malathi", initials: "VM", date: "May 2024", rating: 5, text: "The mosaic floor in our wedding photos looks like a painting. Absolutely unforgettable." }
    ],
    nearbyLandmarks: ["Chavakachcheri Town (1km)", "Jaffna City (15km)", "Kantharmadam (8km)"]
  },
  {
    id: 8, slug: "pallai-grand-banquets",
    name: "Pallai Grand Banquets", location: "Kilinochchi", district: "Kilinochchi",
    capacity: 1200, price: 500000, priceStr: "LKR 500,000/day",
    rating: 4.9, reviewCount: 78, badge: "Luxury",
    emoji: "👑", gradientFrom: "#2D0E0E", gradientTo: "#5C2020",
    desc: "Palatial interior with gold-leaf accents, Swarovski chandeliers and 4 halls.",
    longDesc: "Pallai Grand Banquets is the undisputed pinnacle of wedding hospitality in Northern Sri Lanka. This palatial complex features gold-leaf ceiling panels, Italian marble floors, and Swarovski crystal chandeliers. Four independent halls and 40 dedicated staff ensure flawless execution for up to 1,200 guests.",
    bookedDates: [7, 14, 21, 28],
    amenities: ["💎 Gold-Leaf Interiors", "❄️ Central AC", "🅿️ 500 Parking", "🎤 Concert Sound", "💡 Swarovski Chandeliers", "👰 4 Bridal Suites", "🍽️ 5-Star Kitchen", "🎪 4 Independent Halls", "🌿 3-Acre Grounds", "🚗 Transport Fleet"],
    packages: [
      { name: "Pallai Prestige", price: "LKR 680,000", tags: ["400 guests", "8 hrs"], note: "Entry luxury" },
      { name: "Grand Pallai Package", price: "LKR 1,300,000", tags: ["800 guests", "12 hrs", "2 Halls"], note: "Most popular" },
      { name: "Royal Pallai Package", price: "LKR 2,500,000", tags: ["1200 guests", "Full Day", "All Halls"], note: "The finest" }
    ],
    reviewsList: [
      { name: "Sarvananthan Family", initials: "SF", date: "June 2024", rating: 5, text: "1,100 guests and not a single hitch. The gold-leaf hall is the most beautiful space we have seen." },
      { name: "NRI Wedding — London", initials: "NW", date: "May 2024", rating: 5, text: "Our UK guests said it surpassed London hotels. Pallai Grand is world-class." }
    ],
    nearbyLandmarks: ["Kilinochchi Town (10km)", "A9 Highway (3km)", "Jaffna (45km)"]
  }
];

export const services = [
  { id: "photo", name: "Photography & Videography", icon: "📸", desc: "Professional photographers specializing in Tamil & South Indian traditions.", packages: [{ name: "Silver Package", price: "LKR 45,000", note: "4 hrs, 200 edited photos" }, { name: "Gold Package", price: "LKR 85,000", note: "8 hrs + highlight reel" }, { name: "Platinum Cinematic", price: "LKR 150,000", note: "Full day, 4K cinematic film" }] },
  { id: "deco", name: "Floral Decorations", icon: "🌸", desc: "Traditional & modern arrangements — jasmine, Maapillai arch, Oonjal decor.", packages: [{ name: "Classic Tamil Decor", price: "LKR 60,000", note: "Stage, entrance arch" }, { name: "Premium Floral", price: "LKR 120,000", note: "Full hall + Oonjal" }, { name: "Royal Package", price: "LKR 200,000", note: "Premium flowers + LED backdrop" }] },
  { id: "cater", name: "Catering Services", icon: "🍛", desc: "Authentic Sri Lankan Tamil cuisine — Saiva Saapadu to full non-veg banquets.", packages: [{ name: "Saiva Saapadu (Veg)", price: "LKR 850/head", note: "Vegetarian banana leaf meal" }, { name: "Full Banquet", price: "LKR 1,200/head", note: "Non-veg full course" }, { name: "Royal Feast", price: "LKR 1,800/head", note: "Multi-course + live counters" }] },
  { id: "music", name: "Music & DJ Services", icon: "🎶", desc: "Live Nadaswaram, Thavil percussion and modern DJ for your entire event.", packages: [{ name: "Traditional Music", price: "LKR 35,000", note: "Nadaswaram + Thavil 4 hrs" }, { name: "Band + DJ Combo", price: "LKR 65,000", note: "Live band + DJ reception" }, { name: "Full Entertainment", price: "LKR 95,000", note: "All day music + MC" }] },
  { id: "mehendi", name: "Mehendi & Beauty", icon: "💅", desc: "Expert mehendi artists and bridal makeup for bride, bridesmaids & family.", packages: [{ name: "Bridal Mehendi", price: "LKR 8,000", note: "Full hands + feet" }, { name: "Bridal Makeup", price: "LKR 12,000", note: "HD makeup + hair styling" }, { name: "Full Bridal Package", price: "LKR 25,000", note: "Mehendi + Makeup + Trial" }] },
  { id: "transport", name: "Wedding Transport", icon: "🚗", desc: "Decorated bridal cars, guest shuttles and logistics across Northern Sri Lanka.", packages: [{ name: "Bridal Car Decor", price: "LKR 15,000", note: "Flower car + chauffeur" }, { name: "Guest Transport", price: "LKR 40,000", note: "2 shuttle buses" }, { name: "Full Convoy", price: "LKR 70,000", note: "Bridal car + 4 guest vehicles" }] },
  { id: "gifts", name: "Invitations & Gifts", icon: "🎁", desc: "Elegant invites, digital e-invites, return gifts, favour bags & trousseau packing.", packages: [{ name: "Classic Print Invites", price: "LKR 35/card", note: "Tamil & English, 3 designs" }, { name: "Premium Box Invitations", price: "LKR 250/box", note: "Luxury box with dry fruits" }, { name: "Full Gifting Suite", price: "LKR 45,000", note: "Invites + gifts + packing" }] }
];

export const testimonials = [
  { text: "Kalyana made planning stress-free. The detail pages showed everything before booking. Nallur Palace exceeded every expectation.", author: "Kavitha & Sutharshan", hall: "Nallur Palace Banquet, Jaffna", initials: "KS" },
  { text: "We compared 4 halls using the detail pages. Booked Vavuniya Crystal Gardens — best decision of our lives.", author: "Thangavel Family", hall: "Vavuniya Crystal Gardens", initials: "TF" },
  { text: "So easy to use in both English and Tamil. Found our venue, checked availability, and booked all services in one afternoon.", author: "Niroshan & Prithika", hall: "Yarl Mahal Grand Hall, Jaffna", initials: "NP" },
  { text: "Mannar Pearl Ballroom was a dream. Intimate 200-guest wedding by the ocean — everything was perfect.", author: "Arjunan & Anitha", hall: "Mannar Pearl Ballroom", initials: "AA" },
  { text: "The reviews on each hall page were honest and accurate. We trusted the ratings and they were absolutely correct.", author: "Sivashankar Family", hall: "Kilinochchi Star Convention", initials: "SF" },
  { text: "I could not believe how much information was on each venue page. Amenities, packages, calendar, reviews all in one place.", author: "Rajini & Kanagasabai", hall: "Chavakachcheri Heritage Hall", initials: "RK" }
];
