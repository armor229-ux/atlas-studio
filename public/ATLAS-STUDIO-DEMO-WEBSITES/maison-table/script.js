/* MAISON TABLE — menu tabs, cart drawer, reservation validation, nav, reveal */
(function () {
  'use strict';

  /* ---------- Mobile hamburger ---------- */
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Menu tabs ---------- */
  var tabs = document.querySelectorAll('.tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.querySelectorAll('.menu-panel').forEach(function (p) { p.classList.remove('active'); });
      var panel = document.getElementById('panel-' + tab.dataset.tab);
      if (panel) panel.classList.add('active');
    });
  });

  /* ---------- Cart ---------- */
  var cart = {}; // name -> { price, qty }
  var drawer = document.getElementById('cartDrawer');
  var overlay = document.getElementById('drawerOverlay');
  var cartItemsEl = document.getElementById('cartItems');
  var cartEmptyEl = document.getElementById('cartEmpty');
  var cartFootEl = document.getElementById('cartFoot');
  var cartCountEl = document.getElementById('cartCount');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }

  function openDrawer() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
    document.body.style.overflow = '';
  }
  document.getElementById('cartOpenBtn').addEventListener('click', openDrawer);
  document.getElementById('cartCloseBtn').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  function renderCart() {
    var names = Object.keys(cart);
    var count = 0, subtotal = 0;
    cartItemsEl.innerHTML = '';
    names.forEach(function (name) {
      var item = cart[name];
      count += item.qty;
      subtotal += item.price * item.qty;
      var li = document.createElement('li');
      li.innerHTML =
        '<div><div class="ci-name"></div><div class="ci-price"></div></div>' +
        '<div class="qty"><button type="button" data-act="dec" aria-label="Decrease quantity">&minus;</button>' +
        '<span>' + item.qty + '</span>' +
        '<button type="button" data-act="inc" aria-label="Increase quantity">+</button></div>' +
        '<button type="button" class="ci-remove">Remove</button>';
      li.querySelector('.ci-name').textContent = name;
      li.querySelector('.ci-price').textContent = item.price + ' MAD each';
      li.querySelector('[data-act="dec"]').addEventListener('click', function () {
        item.qty -= 1;
        if (item.qty <= 0) delete cart[name];
        renderCart();
      });
      li.querySelector('[data-act="inc"]').addEventListener('click', function () {
        item.qty += 1;
        renderCart();
      });
      li.querySelector('.ci-remove').addEventListener('click', function () {
        delete cart[name];
        renderCart();
      });
      cartItemsEl.appendChild(li);
    });
    var service = Math.round(subtotal * 0.10);
    cartCountEl.textContent = count;
    cartEmptyEl.style.display = names.length ? 'none' : '';
    cartFootEl.hidden = !names.length;
    document.getElementById('cartSubtotal').textContent = subtotal + ' MAD';
    document.getElementById('cartService').textContent = service + ' MAD';
    document.getElementById('cartTotal').textContent = (subtotal + service) + ' MAD';
    document.getElementById('orderSuccess').hidden = true;
  }

  document.querySelectorAll('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.dataset.add;
      var price = parseInt(btn.dataset.price, 10);
      if (!cart[name]) cart[name] = { price: price, qty: 0 };
      cart[name].qty += 1;
      renderCart();
      showToast(name + ' added to your order');
    });
  });

  document.getElementById('clearCartBtn').addEventListener('click', function () {
    cart = {};
    renderCart();
    showToast('Order cleared');
  });

  document.getElementById('placeOrderBtn').addEventListener('click', function () {
    if (!Object.keys(cart).length) return;
    var total = document.getElementById('cartTotal').textContent;
    document.getElementById('orderSuccess').hidden = false;
    document.getElementById('orderSuccess').textContent =
      'Thank you — your order (' + total + ') has been placed. Please show this screen at the restaurant, or call +212 6 27 57 64 31 to confirm.';
    cart = {};
    // Keep the confirmation visible: re-render totals from the cleared cart would hide it,
    // so reset the list only.
    cartItemsEl.innerHTML = '';
    cartCountEl.textContent = '0';
    cartEmptyEl.style.display = '';
    cartFootEl.hidden = false;
    document.getElementById('cartSubtotal').textContent = '0 MAD';
    document.getElementById('cartService').textContent = '0 MAD';
    document.getElementById('cartTotal').textContent = '0 MAD';
  });

  renderCart();

  /* ---------- Reservation form ---------- */
  var form = document.getElementById('resForm');
  var dateInput = document.getElementById('resDate');
  var today = new Date();
  var iso = today.getFullYear() + '-' +
    String(today.getMonth() + 1).padStart(2, '0') + '-' +
    String(today.getDate()).padStart(2, '0');
  dateInput.min = iso;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var errorEl = document.getElementById('resError');
    var successEl = document.getElementById('resSuccess');
    var errors = [];

    var date = dateInput.value;
    var time = document.getElementById('resTime').value;
    var guests = document.getElementById('resGuests').value;
    var name = document.getElementById('resName').value.trim();
    var phone = document.getElementById('resPhone').value.trim();

    if (!date) errors.push('Please choose a date.');
    else if (date < iso) errors.push('The date cannot be in the past.');
    if (!time) errors.push('Please choose a time.');
    if (!guests) errors.push('Please choose the number of guests.');
    if (name.length < 2) errors.push('Please enter your full name.');
    var digits = phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) errors.push('Please enter a valid phone number (at least 9 digits).');

    if (errors.length) {
      errorEl.textContent = errors.join(' ');
      errorEl.hidden = false;
      successEl.hidden = true;
      return;
    }
    errorEl.hidden = true;
    var occasion = document.getElementById('resOccasion').value;
    var niceDate = new Date(date + 'T12:00:00').toLocaleDateString('en-GB', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    document.getElementById('resSuccessText').textContent =
      'Table for ' + guests + (guests === '1' ? ' guest' : ' guests') + ' — ' + niceDate +
      ' at ' + time + ', under the name ' + name + '.' +
      (occasion ? ' Occasion: ' + occasion + '.' : '');
    successEl.hidden = false;
    form.querySelectorAll('input, select, textarea').forEach(function (f) { f.disabled = true; });
    form.querySelector('button[type="submit"]').textContent = 'Reservation Confirmed';
    successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ---------- Scroll reveal ---------- */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
})();
