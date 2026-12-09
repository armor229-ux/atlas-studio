/* MAISON TABLE — flagship: nav, menu tabs, cart + checkout, reservations, reveal */
(function () {
  'use strict';

  /* ---------- Sticky nav shadow on scroll ---------- */
  var nav = document.querySelector('.nav');
  function onScroll() {
    if (window.scrollY > 40) nav.style.background = 'rgba(23,17,16,.97)';
    else nav.style.background = 'rgba(23,17,16,.9)';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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
      hamburger.setAttribute('aria-label', 'Open menu');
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

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }

  /* ---------- Cart ---------- */
  var DELIVERY_FEE = 20;
  var cart = {}; // name -> { price, qty }
  var drawer = document.getElementById('cartDrawer');
  var overlay = document.getElementById('drawerOverlay');
  var cartItemsEl = document.getElementById('cartItems');
  var cartEmptyEl = document.getElementById('cartEmpty');
  var cartFootEl = document.getElementById('cartFoot');
  var cartCountEl = document.getElementById('cartCount');
  var checkoutForm = document.getElementById('checkoutForm');
  var orderSuccessEl = document.getElementById('orderSuccess');

  function isDelivery() {
    var sel = checkoutForm.querySelector('input[name="fulfil"]:checked');
    return sel && sel.value === 'Delivery';
  }

  function totals() {
    var subtotal = 0, count = 0;
    Object.keys(cart).forEach(function (name) {
      subtotal += cart[name].price * cart[name].qty;
      count += cart[name].qty;
    });
    var service = Math.round(subtotal * 0.10);
    var delivery = (subtotal > 0 && isDelivery()) ? DELIVERY_FEE : 0;
    return { subtotal: subtotal, service: service, delivery: delivery, total: subtotal + service + delivery, count: count };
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
  document.getElementById('orderDoneBtn').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  function renderCart() {
    var names = Object.keys(cart);
    var t = totals();
    cartItemsEl.innerHTML = '';
    names.forEach(function (name) {
      var item = cart[name];
      var li = document.createElement('li');
      li.innerHTML =
        '<div><div class="ci-name"></div><div class="ci-price"></div></div>' +
        '<div class="qty"><button type="button" data-act="dec" aria-label="Decrease quantity">&minus;</button>' +
        '<span>' + item.qty + '</span>' +
        '<button type="button" data-act="inc" aria-label="Increase quantity">+</button></div>' +
        '<button type="button" class="ci-remove">Remove</button>';
      li.querySelector('.ci-name').textContent = name;
      li.querySelector('.ci-price').textContent = item.price + ' MAD each · ' + (item.price * item.qty) + ' MAD';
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
    cartCountEl.textContent = t.count;
    cartEmptyEl.style.display = names.length ? 'none' : '';
    cartFootEl.hidden = !names.length;
    orderSuccessEl.hidden = true;
    checkoutForm.hidden = false;
    document.getElementById('cartSubtotal').textContent = t.subtotal + ' MAD';
    document.getElementById('cartService').textContent = t.service + ' MAD';
    document.getElementById('cartTotal').textContent = t.total + ' MAD';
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

  /* ---------- Checkout: fulfilment toggle + validation + confirmation ---------- */
  var addressWrap = document.getElementById('coAddressWrap');
  checkoutForm.querySelectorAll('input[name="fulfil"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      addressWrap.hidden = !isDelivery();
      renderCart(); // re-totals delivery fee without wiping the form
    });
  });

  checkoutForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var errorEl = document.getElementById('coError');
    var errors = [];
    var name = document.getElementById('coName').value.trim();
    var phone = document.getElementById('coPhone').value.trim();
    var address = document.getElementById('coAddress').value.trim();
    var notes = document.getElementById('coNotes').value.trim();
    var t = totals();

    if (!Object.keys(cart).length) errors.push('Your order is empty.');
    if (name.length < 2) errors.push('Please enter your full name.');
    var digits = phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) errors.push('Please enter a valid phone number (at least 9 digits).');
    if (isDelivery() && address.length < 5) errors.push('Please enter a delivery address in Fès.');

    if (errors.length) {
      errorEl.textContent = errors.join(' ');
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;

    var orderNo = 'MT-' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('orderSuccessText').textContent =
      'Order ' + orderNo + ' · ' + t.count + (t.count === 1 ? ' item' : ' items') + ' · ' + t.total + ' MAD · ' +
      (isDelivery() ? 'Delivery to ' + address + '.' : 'Pickup at the restaurant.') +
      ' Under the name ' + name + '.' +
      (notes ? ' Notes: ' + notes : '');
    checkoutForm.hidden = true;
    orderSuccessEl.hidden = false;
    cart = {};
    cartItemsEl.innerHTML = '';
    cartCountEl.textContent = '0';
    cartEmptyEl.style.display = 'none';
    document.getElementById('cartSubtotal').textContent = '0 MAD';
    document.getElementById('cartService').textContent = '0 MAD';
    document.getElementById('cartTotal').textContent = '0 MAD';
    orderSuccessEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
