/* ============ FORMA ESTATES — Flagship — script.js ============ */
"use strict";

/* ---------- Data: 10 properties — 8 for sale, 2 for rent ----------
   All original listings and prices preserved exactly; two new sale
   listings added (620,000 MAD apartment, 980,000 MAD house).        */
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

function formatPrice(p) {
  if (p.status === "rent") return p.priceLabel.replace(" / month", ' <small>/ month</small>');
  return p.priceLabel;
}

function statusLabel(p) {
  return p.status === "sale" ? "For Sale" : "For Rent";
}

/* ---------- Render listings ---------- */
function getFiltered() {
  let list = PROPERTIES.filter((p) => {
    if (state.status !== "all" && p.status !== state.status) return false;
    if (state.type && p.type !== state.type) return false;
    if (state.text) {
      const q = state.text.toLowerCase();
      if (!p.location.toLowerCase().includes(q) && !p.title.toLowerCase().includes(q) && !p.city.toLowerCase().includes(q)) return false;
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
      <img src="${p.img}" alt="${p.title} — ${p.location}" loading="lazy">
      <span class="card-status ${p.status === "rent" ? "rent" : ""}">${statusLabel(p)}</span>
      <span class="card-type">${p.type}</span>
    </div>
    <div class="card-body">
      <p class="card-price">${formatPrice(p)}</p>
      <h3 class="card-title">${p.title}</h3>
      <p class="card-location">📍 ${p.location}</p>
      <div class="card-specs">
        <span>🛏 ${p.beds} Beds</span>
        <span>🛁 ${p.baths} Baths</span>
        <span>▦ ${p.area} m²</span>
      </div>
      <button type="button" class="btn btn-outline view-details" data-id="${p.id}">View details</button>
    </div>
  </article>`;
}

function renderListings() {
  const list = getFiltered();
  grid.innerHTML = list.map(cardHTML).join("");
  const n = list.length;
  countEl.textContent = n === 1
    ? "1 home found"
    : n + " homes found";
  noResultsEl.classList.toggle("hidden", n !== 0);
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

function openModal(id) {
  const p = PROPERTIES.find((x) => x.id === Number(id));
  if (!p) return;
  currentProperty = p;
  $("#modal-img").src = p.img;
  $("#modal-img").alt = p.title + " — " + p.location;
  const statusEl = $("#modal-status");
  statusEl.textContent = statusLabel(p);
  statusEl.classList.toggle("rent", p.status === "rent");
  $("#modal-title").textContent = p.title;
  $("#modal-location").textContent = "📍 " + p.location;
  $("#modal-price").textContent = p.priceLabel;
  $("#modal-specs").innerHTML =
    "<span>🛏 " + p.beds + " Bedrooms</span>" +
    "<span>🛁 " + p.baths + " Bathrooms</span>" +
    "<span>▦ " + p.area + " m² Living area</span>" +
    "<span>🏠 " + p.type + "</span>";
  $("#modal-desc").textContent = p.desc;
  // Reset enquiry form
  $("#enquiry-form").reset();
  $("#enquiry-success").classList.add("hidden");
  ["enq-name", "enq-email"].forEach((f) => {
    $("#" + f).classList.remove("invalid");
    const err = $("#err-" + f);
    if (err) err.textContent = "";
  });
  $("#enq-msg").value = "Hello, I am interested in the " + p.title + " (" + p.location + "). I would like to arrange a viewing.";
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
  if (e.key === "ArrowRight" && !lightbox.classList.contains("hidden")) stepLightbox(1);
  if (e.key === "ArrowLeft" && !lightbox.classList.contains("hidden")) stepLightbox(-1);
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
    "  ·  " + (lightboxIndex + 1) + " / " + galleryItems.length;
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
    $("#enq-name").value.trim().length < 2 ? "Please enter your full name." : "");
  const emailOk = setError("enq-email", "err-enq-email",
    !isValidEmail($("#enq-email").value.trim()) ? "Please enter a valid email address." : "");
  if (!nameOk || !emailOk) return;
  $("#enquiry-success").classList.remove("hidden");
  $("#enquiry-success").scrollIntoView({ behavior: "smooth", block: "center" });
});

/* ---------- Valuation form ---------- */
$("#valuation-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nameOk = setError("val-name", "err-val-name",
    $("#val-name").value.trim().length < 2 ? "Please enter your full name." : "");
  const phoneOk = setError("val-phone", "err-val-phone",
    !isValidPhone($("#val-phone").value) ? "Please enter a valid phone number." : "");
  const emailOk = setError("val-email", "err-val-email",
    !isValidEmail($("#val-email").value.trim()) ? "Please enter a valid email address." : "");
  const typeOk = setError("val-type", "err-val-type",
    !$("#val-type").value ? "Please choose a property type." : "");
  const cityOk = setError("val-city", "err-val-city",
    !$("#val-city").value ? "Please choose a city." : "");
  if (!nameOk || !phoneOk || !emailOk || !typeOk || !cityOk) return;
  $("#valuation-success").classList.remove("hidden");
  $("#valuation-success").scrollIntoView({ behavior: "smooth", block: "center" });
  e.target.reset();
});

/* ---------- Callback form ---------- */
$("#callback-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nameOk = setError("cb-name", "err-cb-name",
    $("#cb-name").value.trim().length < 2 ? "Please enter your full name." : "");
  const phoneOk = setError("cb-phone", "err-cb-phone",
    !isValidPhone($("#cb-phone").value) ? "Please enter a valid phone number." : "");
  if (!nameOk || !phoneOk) return;
  $("#callback-success").classList.remove("hidden");
  $("#callback-success").scrollIntoView({ behavior: "smooth", block: "center" });
  e.target.reset();
});

/* ---------- Newsletter ---------- */
$("#newsletter-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const ok = setError("newsletter-email", "err-newsletter-email",
    !isValidEmail($("#newsletter-email").value.trim()) ? "Please enter a valid email address." : "");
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
}

hamburger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", String(open));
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
renderListings();
