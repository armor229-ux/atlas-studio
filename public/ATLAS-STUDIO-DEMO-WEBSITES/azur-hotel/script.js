/* AZUR HOTEL — flagship: menu, header state, scroll reveal, booking */
(function () {
  "use strict";

  var ROOM_PRICES = { suite: 1400, deluxe: 950, superior: 780, classic: 650 };
  var ROOM_NAMES = {
    suite: "Sea View Suite",
    deluxe: "Deluxe Room",
    superior: "Superior Room",
    classic: "Classic Room"
  };
  var CITY_TAX_PER_PERSON_NIGHT = 20;

  /* ---------- Mobile hamburger menu ---------- */
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      hamburger.classList.toggle("open", open);
      hamburger.setAttribute("aria-expanded", open ? "true" : "false");
      hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        hamburger.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Booking form ---------- */
  var form = document.getElementById("bookingForm");
  var success = document.getElementById("bookingSuccess");
  var checkin = document.getElementById("checkin");
  var checkout = document.getElementById("checkout");
  var guests = document.getElementById("guests");
  var roomType = document.getElementById("roomType");
  var guestName = document.getElementById("guestName");
  var guestEmail = document.getElementById("guestEmail");
  var formError = document.getElementById("formError");
  var summaryRate = document.getElementById("summaryRate");
  var summaryTax = document.getElementById("summaryTax");
  var summaryTotal = document.getElementById("summaryTotal");
  var summaryNights = document.getElementById("summaryNights");

  function toISODate(date) {
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, "0");
    var d = String(date.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function parseDate(value) {
    if (!value) return null;
    var parts = value.split("-");
    if (parts.length !== 3) return null;
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return isNaN(date.getTime()) ? null : date;
  }

  function formatDateLong(date) {
    return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  function formatMAD(n) {
    return n.toLocaleString("en-US") + " MAD";
  }

  /* Prevent past dates; check-out must be after check-in. */
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var todayISO = toISODate(today);
  checkin.min = todayISO;
  checkout.min = todayISO;

  /* Sensible defaults: check-in tomorrow, check-out in 3 nights. */
  var defaultIn = new Date(today); defaultIn.setDate(today.getDate() + 1);
  var defaultOut = new Date(today); defaultOut.setDate(today.getDate() + 4);
  checkin.value = toISODate(defaultIn);
  checkout.value = toISODate(defaultOut);

  function nightsBetween(start, end) {
    return Math.round((end.getTime() - start.getTime()) / 86400000);
  }

  function updateSummary() {
    var start = parseDate(checkin.value);
    var end = parseDate(checkout.value);
    var price = ROOM_PRICES[roomType.value] || 0;
    var guestCount = parseInt(guests.value, 10) || 0;

    if (!start || !end) {
      summaryRate.textContent = formatMAD(price) + " × 0 nights";
      summaryTax.textContent = "0 MAD";
      summaryTotal.textContent = "—";
      summaryNights.textContent = "Choose your dates to see your total.";
      return { nights: 0, total: 0, roomTotal: 0, tax: 0 };
    }

    var nights = nightsBetween(start, end);
    if (nights <= 0) {
      summaryRate.textContent = formatMAD(price) + " × 0 nights";
      summaryTax.textContent = "0 MAD";
      summaryTotal.textContent = "—";
      summaryNights.textContent = "Check-out must be after check-in.";
      return { nights: 0, total: 0, roomTotal: 0, tax: 0 };
    }

    var roomTotal = price * nights;
    var tax = CITY_TAX_PER_PERSON_NIGHT * guestCount * nights;
    var total = roomTotal + tax;
    summaryRate.textContent = formatMAD(price) + " × " + nights + (nights === 1 ? " night" : " nights") + " = " + formatMAD(roomTotal);
    summaryTax.textContent = formatMAD(tax);
    summaryTotal.textContent = formatMAD(total);
    summaryNights.textContent = nights + (nights === 1 ? " night" : " nights") + " · " + guestCount + (guestCount === 1 ? " guest" : " guests") + " · " + ROOM_NAMES[roomType.value];
    return { nights: nights, total: total, roomTotal: roomTotal, tax: tax };
  }

  function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
    formError.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function clearError() {
    formError.textContent = "";
    formError.hidden = true;
  }

  function markInvalid(input, invalid) {
    input.classList.toggle("invalid", invalid);
  }

  checkin.addEventListener("change", function () {
    /* Keep check-out after check-in: if it is now on/before check-in, push it a day later. */
    var start = parseDate(checkin.value);
    var end = parseDate(checkout.value);
    if (start) {
      var minOut = new Date(start); minOut.setDate(start.getDate() + 1);
      checkout.min = toISODate(minOut);
      if (!end || end.getTime() <= start.getTime()) {
        checkout.value = toISODate(minOut);
      }
    }
    markInvalid(checkin, false);
    clearError();
    updateSummary();
  });

  checkout.addEventListener("change", function () {
    markInvalid(checkout, false);
    clearError();
    updateSummary();
  });

  guests.addEventListener("change", updateSummary);
  roomType.addEventListener("change", updateSummary);

  /* Room card "Book" buttons: pre-select the room and jump to the form. */
  document.querySelectorAll(".book-room").forEach(function (btn) {
    btn.addEventListener("click", function () {
      roomType.value = btn.getAttribute("data-room");
      updateSummary();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      guestName.focus({ preventScroll: true });
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    var start = parseDate(checkin.value);
    var end = parseDate(checkout.value);
    var name = guestName.value.trim();
    var email = guestEmail.value.trim();
    var valid = true;

    if (!start) { markInvalid(checkin, true); valid = false; }
    if (!end) { markInvalid(checkout, true); valid = false; }
    if (start && start.getTime() < today.getTime()) {
      markInvalid(checkin, true);
      showError("Check-in cannot be in the past. Please choose today or a future date.");
      return;
    }
    if (start && end && end.getTime() <= start.getTime()) {
      markInvalid(checkout, true);
      showError("Check-out must be after check-in. Please choose a later check-out date.");
      return;
    }
    if (!valid) {
      showError("Please choose your check-in and check-out dates.");
      return;
    }
    if (name.length < 2) {
      markInvalid(guestName, true);
      showError("Please enter your full name.");
      guestName.focus();
      return;
    }
    markInvalid(guestName, false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      markInvalid(guestEmail, true);
      showError("Please enter a valid email address so we can send your confirmation.");
      guestEmail.focus();
      return;
    }
    markInvalid(guestEmail, false);

    var calc = updateSummary();
    var ref = "AZUR-" + String(Math.floor(100000 + Math.random() * 900000));

    document.getElementById("successName").textContent = name.split(" ")[0];
    document.getElementById("successEmail").textContent = email;
    document.getElementById("successRoom").textContent = ROOM_NAMES[roomType.value];
    document.getElementById("successDates").textContent = formatDateLong(start) + " → " + formatDateLong(end);
    document.getElementById("successGuests").textContent = guests.value + (guests.value === "1" ? " guest" : " guests");
    document.getElementById("successNights").textContent = calc.nights + (calc.nights === 1 ? " night" : " nights");
    document.getElementById("successTotal").textContent = formatMAD(calc.total) + " (incl. " + formatMAD(calc.tax) + " city tax)";
    document.getElementById("successRef").textContent = ref;

    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  var newBookingBtn = document.getElementById("newBookingBtn");
  if (newBookingBtn) {
    newBookingBtn.addEventListener("click", function () {
      form.reset();
      checkin.value = toISODate(defaultIn);
      checkout.value = toISODate(defaultOut);
      checkout.min = todayISO;
      updateSummary();
      success.hidden = true;
      form.hidden = false;
      form.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  updateSummary();
})();
