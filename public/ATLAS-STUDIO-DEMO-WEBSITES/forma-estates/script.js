/* ============ FORMA ESTATES — Flagship — script.js ============
   Trilingual (EN/FR/AR) — same pattern as Azur Hotel:
   lang switcher, data-i18n attributes, translations dictionary,
   localStorage key "forma-lang", RTL for Arabic.                */
"use strict";

/* ---------- Data: 10 properties — 8 for sale, 2 for rent ----------
   All original listings and prices preserved exactly; two new sale
   listings added (620,000 MAD apartment, 980,000 MAD house).
   Titles / locations / descriptions below are the English canonical
   text; French and Arabic live in I18N as propN_title/loc/desc.   */
const PROPERTIES = [
  {
    id: 1,
    title: "Modern Villa",
    location: "Fès · Route d'Imouzzer",
    city: "Fès",
    type: "Villa",
    status: "sale",
    price: 2450000,
    priceLabel: "2,450,000 MAD",
    beds: 4, baths: 3, area: 320,
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    desc: "A bright contemporary villa with a private pool, landscaped garden and double-height living room. Open-plan kitchen, master suite with dressing room, and a sunny terrace with Atlas views. Quiet residential street, 10 minutes from the city centre."
  },
  {
    id: 2,
    title: "Apartment Ville Nouvelle",
    location: "Fès · Ville Nouvelle",
    city: "Fès",
    type: "Apartment",
    status: "rent",
    price: 7500,
    priceLabel: "7,500 MAD / month",
    beds: 2, baths: 1, area: 85,
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    desc: "A light-filled two-bedroom apartment in the heart of Ville Nouvelle, fully furnished with a modern kitchen and a balcony overlooking the boulevard. Ideal for a couple or a young professional — cafés, tram and shops at the door."
  },
  {
    id: 3,
    title: "Riad Fès el Bali",
    location: "Fès · Fès el Bali, Medina",
    city: "Fès",
    type: "Riad",
    status: "sale",
    price: 1850000,
    priceLabel: "1,850,000 MAD",
    beds: 5, baths: 4, area: 280,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    desc: "An authentic restored riad in the old medina with a central patio, zellige fountain, carved cedar doors and five ensuite bedrooms across two floors. Rooftop terrace with panoramic views over the rooftops of Fès el Bali."
  },
  {
    id: 4,
    title: "Penthouse Casablanca",
    location: "Casablanca · Ain Diab, Corniche",
    city: "Casablanca",
    type: "Penthouse",
    status: "sale",
    price: 5600000,
    priceLabel: "5,600,000 MAD",
    beds: 4, baths: 4, area: 210,
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
    desc: "A spectacular top-floor penthouse on the Corniche with floor-to-ceiling glass, a wraparound terrace and direct ocean views. Four suites, designer kitchen, private lift access and two secure parking spaces."
  },
  {
    id: 5,
    title: "Family House",
    location: "Fès · Agdal",
    city: "Fès",
    type: "House",
    status: "sale",
    price: 1200000,
    priceLabel: "1,200,000 MAD",
    beds: 3, baths: 2, area: 180,
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
    desc: "A solid family house on a quiet Agdal street with a private garden, garage and a bright living room opening onto the patio. Three bedrooms upstairs, a home office downstairs, and schools and parks within walking distance."
  },
  {
    id: 6,
    title: "Studio Agdal",
    location: "Fès · Agdal, near university",
    city: "Fès",
    type: "Studio",
    status: "rent",
    price: 4200,
    priceLabel: "4,200 MAD / month",
    beds: 1, baths: 1, area: 42,
    img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
    desc: "A smart, fully furnished studio five minutes from the university — kitchenette, work desk, fast fibre and a sunny balcony. Perfect for a student or a young professional starting out in Fès."
  },
  {
    id: 7,
    title: "Luxury Villa",
    location: "Rabat · Souissi",
    city: "Rabat",
    type: "Villa",
    status: "sale",
    price: 3900000,
    priceLabel: "3,900,000 MAD",
    beds: 5, baths: 5, area: 410,
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80",
    desc: "A high-end villa in Souissi with a heated pool, home cinema, gym and landscaped garden of 800 m². Five suites, staff quarters, and a double garage. One of the finest addresses in Rabat."
  },
  {
    id: 8,
    title: "Townhouse",
    location: "Marrakech · Guéliz",
    city: "Marrakech",
    type: "Townhouse",
    status: "sale",
    price: 1650000,
    priceLabel: "1,650,000 MAD",
    beds: 3, baths: 2, area: 160,
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80",
    desc: "A charming two-storey townhouse in Guéliz with a private patio, open kitchen and a rooftop terrace made for Marrakech evenings. Three bedrooms, two bathrooms and a garage — walk to cafés, the Majorelle Garden and the medina."
  },
  {
    id: 9,
    title: "Apartment Centre-Ville",
    location: "Fès · Centre-Ville",
    city: "Fès",
    type: "Apartment",
    status: "sale",
    price: 620000,
    priceLabel: "620,000 MAD",
    beds: 2, baths: 1, area: 68,
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
    desc: "A bright, well-kept two-bedroom apartment in the city centre, with a fitted kitchen, a balcony over the boulevard and a secure building. An ideal first home or a solid rental investment, close to shops, cafés and the train station."
  },
  {
    id: 10,
    title: "Family House Agdal",
    location: "Rabat · Agdal",
    city: "Rabat",
    type: "House",
    status: "sale",
    price: 980000,
    priceLabel: "980,000 MAD",
    beds: 3, baths: 2, area: 150,
    img: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=1200&q=80",
    desc: "A comfortable three-bedroom family house in Agdal with a sunny garden, a garage and a living room that opens onto the patio. Quiet street, schools and the tram within walking distance — ready to move in."
  }
];

/* ---------- i18n ---------- */
const LANG_KEY = "forma-lang";
const LANGS = ["en", "fr", "ar"];
const RTL = { ar: true };

const I18N = {
  en: {
    title: "FORMA ESTATES — Find Your Perfect Home With Confidence",
    topbar_hours: "Mon–Sat · 9:00 – 19:00 · Fès · Casablanca · Rabat · Marrakech",
    nav_buy: "Buy", nav_rent: "Rent", nav_featured: "Featured", nav_sell: "Sell",
    nav_about: "About", nav_contact: "Contact", nav_browse: "Browse Homes",
    hero_eyebrow: "Real Estate · Morocco — Fès · Casablanca · Rabat · Marrakech",
    hero_title: "Find Your Perfect Home <em>With Confidence</em>",
    hero_sub: "Exceptional villas, riads, apartments and penthouses — hand-picked by local experts, transparent prices, and guidance from first visit to final signature.",
    search_intent: "Looking to", search_location: "Location", search_type: "Property type", search_price: "Max price",
    opt_buy_or_rent: "Buy or rent", opt_buy: "Buy", opt_rent: "Rent",
    opt_all_locations: "All locations", opt_all_types: "All types", opt_any_price: "Any price",
    up_to_1m: "Up to 1,000,000 MAD", up_to_2m: "Up to 2,000,000 MAD",
    up_to_3m: "Up to 3,000,000 MAD", up_to_6m: "Up to 6,000,000 MAD",
    search_btn: "Search Homes",
    stat_homes: "Homes sold", stat_happy: "Happy clients", stat_expertise: "Local expertise", stat_cities: "Cities covered",
    hero_stat_yrs: "12 yrs",
    feat_tag: "Property of the Week", feat_eyebrow: "Featured · Casablanca",
    feat_h2: "Penthouse on the <em>Corniche</em>",
    feat_desc: "A spectacular top-floor penthouse in Ain Diab with floor-to-ceiling glass, a wraparound terrace and direct ocean views. Four suites, a designer kitchen, private lift access and two secure parking spaces.",
    feat_bed: "Bedrooms", feat_bath: "Bathrooms", feat_area: "Living area", feat_park: "Parking spaces",
    feat_view: "View Full Details", feat_book: "Book a Viewing",
    feat_note: "Verified by our team · Title checked · Photos taken on site",
    list_eyebrow: "Featured Listings", list_h2: "Homes that feel like <em>yours</em>",
    list_sub: "Every property is visited, verified and photographed by our own team — no surprises on viewing day. Prices are real and published, from 620,000 MAD to 5,600,000 MAD.",
    pill_all: "All Homes", pill_sale: "For Sale", pill_rent: "For Rent",
    filter_ph: "Search by city or home…",
    sort_featured: "Sort: Featured", sort_low: "Price: Low to High", sort_high: "Price: High to Low",
    no_results: "No homes match your search yet — try widening the price or clearing a filter.",
    about_eyebrow: "Why Forma Estates", about_h2: "A boutique agency with <em>local roots</em>",
    about_sub: "Founded in Fès in 2013, Forma began with one belief: buying a home in Morocco should feel clear, honest and calm. Today our team of 14 local experts serves buyers, sellers and tenants across four cities.",
    badge_since: "Since 2013", badge_sub: "Fès · Morocco",
    step1_t: "We visit every home",
    step1_d: "No listing goes live before one of our experts has walked through it, checked the title and taken real photos.",
    step2_t: "Real prices, always",
    step2_d: "No “price on request”, no hidden fees. The price you see is the price the seller agreed — and we negotiate for you.",
    step3_t: "Guidance in your language",
    step3_d: "Paperwork, notary and financing explained in Arabic, French or English, from first visit to final signature.",
    step4_t: "After the keys",
    step4_d: "We stay in touch after you move in — trusted plumbers, cleaners and handymen, and honest advice whenever you need it.",
    gal_eyebrow: "Inside Our Homes", gal_h2: "Light, space and <em>craft</em>",
    gal_sub: "A look inside the homes we list — real rooms, real light. Tap any photo to view it larger.",
    gal_cap1: "Living Room · Fès", gal_cap2: "Kitchen · Casablanca", gal_cap3: "Lounge · Rabat",
    gal_cap4: "Garden Villa · Fès", gal_cap5: "Salon · Marrakech", gal_cap6: "Evening Villa · Rabat",
    gal_cap7: "Family Home · Fès", gal_cap8: "Sunlit Room · Casablanca",
    svc_eyebrow: "Our Services", svc_h2: "One team, from search to <em>signature</em>",
    svc1_t: "Buy a Home",
    svc1_d: "Curated shortlists, honest valuations and negotiation on your side — plus help with notary, financing and paperwork in Arabic, French or English.",
    svc1_link: "Browse homes for sale",
    svc2_t: "Sell Your Property",
    svc2_d: "Professional photos, a realistic market price and qualified buyers only. Most of our homes sell within 45 days of listing.",
    svc2_link: "Get a free valuation",
    svc3_t: "Rent With Ease",
    svc3_d: "Verified landlords, clear contracts and deposits handled transparently. Long-term family homes and short-term stays, furnished or unfurnished.",
    svc3_link: "See rentals",
    sell_eyebrow: "Sell With Forma", sell_h2: "What is your home <em>worth</em>?",
    sell_p: "Get a free, no-obligation valuation within 24 hours. Tell us about your property and a local expert will call you back with a realistic market price.",
    sell_li1: "✓ Free valuation, no obligation", sell_li2: "✓ Professional photos included",
    sell_li3: "✓ Average sale time: 45 days", sell_li4: "✓ Commission only when you sell",
    sell_stat_time: "Average sale time", sell_stat_homes: "Homes sold",
    val_h3: "Free Home Valuation",
    val_name: "Full name *", val_phone: "Phone *", val_email: "Email *",
    val_type: "Property type *", val_city: "City *", val_beds: "Bedrooms", val_price: "Expected price (MAD)",
    val_name_ph: "Your name", val_beds_ph: "e.g. 3", val_price_ph: "e.g. 1500000",
    opt_select_type: "Select type", opt_select_city: "Select city", opt_other: "Other",
    val_submit: "Get My Free Valuation",
    val_success: "✓ Thank you! Your valuation request has been received. A Forma Estates expert will contact you within 24 hours.",
    testi_eyebrow: "Testimonials", testi_h2: "What our clients <em>say</em>",
    testi1_q: "“Forma found us our villa in Fès in three weeks. The price was exactly as advertised, the paperwork was handled for us, and we never felt pushed. I recommend them to everyone.”",
    testi1_meta: "Bought a villa in Fès",
    testi2_q: "“As a first-time buyer in Casablanca, I had a hundred questions. My advisor answered every one, in English, and negotiated 150,000 MAD off the asking price.”",
    testi2_meta: "Bought a penthouse in Casablanca",
    testi3_q: "“We sold our riad through Forma in 38 days. The photos were beautiful, the valuation was honest, and the buyers were serious. Zero stress from start to finish.”",
    testi3_meta: "Sold a riad in Fès el Bali",
    contact_card_t: "Visit the office", contact_card_s: "Walk-ins welcome, Mon–Sat",
    contact_eyebrow: "Visit Us", contact_h2: "Come and talk <em>homes</em> over coffee",
    contact_p: "Our Fès office is in the Ville Nouvelle, five minutes from the train station. Prefer to start by phone or email? We answer within one working day.",
    addr_h: "Address", phone_h: "Phone", email_h: "Email", hours_h: "Hours",
    hours_text: "Mon–Sat · 9:00 – 19:00 · Sun closed",
    cb_h3: "Request a callback", cb_name: "Full name *", cb_phone: "Phone *",
    cb_submit: "Call Me Back", cb_success: "✓ Thank you! We will call you back within one working day.",
    foot_tagline: "Find your perfect home with confidence. Boutique real estate across Morocco — villas, riads, apartments and penthouses.",
    foot_explore: "Explore", foot_link_buy: "Buy a home", foot_link_rent: "Rent a home",
    foot_link_feat: "Featured property", foot_link_sell: "Sell your property",
    foot_link_gal: "Gallery", foot_link_testi: "Testimonials",
    foot_contact: "Contact", foot_news_h: "Stay in the loop",
    foot_news_p: "New listings every week, straight to your inbox.",
    news_ph: "Your email address", news_btn: "Subscribe", news_success: "✓ Thank you for subscribing!",
    foot_rights: "© 2026 Forma Estates. All rights reserved.", foot_legal: "Privacy · Terms · Cookies",
    enq_h: "Enquire about this home", enq_name: "Full name *", enq_email: "Email *",
    enq_phone: "Phone", enq_msg: "Message", enq_msg_ph: "I would like to arrange a viewing…",
    enq_submit: "Send Enquiry", enq_success: "✓ Thank you! Your enquiry has been sent. Our team will contact you shortly.",
    enq_default: "Hello, I am interested in the {title} ({location}). I would like to arrange a viewing.",
    spec_beds: "Bedrooms", spec_baths: "Bathrooms", spec_area: "Living area",
    spec_bed: "Bedroom", spec_bath: "Bathroom",
    card_beds: "Beds", card_baths: "Baths", card_view: "View details",
    card_bed: "Bed", card_bath: "Bath", sell_stat_45: "45 days",
    status_sale: "For Sale", status_rent: "For Rent", per_month: "/ month",
    results_one: "1 home found", results_many: "{n} homes found", results_zero: "0 homes found",
    err_name: "Please enter your full name.", err_email: "Please enter a valid email address.",
    err_phone: "Please enter a valid phone number.", err_type: "Please choose a property type.",
    err_city: "Please choose a city.",
    menu_open: "Open menu", menu_close: "Close menu",
    modal_close: "Close details", lb_title: "Photo viewer",
    lb_close: "Close photo viewer", lb_prev: "Previous photo", lb_next: "Next photo",
    type_Villa: "Villa", type_Apartment: "Apartment", type_Riad: "Riad", type_Penthouse: "Penthouse",
    type_House: "House", type_Studio: "Studio", type_Townhouse: "Townhouse",
    city_Fes: "Fès", city_Casablanca: "Casablanca", city_Rabat: "Rabat", city_Marrakech: "Marrakech",
    prop1_title: "Modern Villa", prop1_loc: "Fès · Route d'Imouzzer",
    prop1_desc: "A bright contemporary villa with a private pool, landscaped garden and double-height living room. Open-plan kitchen, master suite with dressing room, and a sunny terrace with Atlas views. Quiet residential street, 10 minutes from the city centre.",
    prop2_title: "Apartment Ville Nouvelle", prop2_loc: "Fès · Ville Nouvelle",
    prop2_desc: "A light-filled two-bedroom apartment in the heart of Ville Nouvelle, fully furnished with a modern kitchen and a balcony overlooking the boulevard. Ideal for a couple or a young professional — cafés, tram and shops at the door.",
    prop3_title: "Riad Fès el Bali", prop3_loc: "Fès · Fès el Bali, Medina",
    prop3_desc: "An authentic restored riad in the old medina with a central patio, zellige fountain, carved cedar doors and five ensuite bedrooms across two floors. Rooftop terrace with panoramic views over the rooftops of Fès el Bali.",
    prop4_title: "Penthouse Casablanca", prop4_loc: "Casablanca · Ain Diab, Corniche",
    prop4_desc: "A spectacular top-floor penthouse on the Corniche with floor-to-ceiling glass, a wraparound terrace and direct ocean views. Four suites, designer kitchen, private lift access and two secure parking spaces.",
    prop5_title: "Family House", prop5_loc: "Fès · Agdal",
    prop5_desc: "A solid family house on a quiet Agdal street with a private garden, garage and a bright living room opening onto the patio. Three bedrooms upstairs, a home office downstairs, and schools and parks within walking distance.",
    prop6_title: "Studio Agdal", prop6_loc: "Fès · Agdal, near university",
    prop6_desc: "A smart, fully furnished studio five minutes from the university — kitchenette, work desk, fast fibre and a sunny balcony. Perfect for a student or a young professional starting out in Fès.",
    prop7_title: "Luxury Villa", prop7_loc: "Rabat · Souissi",
    prop7_desc: "A high-end villa in Souissi with a heated pool, home cinema, gym and landscaped garden of 800 m². Five suites, staff quarters, and a double garage. One of the finest addresses in Rabat.",
    prop8_title: "Townhouse", prop8_loc: "Marrakech · Guéliz",
    prop8_desc: "A charming two-storey townhouse in Guéliz with a private patio, open kitchen and a rooftop terrace made for Marrakech evenings. Three bedrooms, two bathrooms and a garage — walk to cafés, the Majorelle Garden and the medina.",
    prop9_title: "Apartment Centre-Ville", prop9_loc: "Fès · Centre-Ville",
    prop9_desc: "A bright, well-kept two-bedroom apartment in the city centre, with a fitted kitchen, a balcony over the boulevard and a secure building. An ideal first home or a solid rental investment, close to shops, cafés and the train station.",
    prop10_title: "Family House Agdal", prop10_loc: "Rabat · Agdal",
    prop10_desc: "A comfortable three-bedroom family house in Agdal with a sunny garden, a garage and a living room that opens onto the patio. Quiet street, schools and the tram within walking distance — ready to move in."
  },
  fr: {
    title: "FORMA ESTATES — Trouvez votre maison idéale en toute confiance",
    topbar_hours: "Lun–Sam · 9h00 – 19h00 · Fès · Casablanca · Rabat · Marrakech",
    nav_buy: "Acheter", nav_rent: "Louer", nav_featured: "À la une", nav_sell: "Vendre",
    nav_about: "À propos", nav_contact: "Contact", nav_browse: "Voir les logements",
    hero_eyebrow: "Immobilier · Maroc — Fès · Casablanca · Rabat · Marrakech",
    hero_title: "Trouvez votre maison idéale <em>en toute confiance</em>",
    hero_sub: "Villas, riads, appartements et penthouses d'exception — sélectionnés par des experts locaux, prix transparents, et accompagnement de la première visite à la signature finale.",
    search_intent: "Vous cherchez à", search_location: "Lieu", search_type: "Type de bien", search_price: "Prix max",
    opt_buy_or_rent: "Acheter ou louer", opt_buy: "Acheter", opt_rent: "Louer",
    opt_all_locations: "Tous les lieux", opt_all_types: "Tous les types", opt_any_price: "Tous les prix",
    up_to_1m: "Jusqu'à 1,000,000 MAD", up_to_2m: "Jusqu'à 2,000,000 MAD",
    up_to_3m: "Jusqu'à 3,000,000 MAD", up_to_6m: "Jusqu'à 6,000,000 MAD",
    search_btn: "Rechercher un logement",
    stat_homes: "Logements vendus", stat_happy: "Clients satisfaits", stat_expertise: "Expertise locale", stat_cities: "Villes couvertes",
    hero_stat_yrs: "12 ans",
    feat_tag: "Bien de la semaine", feat_eyebrow: "À la une · Casablanca",
    feat_h2: "Penthouse sur la <em>Corniche</em>",
    feat_desc: "Un spectaculaire penthouse au dernier étage à Aïn Diab, avec baies vitrées du sol au plafond, terrasse enveloppante et vue directe sur l'océan. Quatre suites, cuisine design, ascenseur privatif et deux places de parking sécurisées.",
    feat_bed: "Chambres", feat_bath: "Salles de bain", feat_area: "Surface habitable", feat_park: "Places de parking",
    feat_view: "Voir les détails", feat_book: "Réserver une visite",
    feat_note: "Vérifié par notre équipe · Titre contrôlé · Photos prises sur place",
    list_eyebrow: "Annonces à la une", list_h2: "Des logements qui ont l'air <em>à vous</em>",
    list_sub: "Chaque bien est visité, vérifié et photographié par notre propre équipe — aucune surprise le jour de la visite. Les prix sont réels et publiés, de 620,000 MAD à 5,600,000 MAD.",
    pill_all: "Tous les logements", pill_sale: "À vendre", pill_rent: "À louer",
    filter_ph: "Rechercher par ville ou logement…",
    sort_featured: "Trier : À la une", sort_low: "Prix : croissant", sort_high: "Prix : décroissant",
    no_results: "Aucun logement ne correspond encore à votre recherche — essayez d'élargir le prix ou de retirer un filtre.",
    about_eyebrow: "Pourquoi Forma Estates", about_h2: "Une agence boutique aux <em>racines locales</em>",
    about_sub: "Fondée à Fès en 2013, Forma est née d'une conviction : acheter un logement au Maroc doit être clair, honnête et serein. Aujourd'hui, notre équipe de 14 experts locaux accompagne acheteurs, vendeurs et locataires dans quatre villes.",
    badge_since: "Depuis 2013", badge_sub: "Fès · Maroc",
    step1_t: "Nous visitons chaque logement",
    step1_d: "Aucune annonce n'est publiée avant qu'un de nos experts l'ait visitée, ait vérifié le titre et pris de vraies photos.",
    step2_t: "Des prix réels, toujours",
    step2_d: "Pas de « prix sur demande », pas de frais cachés. Le prix que vous voyez est celui accepté par le vendeur — et nous négocions pour vous.",
    step3_t: "Un accompagnement dans votre langue",
    step3_d: "Démarches, notaire et financement expliqués en arabe, en français ou en anglais, de la première visite à la signature finale.",
    step4_t: "Après les clés",
    step4_d: "Nous restons en contact après votre emménagement — plombiers, femmes de ménage et bricoleurs de confiance, et des conseils honnêtes quand vous en avez besoin.",
    gal_eyebrow: "Dans nos logements", gal_h2: "Lumière, espace et <em>savoir-faire</em>",
    gal_sub: "Un aperçu de l'intérieur des logements que nous proposons — de vraies pièces, une vraie lumière. Touchez une photo pour la voir en plus grand.",
    gal_cap1: "Salon · Fès", gal_cap2: "Cuisine · Casablanca", gal_cap3: "Salon · Rabat",
    gal_cap4: "Villa avec jardin · Fès", gal_cap5: "Salon · Marrakech", gal_cap6: "Villa du soir · Rabat",
    gal_cap7: "Maison familiale · Fès", gal_cap8: "Pièce ensoleillée · Casablanca",
    svc_eyebrow: "Nos services", svc_h2: "Une seule équipe, de la recherche à la <em>signature</em>",
    svc1_t: "Acheter un logement",
    svc1_d: "Sélections sur mesure, estimations honnêtes et négociation de votre côté — plus une aide pour le notaire, le financement et les démarches en arabe, en français ou en anglais.",
    svc1_link: "Voir les logements à vendre",
    svc2_t: "Vendre votre bien",
    svc2_d: "Photos professionnelles, prix de marché réaliste et acheteurs qualifiés uniquement. La plupart de nos logements se vendent dans les 45 jours suivant leur mise en vente.",
    svc2_link: "Obtenez une estimation gratuite",
    svc3_t: "Louer en toute simplicité",
    svc3_d: "Propriétaires vérifiés, contrats clairs et cautions gérées en toute transparence. Logements familiaux longue durée et séjours courte durée, meublés ou non meublés.",
    svc3_link: "Voir les locations",
    sell_eyebrow: "Vendre avec Forma", sell_h2: "Combien vaut votre <em>logement</em> ?",
    sell_p: "Obtenez une estimation gratuite et sans engagement sous 24 heures. Parlez-nous de votre bien et un expert local vous rappellera avec un prix de marché réaliste.",
    sell_li1: "✓ Estimation gratuite, sans engagement", sell_li2: "✓ Photos professionnelles incluses",
    sell_li3: "✓ Délai moyen de vente : 45 jours", sell_li4: "✓ Commission uniquement à la vente",
    sell_stat_time: "Délai moyen de vente", sell_stat_homes: "Logements vendus",
    val_h3: "Estimation gratuite de votre logement",
    val_name: "Nom complet *", val_phone: "Téléphone *", val_email: "E-mail *",
    val_type: "Type de bien *", val_city: "Ville *", val_beds: "Chambres", val_price: "Prix espéré (MAD)",
    val_name_ph: "Votre nom", val_beds_ph: "p. ex. 3", val_price_ph: "p. ex. 1500000",
    opt_select_type: "Sélectionner un type", opt_select_city: "Sélectionner une ville", opt_other: "Autre",
    val_submit: "Obtenir mon estimation gratuite",
    val_success: "✓ Merci ! Votre demande d'estimation a bien été reçue. Un expert de Forma Estates vous contactera sous 24 heures.",
    testi_eyebrow: "Témoignages", testi_h2: "Ce que disent nos <em>clients</em>",
    testi1_q: "« Forma nous a trouvé notre villa à Fès en trois semaines. Le prix était exactement celui annoncé, les démarches ont été prises en charge pour nous, et nous ne nous sommes jamais sentis pressés. Je les recommande à tout le monde. »",
    testi1_meta: "A acheté une villa à Fès",
    testi2_q: "« En tant que primo-accédant à Casablanca, j'avais une centaine de questions. Mon conseiller a répondu à chacune, en anglais, et a négocié 150 000 MAD de réduction sur le prix demandé. »",
    testi2_meta: "A acheté un penthouse à Casablanca",
    testi3_q: "« Nous avons vendu notre riad via Forma en 38 jours. Les photos étaient magnifiques, l'estimation était honnête et les acheteurs étaient sérieux. Zéro stress du début à la fin. »",
    testi3_meta: "A vendu un riad à Fès el Bali",
    contact_card_t: "Visitez le bureau", contact_card_s: "Entrée libre, lun–sam",
    contact_eyebrow: "Venez nous voir", contact_h2: "Venez parler <em>logement</em> autour d'un café",
    contact_p: "Notre bureau de Fès se trouve dans la Ville Nouvelle, à cinq minutes de la gare. Vous préférez commencer par téléphone ou par e-mail ? Nous répondons sous un jour ouvré.",
    addr_h: "Adresse", phone_h: "Téléphone", email_h: "E-mail", hours_h: "Horaires",
    hours_text: "Lun–Sam · 9h00 – 19h00 · Dim fermé",
    cb_h3: "Demander un rappel", cb_name: "Nom complet *", cb_phone: "Téléphone *",
    cb_submit: "Rappelez-moi", cb_success: "✓ Merci ! Nous vous rappellerons sous un jour ouvré.",
    foot_tagline: "Trouvez votre maison idéale en toute confiance. Immobilier boutique à travers le Maroc — villas, riads, appartements et penthouses.",
    foot_explore: "Explorer", foot_link_buy: "Acheter un logement", foot_link_rent: "Louer un logement",
    foot_link_feat: "Bien à la une", foot_link_sell: "Vendre votre bien",
    foot_link_gal: "Galerie", foot_link_testi: "Témoignages",
    foot_contact: "Contact", foot_news_h: "Restez informé",
    foot_news_p: "De nouvelles annonces chaque semaine, directement dans votre boîte de réception.",
    news_ph: "Votre adresse e-mail", news_btn: "S'abonner", news_success: "✓ Merci de votre inscription !",
    foot_rights: "© 2026 Forma Estates. Tous droits réservés.", foot_legal: "Confidentialité · CGU · Cookies",
    enq_h: "Se renseigner sur ce logement", enq_name: "Nom complet *", enq_email: "E-mail *",
    enq_phone: "Téléphone", enq_msg: "Message", enq_msg_ph: "Je souhaite organiser une visite…",
    enq_submit: "Envoyer ma demande", enq_success: "✓ Merci ! Votre demande a bien été envoyée. Notre équipe vous contactera très vite.",
    enq_default: "Bonjour, le {title} ({location}) m'intéresse. Je souhaite organiser une visite.",
    spec_beds: "Chambres", spec_baths: "Salles de bain", spec_area: "Surface habitable",
    spec_bed: "Chambre", spec_bath: "Salle de bain",
    card_beds: "Chambres", card_baths: "Salles de bain", card_view: "Voir les détails",
    card_bed: "Chambre", card_bath: "Salle de bain", sell_stat_45: "45 jours",
    status_sale: "À vendre", status_rent: "À louer", per_month: "/ mois",
    results_one: "1 logement trouvé", results_many: "{n} logements trouvés", results_zero: "0 logement trouvé",
    err_name: "Veuillez saisir votre nom complet.", err_email: "Veuillez saisir une adresse e-mail valide.",
    err_phone: "Veuillez saisir un numéro de téléphone valide.", err_type: "Veuillez choisir un type de bien.",
    err_city: "Veuillez choisir une ville.",
    menu_open: "Ouvrir le menu", menu_close: "Fermer le menu",
    modal_close: "Fermer les détails", lb_title: "Visionneuse de photos",
    lb_close: "Fermer la visionneuse", lb_prev: "Photo précédente", lb_next: "Photo suivante",
    type_Villa: "Villa", type_Apartment: "Appartement", type_Riad: "Riad", type_Penthouse: "Penthouse",
    type_House: "Maison", type_Studio: "Studio", type_Townhouse: "Maison de ville",
    city_Fes: "Fès", city_Casablanca: "Casablanca", city_Rabat: "Rabat", city_Marrakech: "Marrakech",
    prop1_title: "Villa moderne", prop1_loc: "Fès · Route d'Imouzzer",
    prop1_desc: "Une villa contemporaine et lumineuse avec piscine privée, jardin paysager et salon double hauteur. Cuisine ouverte, suite parentale avec dressing et terrasse ensoleillée avec vue sur l'Atlas. Rue résidentielle calme, à 10 minutes du centre-ville.",
    prop2_title: "Appartement Ville Nouvelle", prop2_loc: "Fès · Ville Nouvelle",
    prop2_desc: "Un appartement deux chambres lumineux au cœur de la Ville Nouvelle, entièrement meublé, avec cuisine moderne et balcon donnant sur le boulevard. Idéal pour un couple ou un jeune actif — cafés, tram et commerces à deux pas.",
    prop3_title: "Riad Fès el Bali", prop3_loc: "Fès · Fès el Bali, Médina",
    prop3_desc: "Un riad authentique restauré dans l'ancienne médina, avec patio central, fontaine en zellige, portes en cèdre sculpté et cinq chambres avec salle de bain sur deux étages. Terrasse sur le toit avec vue panoramique sur les toits de Fès el Bali.",
    prop4_title: "Penthouse Casablanca", prop4_loc: "Casablanca · Aïn Diab, Corniche",
    prop4_desc: "Un spectaculaire penthouse au dernier étage sur la Corniche, avec baies vitrées du sol au plafond, terrasse enveloppante et vue directe sur l'océan. Quatre suites, cuisine design, ascenseur privatif et deux places de parking sécurisées.",
    prop5_title: "Maison familiale", prop5_loc: "Fès · Agdal",
    prop5_desc: "Une maison familiale solide dans une rue calme d'Agdal, avec jardin privé, garage et salon lumineux ouvert sur le patio. Trois chambres à l'étage, un bureau à domicile au rez-de-chaussée, et écoles et parcs à distance de marche.",
    prop6_title: "Studio Agdal", prop6_loc: "Fès · Agdal, près de l'université",
    prop6_desc: "Un studio malin et entièrement meublé à cinq minutes de l'université — kitchenette, bureau de travail, fibre rapide et balcon ensoleillé. Parfait pour un étudiant ou un jeune actif qui débute à Fès.",
    prop7_title: "Villa de luxe", prop7_loc: "Rabat · Souissi",
    prop7_desc: "Une villa haut de gamme à Souissi avec piscine chauffée, salle de cinéma, salle de sport et jardin paysager de 800 m². Cinq suites, logements de service et double garage. L'une des plus belles adresses de Rabat.",
    prop8_title: "Maison de ville", prop8_loc: "Marrakech · Guéliz",
    prop8_desc: "Une charmante maison de ville sur deux étages à Guéliz, avec patio privé, cuisine ouverte et terrasse sur le toit faite pour les soirées de Marrakech. Trois chambres, deux salles de bain et un garage — à pied des cafés, du jardin Majorelle et de la médina.",
    prop9_title: "Appartement Centre-Ville", prop9_loc: "Fès · Centre-Ville",
    prop9_desc: "Un appartement deux chambres lumineux et bien entretenu au centre-ville, avec cuisine équipée, balcon sur le boulevard et immeuble sécurisé. Un premier logement idéal ou un solide investissement locatif, proche des commerces, des cafés et de la gare.",
    prop10_title: "Maison familiale Agdal", prop10_loc: "Rabat · Agdal",
    prop10_desc: "Une maison familiale confortable de trois chambres à Agdal, avec jardin ensoleillé, garage et salon qui s'ouvre sur le patio. Rue calme, écoles et tram à distance de marche — prête à emménager."
  },
  ar: {
    title: "فورما إستيتس — اعثر على منزلك المثالي بكل ثقة",
    topbar_hours: "الاثنين–السبت · \u20669:00 – 19:00\u2069 · فاس · الدار البيضاء · الرباط · مراكش",
    nav_buy: "شراء", nav_rent: "استئجار", nav_featured: "المميز", nav_sell: "بيع",
    nav_about: "من نحن", nav_contact: "اتصل بنا", nav_browse: "تصفح المنازل",
    hero_eyebrow: "عقارات · المغرب — فاس · الدار البيضاء · الرباط · مراكش",
    hero_title: "اعثر على منزلك المثالي <em>بكل ثقة</em>",
    hero_sub: "فيلات ورياضات وشقق وبنتهاوس استثنائية — مختارة بعناية من خبراء محليين، بأسعار شفافة، ومرافقة من أول زيارة إلى التوقيع النهائي.",
    search_intent: "تبحث عن", search_location: "الموقع", search_type: "نوع العقار", search_price: "أقصى سعر",
    opt_buy_or_rent: "شراء أو استئجار", opt_buy: "شراء", opt_rent: "استئجار",
    opt_all_locations: "جميع المواقع", opt_all_types: "جميع الأنواع", opt_any_price: "أي سعر",
    up_to_1m: "حتى \u20661,000,000 MAD\u2069", up_to_2m: "حتى \u20662,000,000 MAD\u2069",
    up_to_3m: "حتى \u20663,000,000 MAD\u2069", up_to_6m: "حتى \u20666,000,000 MAD\u2069",
    search_btn: "ابحث عن منزل",
    stat_homes: "منازل مُباعة", stat_happy: "عملاء سعداء", stat_expertise: "خبرة محلية", stat_cities: "مدن مغطاة",
    hero_stat_yrs: "12 سنة",
    feat_tag: "عقار الأسبوع", feat_eyebrow: "مميز · الدار البيضاء",
    feat_h2: "بنتهاوس على <em>الكورنيش</em>",
    feat_desc: "بنتهاوس استثنائي في الطابق الأخير في عين الدياب، بزجاج من الأرض إلى السقف وشرفة ملتفة وإطلالة مباشرة على المحيط. أربع أجنحة ومطبخ عصري ومصعد خاص وموقفا سيارة آمنان.",
    feat_bed: "غرف نوم", feat_bath: "حمّامات", feat_area: "مساحة المعيشة", feat_park: "مواقف سيارات",
    feat_view: "عرض التفاصيل الكاملة", feat_book: "احجز معاينة",
    feat_note: "تم التحقق منه من فريقنا · تم فحص الملكية · صور ملتقطة في الموقع",
    list_eyebrow: "إعلانات مميزة", list_h2: "منازل تبدو <em>لك</em>",
    list_sub: "كل عقار تتم زيارته والتحقق منه وتصويره من فريقنا — لا مفاجآت يوم المعاينة. الأسعار حقيقية ومنشورة، من \u2066620,000 MAD\u2069 إلى \u20665,600,000 MAD\u2069.",
    pill_all: "جميع المنازل", pill_sale: "للبيع", pill_rent: "للإيجار",
    filter_ph: "ابحث حسب المدينة أو المنزل…",
    sort_featured: "ترتيب: المميز", sort_low: "السعر: من الأقل إلى الأعلى", sort_high: "السعر: من الأعلى إلى الأقل",
    no_results: "لا توجد منازل تطابق بحثك بعد — جرّب توسيع السعر أو إزالة عامل تصفية.",
    about_eyebrow: "لماذا فورما إستيتس", about_h2: "وكالة بوتيك <em>بجذور محلية</em>",
    about_sub: "تأسست فورما في فاس عام 2013، انطلاقًا من قناعة واحدة: شراء منزل في المغرب يجب أن يكون واضحًا وصادقًا وهادئًا. واليوم، يخدم فريقنا المكوّن من 14 خبيرًا محليًا المشترين والبائعين والمستأجرين في أربع مدن.",
    badge_since: "منذ 2013", badge_sub: "فاس · المغرب",
    step1_t: "نزور كل منزل",
    step1_d: "لا يُنشر أي إعلان قبل أن يزوره أحد خبرائنا، ويتحقق من الملكية، ويلتقط صورًا حقيقية.",
    step2_t: "أسعار حقيقية، دائمًا",
    step2_d: "لا «سعر عند الطلب»، ولا رسوم خفية. السعر الذي تراه هو السعر الذي وافق عليه البائع — ونحن نتفاوض لصالحك.",
    step3_t: "مرافقة بلغتك",
    step3_d: "الأوراق والتوثيق والتمويل مشروحة بالعربية أو الفرنسية أو الإنجليزية، من أول زيارة إلى التوقيع النهائي.",
    step4_t: "بعد تسليم المفاتيح",
    step4_d: "نبقى على تواصل بعد انتقالك — سباكون وعاملات نظافة وحرفيون موثوقون، ونصائح صادقة كلما احتجتها.",
    gal_eyebrow: "داخل منازلنا", gal_h2: "ضوء ومساحة <em>وحِرفة</em>",
    gal_sub: "نظرة داخل المنازل التي نعرضها — غرف حقيقية وضوء حقيقي. المس أي صورة لعرضها بحجم أكبر.",
    gal_cap1: "غرفة المعيشة · فاس", gal_cap2: "المطبخ · الدار البيضاء", gal_cap3: "الصالة · الرباط",
    gal_cap4: "فيلا بحديقة · فاس", gal_cap5: "الصالون · مراكش", gal_cap6: "فيلا المساء · الرباط",
    gal_cap7: "منزل عائلي · فاس", gal_cap8: "غرفة مشمسة · الدار البيضاء",
    svc_eyebrow: "خدماتنا", svc_h2: "فريق واحد، من البحث إلى <em>التوقيع</em>",
    svc1_t: "شراء منزل",
    svc1_d: "قوائم مختارة بعناية، وتقييمات صادقة، وتفاوض لصالحك — إضافة إلى المساعدة في التوثيق والتمويل والأوراق بالعربية أو الفرنسية أو الإنجليزية.",
    svc1_link: "تصفح المنازل المعروضة للبيع",
    svc2_t: "بيع عقارك",
    svc2_d: "صور احترافية، وسعر سوق واقعي، ومشترون مؤهلون فقط. تُباع معظم منازلنا خلال 45 يومًا من عرضها.",
    svc2_link: "احصل على تقييم مجاني",
    svc3_t: "استئجار بسهولة",
    svc3_d: "ملّاك موثوقون، وعقود واضحة، وودائع تُدار بشفافية. منازل عائلية طويلة الأمد وإقامات قصيرة، مفروشة أو غير مفروشة.",
    svc3_link: "شاهد الإيجارات",
    sell_eyebrow: "بِع مع فورما", sell_h2: "كم تبلغ قيمة <em>منزلك</em>؟",
    sell_p: "احصل على تقييم مجاني وبدون التزام خلال 24 ساعة. أخبرنا عن عقارك وسيتصل بك خبير محلي بسعر سوق واقعي.",
    sell_li1: "✓ تقييم مجاني، بدون التزام", sell_li2: "✓ صور احترافية مشمولة",
    sell_li3: "✓ متوسط مدة البيع: 45 يومًا", sell_li4: "✓ العمولة فقط عند البيع",
    sell_stat_time: "متوسط مدة البيع", sell_stat_homes: "منازل مُباعة",
    val_h3: "تقييم مجاني لمنزلك",
    val_name: "الاسم الكامل *", val_phone: "الهاتف *", val_email: "البريد الإلكتروني *",
    val_type: "نوع العقار *", val_city: "المدينة *", val_beds: "غرف النوم", val_price: "السعر المتوقع (درهم)",
    val_name_ph: "اسمك", val_beds_ph: "مثال: 3", val_price_ph: "مثال: 1500000",
    opt_select_type: "اختر النوع", opt_select_city: "اختر المدينة", opt_other: "أخرى",
    val_submit: "احصل على تقييمي المجاني",
    val_success: "✓ شكرًا لك! تم استلام طلب التقييم الخاص بك. سيتصل بك خبير من فورما إستيتس خلال 24 ساعة.",
    testi_eyebrow: "آراء العملاء", testi_h2: "ماذا يقول <em>عملاؤنا</em>",
    testi1_q: "«وجدت لنا فورما فيلتنا في فاس في ثلاثة أسابيع. كان السعر مطابقًا تمامًا للمعلن، وتم التعامل مع الأوراق نيابة عنا، ولم نشعر أبدًا بأي ضغط. أوصي بهم للجميع.»",
    testi1_meta: "اشترت فيلا في فاس",
    testi2_q: "«كمشترٍ لأول مرة في الدار البيضاء، كانت لدي مئة سؤال. أجاب مستشاري عن كل واحد منها، باللغة الإنجليزية، وتفاوض على تخفيض 150,000 درهم من السعر المطلوب.»",
    testi2_meta: "اشترى بنتهاوس في الدار البيضاء",
    testi3_q: "«بعنا رياضنا عبر فورما في 38 يومًا. كانت الصور جميلة، والتقييم صادقًا، والمشترون جادين. صفر توتر من البداية إلى النهاية.»",
    testi3_meta: "باعا رياضًا في فاس البالي",
    contact_card_t: "زوروا المكتب", contact_card_s: "الدخول مرحب به، الاثنين–السبت",
    contact_eyebrow: "زورونا", contact_h2: "تعال وتحدث عن <em>المنازل</em> مع فنجان قهوة",
    contact_p: "يقع مكتبنا في فاس في المدينة الجديدة، على بُعد خمس دقائق من محطة القطار. تفضل أن تبدأ بالهاتف أو البريد الإلكتروني؟ نرد خلال يوم عمل واحد.",
    addr_h: "العنوان", phone_h: "الهاتف", email_h: "البريد الإلكتروني", hours_h: "أوقات العمل",
    hours_text: "الاثنين–السبت · \u20669:00 – 19:00\u2069 · الأحد مغلق",
    cb_h3: "اطلب معاودة الاتصال", cb_name: "الاسم الكامل *", cb_phone: "الهاتف *",
    cb_submit: "اتصل بي", cb_success: "✓ شكرًا لك! سنتصل بك خلال يوم عمل واحد.",
    foot_tagline: "اعثر على منزلك المثالي بكل ثقة. عقارات بوتيك في جميع أنحاء المغرب — فيلات ورياضات وشقق وبنتهاوس.",
    foot_explore: "اكتشف", foot_link_buy: "شراء منزل", foot_link_rent: "استئجار منزل",
    foot_link_feat: "العقار المميز", foot_link_sell: "بيع عقارك",
    foot_link_gal: "المعرض", foot_link_testi: "آراء العملاء",
    foot_contact: "اتصل بنا", foot_news_h: "ابقَ على اطلاع",
    foot_news_p: "إعلانات جديدة كل أسبوع، مباشرة إلى بريدك.",
    news_ph: "عنوان بريدك الإلكتروني", news_btn: "اشترك", news_success: "✓ شكرًا لاشتراكك!",
    foot_rights: "© 2026 فورما إستيتس. جميع الحقوق محفوظة.", foot_legal: "الخصوصية · الشروط · ملفات تعريف الارتباط",
    enq_h: "استفسر عن هذا المنزل", enq_name: "الاسم الكامل *", enq_email: "البريد الإلكتروني *",
    enq_phone: "الهاتف", enq_msg: "الرسالة", enq_msg_ph: "أود ترتيب معاينة…",
    enq_submit: "أرسل الاستفسار", enq_success: "✓ شكرًا لك! تم إرسال استفسارك. سيتصل بك فريقنا قريبًا.",
    enq_default: "مرحبًا، أنا مهتم بـ {title} ({location}). أود ترتيب معاينة.",
    spec_beds: "غرف نوم", spec_baths: "حمّامات", spec_area: "مساحة المعيشة",
    spec_bed: "غرفة نوم", spec_bath: "حمّام",
    card_beds: "غرف نوم", card_baths: "حمّامات", card_view: "عرض التفاصيل",
    card_bed: "غرفة نوم", card_bath: "حمّام", sell_stat_45: "45 يومًا",
    status_sale: "للبيع", status_rent: "للإيجار", per_month: "/ شهريًا",
    results_one: "تم العثور على منزل واحد", results_many: "تم العثور على {n} منازل", results_zero: "لم يتم العثور على أي منزل",
    err_name: "يرجى إدخال اسمك الكامل.", err_email: "يرجى إدخال بريد إلكتروني صحيح.",
    err_phone: "يرجى إدخال رقم هاتف صحيح.", err_type: "يرجى اختيار نوع العقار.",
    err_city: "يرجى اختيار مدينة.",
    menu_open: "فتح القائمة", menu_close: "إغلاق القائمة",
    modal_close: "إغلاق التفاصيل", lb_title: "عارض الصور",
    lb_close: "إغلاق عارض الصور", lb_prev: "الصورة السابقة", lb_next: "الصورة التالية",
    type_Villa: "فيلا", type_Apartment: "شقة", type_Riad: "رياض", type_Penthouse: "بنتهاوس",
    type_House: "منزل", type_Studio: "استوديو", type_Townhouse: "تاونهاوس",
    city_Fes: "فاس", city_Casablanca: "الدار البيضاء", city_Rabat: "الرباط", city_Marrakech: "مراكش",
    prop1_title: "فيلا عصرية", prop1_loc: "فاس · طريق إيموزار",
    prop1_desc: "فيلا عصرية مشرقة مع مسبح خاص وحديقة منسقة وصالون بارتفاع مزدوج. مطبخ مفتوح، وجناح رئيسي مع غرفة ملابس، وشرفة مشمسة بإطلالة على الأطلس. شارع سكني هادئ، على بُعد 10 دقائق من وسط المدينة.",
    prop2_title: "شقة المدينة الجديدة", prop2_loc: "فاس · المدينة الجديدة",
    prop2_desc: "شقة مشرقة بغرفتي نوم في قلب المدينة الجديدة، مفروشة بالكامل مع مطبخ عصري وشرفة تطل على الشارع الرئيسي. مثالية لزوجين أو لشاب عامل — المقاهي والترام والمتاجر على الباب.",
    prop3_title: "رياض فاس البالي", prop3_loc: "فاس · فاس البالي، المدينة القديمة",
    prop3_desc: "رياض أصيل مُرمَّم في المدينة القديمة، مع فناء مركزي ونافورة زليج وأبواب أرز منحوتة وخمس غرف نوم مع حمامات على طابقين. سطح بإطلالة بانورامية على أسطح فاس البالي.",
    prop4_title: "بنتهاوس الدار البيضاء", prop4_loc: "الدار البيضاء · عين الدياب، الكورنيش",
    prop4_desc: "بنتهاوس استثنائي في الطابق الأخير على الكورنيش، بزجاج من الأرض إلى السقف وشرفة ملتفة وإطلالة مباشرة على المحيط. أربع أجنحة ومطبخ عصري ومصعد خاص وموقفا سيارة آمنان.",
    prop5_title: "منزل عائلي", prop5_loc: "فاس · أكدال",
    prop5_desc: "منزل عائلي متين في شارع هادئ بأكدال، مع حديقة خاصة ومرآب وصالون مشرق يفتح على الفناء. ثلاث غرف نوم في الطابق العلوي، ومكتب منزلي في الطابق الأرضي، ومدارس وحدائق على مسافة قريبة سيرًا على الأقدام.",
    prop6_title: "استوديو أكدال", prop6_loc: "فاس · أكدال، قرب الجامعة",
    prop6_desc: "استوديو ذكي ومفروش بالكامل على بُعد خمس دقائق من الجامعة — مطبخ صغير ومكتب عمل وألياف سريعة وشرفة مشمسة. مثالي لطالب أو شاب عامل يبدأ حياته في فاس.",
    prop7_title: "فيلا فاخرة", prop7_loc: "الرباط · السويسي",
    prop7_desc: "فيلا راقية في السويسي مع مسبح مُدفَّأ وسينما منزلية وصالة رياضية وحديقة منسقة بمساحة 800 م². خمس أجنحة ومساكن للخدم ومرآب مزدوج. من أرقى العناوين في الرباط.",
    prop8_title: "تاونهاوس", prop8_loc: "مراكش · كيليز",
    prop8_desc: "تاونهاوس ساحر من طابقين في كيليز، مع فناء خاص ومطبخ مفتوح وسطح مُعدّ لأمسيات مراكش. ثلاث غرف نوم وحمّامان ومرآب — على مسافة قريبة سيرًا من المقاهي وحديقة ماجوريل والمدينة القديمة.",
    prop9_title: "شقة وسط المدينة", prop9_loc: "فاس · وسط المدينة",
    prop9_desc: "شقة مشرقة ومُعتنى بها جيدًا بغرفتي نوم في وسط المدينة، مع مطبخ مجهز وشرفة تطل على الشارع الرئيسي ومبنى آمن. منزل أول مثالي أو استثمار إيجاري متين، قريب من المتاجر والمقاهي ومحطة القطار.",
    prop10_title: "منزل عائلي أكدال", prop10_loc: "الرباط · أكدال",
    prop10_desc: "منزل عائلي مريح بثلاث غرف نوم في أكدال، مع حديقة مشمسة ومرآب وصالون يفتح على الفناء. شارع هادئ، ومدارس وترام على مسافة قريبة سيرًا — جاهز للسكن."
  }
};

let currentLang = "en";
try {
  const saved = window.localStorage.getItem(LANG_KEY);
  if (saved && LANGS.indexOf(saved) !== -1) currentLang = saved;
} catch (e) { /* storage unavailable: stay on English */ }

function t(key) {
  const dict = I18N[currentLang] || I18N.en;
  return (dict[key] !== undefined) ? dict[key] : I18N.en[key];
}

function propTitle(p) { return t("prop" + p.id + "_title"); }
function propLoc(p) { return t("prop" + p.id + "_loc"); }
function propDesc(p) { return t("prop" + p.id + "_desc"); }
function typeName(type) { return t("type_" + type); }
function cityName(city) {
  if (city === "Fès") return t("city_Fes");
  if (city === "Casablanca") return t("city_Casablanca");
  if (city === "Rabat") return t("city_Rabat");
  if (city === "Marrakech") return t("city_Marrakech");
  return city;
}

function resultsCount(n) {
  if (n === 0) return t("results_zero");
  if (n === 1) return t("results_one");
  if (currentLang === "ar" && n === 2) return "تم العثور على منزلين";
  if (currentLang === "ar" && n >= 3 && n <= 10) return "تم العثور على " + n + " منازل";
  if (currentLang === "ar") return "تم العثور على " + n + " منزلًا";
  return t("results_many").replace("{n}", String(n));
}

/* ---------- Language switching ---------- */
const TYPES = ["Villa", "Apartment", "Riad", "Penthouse", "House", "Studio", "Townhouse"];
const CITIES = ["Fès", "Casablanca", "Rabat", "Marrakech"];

function buildOptions(select, options, keepValue) {
  const prev = keepValue !== undefined ? keepValue : select.value;
  select.innerHTML = "";
  options.forEach(function (opt) {
    const o = document.createElement("option");
    o.value = opt.value;
    o.textContent = opt.label;
    select.appendChild(o);
  });
  select.value = prev;
  if (select.value === "" && prev !== "") select.value = options.length ? options[0].value : "";
}

function buildSelects() {
  buildOptions(document.getElementById("search-intent"), [
    { value: "all", label: t("opt_buy_or_rent") },
    { value: "sale", label: t("opt_buy") },
    { value: "rent", label: t("opt_rent") }
  ]);
  buildOptions(document.getElementById("search-location"), [
    { value: "", label: t("opt_all_locations") }
  ].concat(CITIES.map(function (c) { return { value: c, label: cityName(c) }; })));
  buildOptions(document.getElementById("search-type"), [
    { value: "", label: t("opt_all_types") }
  ].concat(TYPES.map(function (ty) { return { value: ty, label: typeName(ty) }; })));
  buildOptions(document.getElementById("search-price"), [
    { value: "", label: t("opt_any_price") },
    { value: "1000000", label: t("up_to_1m") },
    { value: "2000000", label: t("up_to_2m") },
    { value: "3000000", label: t("up_to_3m") },
    { value: "6000000", label: t("up_to_6m") }
  ]);
  buildOptions(document.getElementById("filter-type"), [
    { value: "", label: t("opt_all_types") }
  ].concat(TYPES.map(function (ty) { return { value: ty, label: typeName(ty) }; })));
  buildOptions(document.getElementById("filter-sort"), [
    { value: "", label: t("sort_featured") },
    { value: "low", label: t("sort_low") },
    { value: "high", label: t("sort_high") }
  ]);
  buildOptions(document.getElementById("val-type"), [
    { value: "", label: t("opt_select_type") }
  ].concat(TYPES.map(function (ty) { return { value: ty, label: typeName(ty) }; })));
  buildOptions(document.getElementById("val-city"), [
    { value: "", label: t("opt_select_city") }
  ].concat(CITIES.map(function (c) { return { value: c, label: cityName(c) }; }))
    .concat([{ value: "Other", label: t("opt_other") }]));
}

function applyLang(lang) {
  if (LANGS.indexOf(lang) === -1) lang = "en";
  currentLang = lang;
  try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }

  document.documentElement.lang = lang;
  document.documentElement.dir = RTL[lang] ? "rtl" : "ltr";
  document.title = t("title");

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const val = t(el.getAttribute("data-i18n"));
    if (val === undefined) return;
    el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
    const val = t(el.getAttribute("data-i18n-html"));
    if (val !== undefined) el.innerHTML = val;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
    const val = t(el.getAttribute("data-i18n-ph"));
    if (val !== undefined) el.setAttribute("placeholder", val);
  });

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    const langCode = langToggle.querySelector(".lang-code");
    if (langCode) langCode.textContent = lang.toUpperCase();
  }
  document.querySelectorAll(".lang-option").forEach(function (btn) {
    const active = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  const hamburger = document.getElementById("hamburger");
  if (hamburger) {
    hamburger.setAttribute("aria-label",
      hamburger.classList.contains("open") ? t("menu_close") : t("menu_open"));
  }
  const modalClose = document.getElementById("modal-close");
  if (modalClose) modalClose.setAttribute("aria-label", t("modal_close"));
  const lightbox = document.getElementById("lightbox");
  if (lightbox) lightbox.setAttribute("aria-label", t("lb_title"));
  const lbClose = document.getElementById("lightbox-close");
  if (lbClose) lbClose.setAttribute("aria-label", t("lb_close"));
  const lbPrev = document.getElementById("lightbox-prev");
  if (lbPrev) lbPrev.setAttribute("aria-label", t("lb_prev"));
  const lbNext = document.getElementById("lightbox-next");
  if (lbNext) lbNext.setAttribute("aria-label", t("lb_next"));

  buildSelects();
  renderListings();
  if (currentProperty) refreshModal(currentProperty);
  if (!lightbox.classList.contains("hidden")) {
    const item = galleryItems[lightboxIndex];
    document.getElementById("lightbox-caption").textContent =
      item.querySelector("span").textContent + "  ·  " + money((lightboxIndex + 1) + " / " + galleryItems.length);
  }
}

/* ---------- Language dropdown (toggle + outside click + Escape) ---------- */
const langSwitch = document.getElementById("langSwitch");
const langToggle = document.getElementById("langToggle");
function closeLangMenu() {
  if (!langSwitch) return;
  langSwitch.classList.remove("open");
  if (langToggle) langToggle.setAttribute("aria-expanded", "false");
}
if (langToggle) {
  langToggle.addEventListener("click", function () {
    const open = langSwitch.classList.toggle("open");
    langToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}
document.querySelectorAll(".lang-option").forEach(function (btn) {
  btn.addEventListener("click", function () {
    applyLang(btn.getAttribute("data-lang"));
    closeLangMenu();
  });
});
document.addEventListener("click", function (e) {
  if (langSwitch && !langSwitch.contains(e.target)) closeLangMenu();
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeLangMenu();
});

/* ---------- State ---------- */
const state = {
  status: "all",      // all | sale | rent
  type: "",           // property type
  sort: "",           // "" | low | high
  text: "",           // location / title search text
  maxPrice: null      // from hero search
};

/* ---------- Helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const grid = $("#listings-grid");
const countEl = $("#results-count");
const noResultsEl = $("#no-results");

/* LRI/PDI isolates keep a Latin "N MAD" / "N m²" / "N / M" token together
   inside RTL text (Amara uses the same pattern). Invisible in EN/FR. */
function money(s) { return "\u2066" + s + "\u2069"; }
function countWord(n, one, many) { return n === 1 ? one : many; }

function formatPrice(p) {
  if (p.status === "rent") return money(p.priceLabel.replace(" / month", "")) + " <small>" + t("per_month") + "</small>";
  return money(p.priceLabel);
}

function statusLabel(p) {
  return p.status === "sale" ? t("status_sale") : t("status_rent");
}

/* ---------- Render listings ---------- */
function getFiltered() {
  let list = PROPERTIES.filter((p) => {
    if (state.status !== "all" && p.status !== state.status) return false;
    if (state.type && p.type !== state.type) return false;
    if (state.text) {
      const q = state.text.toLowerCase();
      const hay = (p.location + " " + p.title + " " + p.city + " " +
        propLoc(p) + " " + propTitle(p) + " " + cityName(p.city)).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    // Hero max-price only applies to sale prices; rentals are monthly and always pass
    if (state.maxPrice !== null && p.status === "sale" && p.price > state.maxPrice) return false;
    return true;
  });
  if (state.sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  return list;
}

function cardHTML(p) {
  return `
  <article class="property-card" data-id="${p.id}">
    <div class="card-media">
      <img src="${p.img}" alt="${propTitle(p)} — ${propLoc(p)}" loading="lazy">
      <span class="card-status ${p.status === "rent" ? "rent" : ""}">${statusLabel(p)}</span>
      <span class="card-type">${typeName(p.type)}</span>
    </div>
    <div class="card-body">
      <p class="card-price">${formatPrice(p)}</p>
      <h3 class="card-title">${propTitle(p)}</h3>
      <p class="card-location">📍 ${propLoc(p)}</p>
      <div class="card-specs">
        <span>🛏 ${p.beds} ${countWord(p.beds, t("card_bed"), t("card_beds"))}</span>
        <span>🛁 ${p.baths} ${countWord(p.baths, t("card_bath"), t("card_baths"))}</span>
        <span>▦ ${money(p.area + " m²")}</span>
      </div>
      <button type="button" class="btn btn-outline view-details" data-id="${p.id}">${t("card_view")}</button>
    </div>
  </article>`;
}

function renderListings() {
  const list = getFiltered();
  grid.innerHTML = list.map(cardHTML).join("");
  countEl.textContent = resultsCount(list.length);
  noResultsEl.classList.toggle("hidden", list.length !== 0);
}

/* ---------- Filters ---------- */
function setStatus(status) {
  state.status = status;
  document.querySelectorAll(".status-pills .pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.status === status);
  });
  renderListings();
}

document.querySelectorAll(".status-pills .pill").forEach((btn) => {
  btn.addEventListener("click", () => setStatus(btn.dataset.status));
});

$("#filter-type").addEventListener("change", (e) => {
  state.type = e.target.value;
  renderListings();
});

$("#filter-sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderListings();
});

$("#filter-text").addEventListener("input", (e) => {
  state.text = e.target.value.trim();
  renderListings();
});

/* Nav links that pre-filter Buy / Rent */
document.querySelectorAll("[data-filter-link]").forEach((link) => {
  link.addEventListener("click", () => {
    setStatus(link.dataset.filterLink);
    closeMobileMenu();
  });
});

/* ---------- Hero search ---------- */
$("#hero-search").addEventListener("submit", (e) => {
  e.preventDefault();
  const intent = $("#search-intent").value;
  const city = $("#search-location").value;
  const type = $("#search-type").value;
  const maxPrice = $("#search-price").value ? Number($("#search-price").value) : null;
  state.status = intent;
  state.text = city;
  state.type = type;
  state.maxPrice = maxPrice;
  state.sort = "";
  document.querySelectorAll(".status-pills .pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.status === intent);
  });
  $("#filter-text").value = city;
  $("#filter-type").value = type;
  $("#filter-sort").value = "";
  renderListings();
  document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
});

/* ---------- Property modal ---------- */
const overlay = $("#modal-overlay");
let currentProperty = null;

function fillModal(p) {
  $("#modal-img").src = p.img;
  $("#modal-img").alt = propTitle(p) + " — " + propLoc(p);
  const statusEl = $("#modal-status");
  statusEl.textContent = statusLabel(p);
  statusEl.classList.toggle("rent", p.status === "rent");
  $("#modal-title").textContent = propTitle(p);
  $("#modal-location").textContent = "📍 " + propLoc(p);
  $("#modal-price").textContent = money(p.priceLabel);
  $("#modal-specs").innerHTML =
    "<span>🛏 " + p.beds + " " + countWord(p.beds, t("spec_bed"), t("spec_beds")) + "</span>" +
    "<span>🛁 " + p.baths + " " + countWord(p.baths, t("spec_bath"), t("spec_baths")) + "</span>" +
    "<span>▦ " + money(p.area + " m²") + " " + t("spec_area") + "</span>" +
    "<span>🏠 " + typeName(p.type) + "</span>";
  $("#modal-desc").textContent = propDesc(p);
}

function refreshModal(p) {
  fillModal(p);
}

function openModal(id) {
  const p = PROPERTIES.find((x) => x.id === Number(id));
  if (!p) return;
  currentProperty = p;
  fillModal(p);
  // Reset enquiry form
  $("#enquiry-form").reset();
  $("#enquiry-success").classList.add("hidden");
  ["enq-name", "enq-email"].forEach((f) => {
    $("#" + f).classList.remove("invalid");
    const err = $("#err-" + f);
    if (err) err.textContent = "";
  });
  $("#enq-msg").value = t("enq_default")
    .replace("{title}", propTitle(p))
    .replace("{location}", propLoc(p));
  overlay.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  $("#modal-close").focus();
}

function closeModal() {
  overlay.classList.add("hidden");
  document.body.style.overflow = "";
  currentProperty = null;
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".view-details");
  if (btn) openModal(btn.dataset.id);
});

document.querySelectorAll("[data-open-property]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.openProperty));
});

$("#modal-close").addEventListener("click", closeModal);
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!overlay.classList.contains("hidden")) closeModal();
    if (!lightbox.classList.contains("hidden")) closeLightbox();
  }
  if (!lightbox.classList.contains("hidden")) {
    const rtl = document.documentElement.dir === "rtl";
    if (e.key === "ArrowRight") stepLightbox(rtl ? -1 : 1);
    if (e.key === "ArrowLeft") stepLightbox(rtl ? 1 : -1);
  }
});

/* ---------- Gallery lightbox ---------- */
const lightbox = $("#lightbox");
const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
let lightboxIndex = 0;

function showLightbox(i) {
  lightboxIndex = (i + galleryItems.length) % galleryItems.length;
  const item = galleryItems[lightboxIndex];
  $("#lightbox-img").src = item.dataset.full;
  $("#lightbox-img").alt = item.querySelector("img").alt;
  $("#lightbox-caption").textContent = item.querySelector("span").textContent +
    "  ·  " + money((lightboxIndex + 1) + " / " + galleryItems.length);
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
}

function stepLightbox(dir) {
  showLightbox(lightboxIndex + dir);
}

galleryItems.forEach((item, i) => {
  item.addEventListener("click", () => showLightbox(i));
});
$("#lightbox-close").addEventListener("click", closeLightbox);
$("#lightbox-prev").addEventListener("click", () => stepLightbox(-1));
$("#lightbox-next").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

/* ---------- Validation helpers ---------- */
function setError(inputId, errId, message) {
  const input = $("#" + inputId);
  const err = $("#" + errId);
  if (message) {
    input.classList.add("invalid");
    err.textContent = message;
    return false;
  }
  input.classList.remove("invalid");
  err.textContent = "";
  return true;
}

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

function isValidPhone(v) {
  return v.trim().replace(/[\s+\-()]/g, "").length >= 9;
}

/* ---------- Enquiry form (in modal) ---------- */
$("#enquiry-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nameOk = setError("enq-name", "err-enq-name",
    $("#enq-name").value.trim().length < 2 ? t("err_name") : "");
  const emailOk = setError("enq-email", "err-enq-email",
    !isValidEmail($("#enq-email").value.trim()) ? t("err_email") : "");
  if (!nameOk || !emailOk) return;
  $("#enquiry-success").classList.remove("hidden");
  $("#enquiry-success").scrollIntoView({ behavior: "smooth", block: "center" });
});

/* ---------- Valuation form ---------- */
$("#valuation-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nameOk = setError("val-name", "err-val-name",
    $("#val-name").value.trim().length < 2 ? t("err_name") : "");
  const phoneOk = setError("val-phone", "err-val-phone",
    !isValidPhone($("#val-phone").value) ? t("err_phone") : "");
  const emailOk = setError("val-email", "err-val-email",
    !isValidEmail($("#val-email").value.trim()) ? t("err_email") : "");
  const typeOk = setError("val-type", "err-val-type",
    !$("#val-type").value ? t("err_type") : "");
  const cityOk = setError("val-city", "err-val-city",
    !$("#val-city").value ? t("err_city") : "");
  if (!nameOk || !phoneOk || !emailOk || !typeOk || !cityOk) return;
  $("#valuation-success").classList.remove("hidden");
  $("#valuation-success").scrollIntoView({ behavior: "smooth", block: "center" });
  e.target.reset();
});

/* ---------- Callback form ---------- */
$("#callback-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nameOk = setError("cb-name", "err-cb-name",
    $("#cb-name").value.trim().length < 2 ? t("err_name") : "");
  const phoneOk = setError("cb-phone", "err-cb-phone",
    !isValidPhone($("#cb-phone").value) ? t("err_phone") : "");
  if (!nameOk || !phoneOk) return;
  $("#callback-success").classList.remove("hidden");
  $("#callback-success").scrollIntoView({ behavior: "smooth", block: "center" });
  e.target.reset();
});

/* ---------- Newsletter ---------- */
$("#newsletter-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const ok = setError("newsletter-email", "err-newsletter-email",
    !isValidEmail($("#newsletter-email").value.trim()) ? t("err_email") : "");
  if (!ok) return;
  $("#newsletter-success").classList.remove("hidden");
  e.target.reset();
});

/* ---------- Mobile hamburger menu ---------- */
const hamburger = $("#hamburger");
const navLinks = $("#nav-links");

function closeMobileMenu() {
  navLinks.classList.remove("open");
  hamburger.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
  hamburger.setAttribute("aria-label", t("menu_open"));
}

hamburger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", String(open));
  hamburger.setAttribute("aria-label", open ? t("menu_close") : t("menu_open"));
});

navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", closeMobileMenu);
});

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- Init ---------- */
applyLang(currentLang);
