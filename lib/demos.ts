// Atlas Studio — demo catalogue data.
// Content migrated from the approved static Atlas Studio site (11 demos).
// No phone number or email is invented anywhere; contact stays "coming soon".

export type MenuItem = { name: string; desc?: string; price: number; unit?: string };
export type MenuSection = { title: string; items: MenuItem[] };

export type BookingKind = "reservation" | "order" | "stay" | "appointment" | "join" | "viewing" | "travel";

export interface Demo {
  slug: string;
  name: string;
  category: string;
  style: string;
  tagline: string;
  description: string;
  image: string;
  gallery: string[];
  hours: string;
  location: string;
  note?: string;
  sections?: MenuSection[];
  bookingKind: BookingKind;
  /** Hero secondary-button label: "viewMenu" by default; Zina (shop) uses "viewShop". */
  heroCtaKey?: "viewMenu" | "viewShop";
  /** booking options: key, label, price (MAD). Price meaning depends on kind. */
  bookingItems: { key: string; label: string; price: number; unit?: string }[];
  bookingPros?: string[];
}

const u = (id: string) => `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

export const DEMOS: Demo[] = [
  {
    slug: "dar-zellij",
    name: "Dar Zellij",
    category: "Restaurant",
    style: "Dark luxury",
    tagline: "Moroccan fine dining in Fès.",
    description:
      "A dark, luxurious restaurant demo: tabbed menu with prices, gallery, opening hours, location and a working reservation form.",
    image: u("photo-1517248135467-4c7edcad34c4"),
    gallery: [u("photo-1414235077428-338989a2e8c0"), u("photo-1552566626-52f8b828add9"), u("photo-1544025162-d76694265947")],
    hours: "Mon–Sun 12:00–23:00",
    location: "12 Derb el Ferrane, Fès el Bali, Fès",
    sections: [
      {
        title: "Starters",
        items: [
          { name: "Harira & dates", price: 35 },
          { name: "Zaalouk & bread", price: 40 },
          { name: "Briouates (4 pcs)", price: 45 },
          { name: "Pastilla — chicken & almonds", price: 85 },
        ],
      },
      {
        title: "Mains",
        items: [
          { name: "Tagine of lamb, prunes & almonds", price: 110 },
          { name: "Couscous with seven vegetables", price: 90 },
          { name: "Grilled sea bass, chermoula", price: 140 },
          { name: "Chicken tagine, preserved lemon", price: 95 },
        ],
      },
      {
        title: "Desserts",
        items: [
          { name: "Mint tea & Moroccan pastries", price: 35 },
          { name: "Orange blossom crème", price: 45 },
        ],
      },
    ],
    bookingKind: "reservation",
    bookingItems: [{ key: "table", label: "Table reservation", price: 0 }],
  },
  {
    slug: "zina",
    name: "Zina",
    category: "Shop",
    style: "Bright modern",
    tagline: "A bright modern shop, ready to sell.",
    description:
      "A bright modern shop demo: products with prices, category filters, a basket with totals and free delivery over 300 MAD, and a WhatsApp order message.",
    image: u("photo-1441986300917-64674bd600d8"),
    gallery: [u("photo-1445205170230-053b83016050"), u("photo-1523275335684-37898b6baf30"), u("photo-1521572163474-6864f9cf17ab")],
    hours: "Mon–Sat 10:00–20:00, Sun 11:00–18:00",
    location: "5 Avenue Hassan II, Ville Nouvelle, Fès",
    note: "Free delivery over 300 MAD. Cash on delivery available.",
    heroCtaKey: "viewShop",
    sections: [
      {
        title: "Products",
        items: [
          { name: "Leather handbag", price: 450 },
          { name: "Sunglasses", price: 220 },
          { name: "Watch", price: 590 },
          { name: "Sneakers", price: 480 },
          { name: "Scented candle", price: 120 },
          { name: "Perfume 50 ml", price: 350 },
        ],
      },
    ],
    bookingKind: "order",
    bookingItems: [
      { key: "bag", label: "Leather handbag", price: 450 },
      { key: "sunglasses", label: "Sunglasses", price: 220 },
      { key: "watch", label: "Watch", price: 590 },
      { key: "sneakers", label: "Sneakers", price: 480 },
      { key: "candle", label: "Scented candle", price: 120 },
      { key: "perfume", label: "Perfume 50 ml", price: 350 },
    ],
  },
  {
    slug: "cafe-ambre",
    name: "Café Ambre",
    category: "Café",
    style: "Warm modern",
    tagline: "Coffee, breakfast and mint tea, all day.",
    description:
      "A warm modern café demo: tabbed menu with prices, photo gallery, opening hours, location and a working order-ahead section.",
    image: u("photo-1554118811-1e0d58224f24"),
    gallery: [u("photo-1509042239860-f550ce710b93"), u("photo-1559925393-8be0ec4767c8"), u("photo-1521017432531-fbd92d768814")],
    hours: "Mon–Fri 7:00–22:00, Sat 8:00–23:00, Sun 8:00–21:00",
    location: "8 Avenue Hassan II, Ville Nouvelle, Fès",
    note: "Breakfast served until 12:30. Pay at the counter.",
    sections: [
      {
        title: "Coffee",
        items: [
          { name: "Espresso", price: 14 },
          { name: "Cappuccino", price: 18 },
          { name: "Nouss-nouss", price: 16 },
          { name: "Vanilla café latte", price: 20 },
        ],
      },
      {
        title: "Tea & juices",
        items: [
          { name: "Mint tea", price: 15 },
          { name: "Fresh orange juice", price: 22 },
          { name: "Avocado smoothie", price: 30 },
        ],
      },
      {
        title: "Breakfast & pastries",
        items: [
          { name: "Café Ambre breakfast", price: 45 },
          { name: "Croissant", price: 10 },
          { name: "Pain au chocolat", price: 12 },
          { name: "Msemen with honey", price: 15 },
          { name: "Cheese omelette", price: 28 },
          { name: "Pancakes with honey", price: 25 },
        ],
      },
    ],
    bookingKind: "order",
    bookingItems: [
      { key: "espresso", label: "Espresso", price: 14 },
      { key: "cappuccino", label: "Cappuccino", price: 18 },
      { key: "nouss", label: "Nouss-nouss", price: 16 },
      { key: "mint-tea", label: "Mint tea", price: 15 },
      { key: "breakfast", label: "Café Ambre breakfast", price: 45 },
      { key: "croissant", label: "Croissant", price: 10 },
    ],
  },
  {
    slug: "riad-jasmin",
    name: "Riad Jasmin",
    category: "Hotel / Riad",
    style: "Elegant Moroccan",
    tagline: "A quiet riad in the heart of the medina.",
    description:
      "An elegant Moroccan riad demo: rooms with nightly rates, gallery, good-to-know card and a booking form that calculates nights × rate.",
    image: u("photo-1566073771259-6a8506099945"),
    gallery: [u("photo-1582719508461-905c673771fd"), u("photo-1571896349842-33c89424de2d"), u("photo-1520250497591-112f2f40a3f4")],
    hours: "Check-in from 14:00 · Check-out until 12:00 · Reception 7:00–23:00",
    location: "9 Derb el Miter, Fès el Bali — 3 min from Bab Bou Jeloud",
    note: "Breakfast 7:30–10:30. City tax 20 MAD / person / night, paid at the riad.",
    sections: [
      {
        title: "Rooms",
        items: [
          { name: "Courtyard Room", price: 650, unit: "MAD / night" },
          { name: "Terrace Room", price: 780, unit: "MAD / night" },
          { name: "Atlas Suite", price: 950, unit: "MAD / night" },
          { name: "Royal Zellige Suite", price: 1400, unit: "MAD / night" },
        ],
      },
    ],
    bookingKind: "stay",
    bookingItems: [
      { key: "courtyard", label: "Courtyard Room", price: 650, unit: "MAD / night" },
      { key: "terrace", label: "Terrace Room", price: 780, unit: "MAD / night" },
      { key: "atlas-suite", label: "Atlas Suite", price: 950, unit: "MAD / night" },
      { key: "royal", label: "Royal Zellige Suite", price: 1400, unit: "MAD / night" },
    ],
  },
  {
    slug: "douceur",
    name: "Douceur",
    category: "Juice Bar & Pâtisserie",
    style: "Fresh bright sweet",
    tagline: "Fresh juice, squeezed to order. Never bottled.",
    description:
      "A fresh bright juice bar & pâtisserie demo: fresh-made juices squeezed in front of you, cupcakes and cakes, with an order-ahead section.",
    image: u("photo-1600271886742-f049cd451bba"),
    gallery: [u("photo-1558961363-fa8fdf82db35"), u("photo-1565958011703-44f9829ba187"), u("photo-1578985545062-69928b1d9587")],
    hours: "Mon–Sat 8:00–22:00, Sun 9:00–21:00",
    location: "21 Avenue Mohammed V, Ville Nouvelle, Fès",
    sections: [
      {
        title: "Fresh juices",
        items: [
          { name: "Fresh orange juice", price: 20 },
          { name: "Avocado smoothie", price: 32 },
          { name: "Panaché", price: 30 },
          { name: "Mango & passion", price: 30 },
          { name: "Green fresh", price: 28 },
          { name: "Strawberry & banana", price: 28 },
        ],
      },
      {
        title: "Cupcakes",
        items: [
          { name: "Vanilla cupcake", price: 15 },
          { name: "Chocolate cupcake", price: 16 },
          { name: "Red velvet cupcake", price: 18 },
          { name: "Lemon cupcake", price: 15 },
          { name: "Box of 6 cupcakes", price: 85 },
        ],
      },
      {
        title: "Cakes",
        items: [
          { name: "Fruit layer cake — slice", price: 30 },
          { name: "Chocolate cake — slice", price: 32 },
          { name: "Celebration cake (whole)", price: 240, desc: "Order 24h ahead" },
          { name: "Cheesecake — slice", price: 30 },
        ],
      },
    ],
    bookingKind: "order",
    bookingItems: [
      { key: "orange", label: "Fresh orange juice", price: 20 },
      { key: "avocado", label: "Avocado smoothie", price: 32 },
      { key: "panache", label: "Panaché", price: 30 },
      { key: "mango", label: "Mango & passion", price: 30 },
      { key: "cupcake", label: "Chocolate cupcake", price: 16 },
      { key: "box6", label: "Box of 6 cupcakes", price: 85 },
    ],
  },
  {
    slug: "snack-atlas",
    name: "Snack Atlas",
    category: "Snack / Fast Food",
    style: "Bold fast food",
    tagline: "Tacos, pizza, sandwiches, burgers — fast and hot.",
    description:
      "A bold fast-food demo: tacos, pizza, sandwiches and burgers with prices, gallery, hours and an order & delivery section.",
    image: u("photo-1568901346375-23c9450c58cd"),
    gallery: [u("photo-1565299624946-b28f40a0ae38"), u("photo-1513104890138-7c749659a591"), u("photo-1550547660-d9450f859349")],
    hours: "Mon–Thu 11:00–23:30 · Fri–Sat 11:00–00:30 · Sun 12:00–23:30",
    location: "14 Boulevard Mohammed V, Ville Nouvelle, Fès",
    note: "Delivery 15 MAD, free over 150 MAD. Delivery in Fès 30–45 min. Cash on delivery.",
    sections: [
      {
        title: "Tacos",
        items: [
          { name: "Tacos — chicken", price: 35 },
          { name: "Tacos — minced beef", price: 40 },
          { name: "Tacos — mixed XL", price: 50 },
          { name: "Tacos — nuggets", price: 38 },
        ],
      },
      {
        title: "Pizza",
        items: [
          { name: "Margherita", price: 35 },
          { name: "Four-cheese", price: 55 },
          { name: "Pepperoni", price: 60 },
          { name: "Seafood", price: 65 },
        ],
      },
      {
        title: "Sandwiches",
        items: [
          { name: "Grilled chicken sandwich", price: 30 },
          { name: "Club sandwich", price: 35 },
          { name: "Tuna panini", price: 28 },
          { name: "Kefta sandwich", price: 32 },
        ],
      },
      {
        title: "Burgers",
        items: [
          { name: "Classic cheeseburger", price: 35 },
          { name: "Double smash burger", price: 50 },
          { name: "Crispy chicken burger", price: 38 },
          { name: "BBQ bacon burger", price: 55 },
        ],
      },
    ],
    bookingKind: "order",
    bookingItems: [
      { key: "tacos-chicken", label: "Tacos — chicken", price: 35 },
      { key: "pizza-pepperoni", label: "Pepperoni pizza", price: 60 },
      { key: "club", label: "Club sandwich", price: 35 },
      { key: "burger-classic", label: "Classic cheeseburger", price: 35 },
      { key: "burger-double", label: "Double smash burger", price: 50 },
      { key: "fries", label: "Fries", price: 15 },
    ],
  },
  {
    slug: "velvet-blade",
    name: "Velvet & Blade",
    category: "Salon / Barbershop & Beauty",
    style: "Dark copper",
    tagline: "Sharp cuts, hot towels, beautiful colour.",
    description:
      "A dark-copper salon & barbershop demo: 16 services with prices and durations, gallery, hours and a booking form with stylist choice.",
    image: u("photo-1560066984-138dadb4c035"),
    gallery: [u("photo-1503951914875-452162b0f3f1"), u("photo-1585747860715-2ba37e788b70"), u("photo-1519699047748-de8e457a634e")],
    hours: "Mon–Thu 9:00–20:00 · Fri 9:00–12:30 / 14:30–20:00 · Sat 9:00–20:00 · Sun 10:00–18:00",
    location: "17 Rue de la Liberté, Ville Nouvelle, Fès",
    sections: [
      {
        title: "Haircuts",
        items: [
          { name: "Signature cut", price: 70, desc: "45 min" },
          { name: "Skin fade", price: 60, desc: "30 min" },
          { name: "Cut, wash & blow-dry", price: 120, desc: "60 min" },
          { name: "Kids' cut", price: 50, desc: "30 min" },
        ],
      },
      {
        title: "Beard & shave",
        items: [
          { name: "Beard trim", price: 40, desc: "20 min" },
          { name: "Hot towel shave", price: 60, desc: "30 min" },
          { name: "Cut & beard combo", price: 100, desc: "60 min" },
          { name: "Beard colour & care", price: 80, desc: "30 min" },
        ],
      },
      {
        title: "Colour",
        items: [
          { name: "Full colour", price: 350, desc: "90 min" },
          { name: "Balayage / highlights", price: 550, desc: "120 min" },
          { name: "Root retouch", price: 250, desc: "60 min" },
          { name: "Keratin smoothing", price: 700, desc: "150 min" },
        ],
      },
      {
        title: "Beauty",
        items: [
          { name: "Signature facial", price: 300, desc: "60 min" },
          { name: "Manicure & pedicure", price: 180, desc: "60 min" },
          { name: "Brow shaping & tint", price: 90, desc: "30 min" },
          { name: "Bridal & occasion styling", price: 600, desc: "120 min" },
        ],
      },
    ],
    bookingKind: "appointment",
    bookingItems: [
      { key: "cut", label: "Signature cut", price: 70 },
      { key: "fade", label: "Skin fade", price: 60 },
      { key: "shave", label: "Hot towel shave", price: 60 },
      { key: "combo", label: "Cut & beard combo", price: 100 },
      { key: "colour", label: "Full colour", price: 350 },
      { key: "facial", label: "Signature facial", price: 300 },
    ],
    bookingPros: ["First available", "Yassine — master barber", "Salma — colour & style", "Lina — beauty & care"],
  },
  {
    slug: "maison-atlas",
    name: "Maison Atlas",
    category: "Real Estate",
    style: "Elegant light",
    tagline: "Homes in Fès, chosen with care.",
    description:
      "An elegant real-estate demo: 8 listings with real photos and prices, filters by type, area and price, sort by price, and a viewing-request form.",
    image: u("photo-1600596542815-ffad4c1539a9"),
    gallery: [u("photo-1600607687939-ce8a6c25118c"), u("photo-1600585154340-be6161a56a0c"), u("photo-1512917774080-9991f1c4c750")],
    hours: "Mon–Fri 9:00–19:00 · Sat 9:00–13:00 · Sun viewings by appointment",
    location: "3 Avenue Hassan II, Ville Nouvelle, Fès",
    sections: [
      {
        title: "Listings",
        items: [
          { name: "Sunlit family apartment — Ville Nouvelle, 3 bed, 124 m²", price: 850000 },
          { name: "Villa Palmeraie with private pool — Route de Sefrou, 5 bed, 460 m²", price: 4900000 },
          { name: "Restored riad in the medina — 6 bed, 385 m²", price: 3200000 },
          { name: "Penthouse with panoramic views — 4 bed, 280 m²", price: 5600000 },
          { name: "Bright apartment, fitted kitchen — Saïss, 2 bed, 86 m²", price: 620000 },
          { name: "Apartment in a new residence — Saïss, 3 bed, 118 m²", price: 1450000 },
          { name: "Prestige suite apartment — Ville Nouvelle, 3 bed, 165 m²", price: 1850000 },
          { name: "Open-plan office, city centre — 210 m²", price: 1950000 },
        ],
      },
    ],
    bookingKind: "viewing",
    bookingItems: [
      { key: "apt-850k", label: "Sunlit family apartment — 850,000 MAD", price: 850000 },
      { key: "villa-4-9m", label: "Villa Palmeraie — 4,900,000 MAD", price: 4900000 },
      { key: "riad-3-2m", label: "Restored riad — 3,200,000 MAD", price: 3200000 },
      { key: "penthouse-5-6m", label: "Penthouse — 5,600,000 MAD", price: 5600000 },
      { key: "apt-620k", label: "Bright apartment — 620,000 MAD", price: 620000 },
      { key: "apt-1-45m", label: "Apartment, new residence — 1,450,000 MAD", price: 1450000 },
      { key: "suite-1-85m", label: "Prestige suite apartment — 1,850,000 MAD", price: 1850000 },
      { key: "office-1-95m", label: "Open-plan office — 1,950,000 MAD", price: 1950000 },
    ],
  },
  {
    slug: "clinique-nour",
    name: "Clinique Nour",
    category: "Clinic / Dentist",
    style: "Clean clinical",
    tagline: "Care you can trust, prices you can see.",
    description:
      "A clean clinical demo: 12 dental services with prices, trust strip, gallery, hours and an appointment-request form.",
    image: u("photo-1629909613654-28e377c37b09"),
    gallery: [u("photo-1588776814546-1ffcf47267a5"), u("photo-1606811841689-23dfddce3e95"), u("photo-1629909615184-74f495363b67")],
    hours: "Mon–Fri 9:00–19:00 · Sat 9:00–14:00 · Sun closed",
    location: "24 Avenue Mohammed V, Ville Nouvelle, Fès — first floor with lift",
    note: "First visit 200 MAD. Same-day emergencies. Sterile single-use instruments. No payment now — the clinic confirms by phone.",
    sections: [
      {
        title: "Check-ups & hygiene",
        items: [
          { name: "Consultation & full check-up", price: 200 },
          { name: "Cleaning & polish", price: 350 },
          { name: "Panoramic X-ray", price: 250 },
        ],
      },
      {
        title: "Fillings & pain relief",
        items: [
          { name: "Tooth-coloured filling", price: 450 },
          { name: "Root canal", price: 1200 },
          { name: "Tooth extraction", price: 300 },
        ],
      },
      {
        title: "Smile & whitening",
        items: [
          { name: "Professional whitening", price: 1500 },
          { name: "Ceramic crown", price: 1800 },
          { name: "Ceramic veneer", price: 2500 },
        ],
      },
      {
        title: "Children",
        items: [
          { name: "Children's check-up & fluoride", price: 250 },
          { name: "Children's filling", price: 300 },
          { name: "Braces consultation", price: 200 },
        ],
      },
    ],
    bookingKind: "appointment",
    bookingItems: [
      { key: "checkup", label: "Consultation & full check-up", price: 200 },
      { key: "cleaning", label: "Cleaning & polish", price: 350 },
      { key: "filling", label: "Tooth-coloured filling", price: 450 },
      { key: "root-canal", label: "Root canal", price: 1200 },
      { key: "whitening", label: "Professional whitening", price: 1500 },
      { key: "crown", label: "Ceramic crown", price: 1800 },
    ],
    bookingPros: ["First available", "Dr. Sara Bennani — general dentistry", "Dr. Omar El Fassi — implants & surgery", "Dr. Lina Haddad — children & braces"],
  },
  {
    slug: "pulse-club",
    name: "Pulse Club",
    category: "Gym / Padel",
    style: "High energy",
    tagline: "Train hard. Play padel. Feel alive.",
    description:
      "A high-energy gym & padel demo: 14-class timetable, memberships, gallery, hours and a join form with live first-payment calculation.",
    image: u("photo-1534438327276-14e5300c3a48"),
    gallery: [u("photo-1571019613454-1cb2f99b2d8b"), u("photo-1517836357463-d25dfeac3438"), u("photo-1541534741688-6078c6bfb5c5")],
    hours: "Mon–Fri 06:00–23:00 · Sat 07:00–22:00 · Sun 08:00–20:00 · Padel courts floodlit until 23:00",
    location: "8 Rue Ibn Batouta, Ville Nouvelle, Fès — 2 min from the train station",
    note: "First session free. No payment now. 15% student discount. 100 MAD joining fee.",
    sections: [
      {
        title: "Classes — Mon · Wed · Fri",
        items: [
          { name: "Strength Circuit — Coach Yassine", price: 0 },
          { name: "HIIT Burn — Coach Sara", price: 0 },
          { name: "Spin Ride", price: 0 },
          { name: "Padel coaching (beginners) — Court 1", price: 0 },
          { name: "Boxing Fit", price: 0 },
        ],
      },
      {
        title: "Classes — Tue · Thu",
        items: [
          { name: "Yoga Flow", price: 0 },
          { name: "Core & Mobility", price: 0 },
          { name: "CrossTraining", price: 0 },
          { name: "Padel intermediate — Court 2", price: 0 },
        ],
      },
      {
        title: "Classes — Weekend",
        items: [
          { name: "Weekend Warrior", price: 0 },
          { name: "Padel open matches", price: 0 },
          { name: "Spin Ride — morning", price: 0 },
          { name: "Yoga Flow — sunset", price: 0 },
          { name: "Strength Circuit — open floor", price: 0 },
        ],
      },
      {
        title: "Memberships",
        items: [
          { name: "Starter", price: 249, unit: "MAD / month" },
          { name: "Performance — most popular", price: 349, unit: "MAD / month" },
          { name: "Padel Pro", price: 499, unit: "MAD / month" },
          { name: "Day pass", price: 60, unit: "MAD / day" },
        ],
      },
    ],
    bookingKind: "join",
    bookingItems: [
      { key: "starter", label: "Starter", price: 249, unit: "MAD / month" },
      { key: "performance", label: "Performance", price: 349, unit: "MAD / month" },
      { key: "padel-pro", label: "Padel Pro", price: 499, unit: "MAD / month" },
      { key: "day-pass", label: "Day pass", price: 60, unit: "MAD / day" },
    ],
  },
  {
    slug: "sahara-atlas-travel",
    name: "Sahara Atlas Travel",
    category: "Travel Agency",
    style: "Adventurous",
    tagline: "Morocco, the adventurous way.",
    description:
      "An adventurous travel-agency demo: 6 trips with per-person prices, category filters, gallery and a booking form with a 20% deposit.",
    image: u("photo-1539020140153-e479b8c22e70"),
    gallery: [u("photo-1489493585363-d69421e0edd3"), u("photo-1539650116574-75c0c6d73f6e"), u("photo-1512958789358-ad1bc9e1a1d2")],
    hours: "Mon–Fri 9:00–19:00 · Sat 9:00–14:00 · Sun departures only · Desert departures Mon / Wed / Fri 7:30",
    location: "14 Avenue Mohammed V, Ville Nouvelle, Fès — hotel / riad pick-up",
    note: "Free cancellation up to 7 days before departure.",
    sections: [
      {
        title: "Trips",
        items: [
          { name: "Sahara Desert — Merzouga", price: 1890, unit: "MAD / person · 3d / 2n", desc: "Camel trek, desert camp, sunrise dunes" },
          { name: "Imperial Cities", price: 2450, unit: "MAD / person · 4d / 3n", desc: "Fès, Meknès, Rabat, Marrakech" },
          { name: "Chefchaouen", price: 1150, unit: "MAD / person · 2d / 1n", desc: "The blue city, mountain views" },
          { name: "Atlas Trek", price: 1350, unit: "MAD / person · 2d / 1n", desc: "Mountain gîte night, Berber villages, Toubkal views" },
          { name: "Essaouira", price: 990, unit: "MAD / person · 2d / 1n", desc: "Harbour, medina, Atlantic beach" },
          { name: "Marrakech & the Kasbahs", price: 1750, unit: "MAD / person · 3d / 2n", desc: "Jemaa el-Fna, Aït Benhaddou" },
        ],
      },
    ],
    bookingKind: "travel",
    bookingItems: [
      { key: "merzouga", label: "Sahara Desert — Merzouga", price: 1890 },
      { key: "imperial", label: "Imperial Cities", price: 2450 },
      { key: "chefchaouen", label: "Chefchaouen", price: 1150 },
      { key: "atlas-trek", label: "Atlas Trek", price: 1350 },
      { key: "essaouira", label: "Essaouira", price: 990 },
      { key: "marrakech", label: "Marrakech & the Kasbahs", price: 1750 },
    ],
  },
];

export function getDemo(slug: string): Demo | undefined {
  return DEMOS.find((d) => d.slug === slug);
}

export interface Plan {
  key: string;
  name: string;
  price: number;
  deposit: number;
  popular?: boolean;
  features: readonly string[];
}

export const PLANS: Plan[] = [
  { key: "starter", name: "Starter", price: 1500, deposit: 750, features: ["One-page website", "Your style, your photos", "Contact + WhatsApp button"] },
  { key: "business", name: "Business", price: 2900, deposit: 1450, popular: true, features: ["Full website like the demos", "Menu / products, gallery, hours, location", "Reservation or WhatsApp order"] },
  { key: "premium", name: "Premium", price: 4900, deposit: 2450, features: ["Everything in Business", "3 languages — EN / AR / FR", "Booking / order system", "Google Maps"] },
] as const;

export type PlanKey = "starter" | "business" | "premium";
