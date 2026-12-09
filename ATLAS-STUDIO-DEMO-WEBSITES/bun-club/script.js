// BUN CLUB — flagship build
// Cart, menu tabs, hamburger, checkout validation, gallery lightbox,
// scroll-spy nav, scroll reveal.
(function () {
  'use strict';

  var DELIVERY_FEE = 15;
  var FREE_DELIVERY_OVER = 150;
  var cart = {}; // id -> { id, name, price, qty }

  // ---------- Helpers ----------
  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function fmt(n) { return n + ' MAD'; }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var toastEl = $('#toast');
  var toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  // ---------- Mobile hamburger ----------
  var hamburger = $('#hamburger');
  var mainNav = $('#mainNav');
  function closeNav() {
    mainNav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
  hamburger.addEventListener('click', function () {
    var open = mainNav.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $all('.main-nav a, .main-nav .nav-cta').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // ---------- Smooth scroll for buttons with data-scroll-to ----------
  $all('[data-scroll-to]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.querySelector(btn.getAttribute('data-scroll-to'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ---------- Scroll-spy: highlight the nav link of the section in view ----------
  var spyLinks = $all('.main-nav a[href^="#"]');
  var spySections = spyLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(function (el) { return !!el; });
  function onScrollSpy() {
    var pos = window.scrollY + 120;
    var current = null;
    spySections.forEach(function (sec) {
      if (sec.offsetTop <= pos) current = '#' + sec.id;
    });
    spyLinks.forEach(function (a) {
      a.classList.toggle('active', current !== null && a.getAttribute('href') === current);
    });
  }
  window.addEventListener('scroll', onScrollSpy, { passive: true });
  onScrollSpy();

  // ---------- Menu tabs ----------
  $all('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      $all('.tab').forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      var filter = tab.getAttribute('data-filter');
      $all('.menu-card').forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // ---------- Cart ----------
  var cartDrawer = $('#cartDrawer');
  var overlay = $('#overlay');
  var cartItemsEl = $('#cartItems');
  var cartEmptyEl = $('#cartEmpty');
  var cartFootEl = $('#cartFoot');
  var cartCountEl = $('#cartCount');

  function cartList() {
    return Object.keys(cart).map(function (k) { return cart[k]; });
  }
  function cartQty() {
    return cartList().reduce(function (s, i) { return s + i.qty; }, 0);
  }
  function subtotal() {
    return cartList().reduce(function (s, i) { return s + i.price * i.qty; }, 0);
  }
  function deliveryFee() {
    if (cartList().length === 0) return 0;
    return subtotal() >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
  }

  function renderCart() {
    var items = cartList();
    cartCountEl.textContent = cartQty();
    cartEmptyEl.style.display = items.length ? 'none' : 'block';
    cartFootEl.hidden = items.length === 0;

    cartItemsEl.innerHTML = items.map(function (item) {
      return '<li class="cart-item">' +
        '<div class="cart-item-info"><strong>' + escapeHtml(item.name) + '</strong>' +
        '<span>' + fmt(item.price) + ' each</span><br>' +
        '<button class="remove-btn" type="button" data-remove="' + item.id + '">Remove</button></div>' +
        '<div class="qty-controls">' +
        '<button class="qty-btn" type="button" data-dec="' + item.id + '" aria-label="Decrease quantity">−</button>' +
        '<span class="qty">' + item.qty + '</span>' +
        '<button class="qty-btn" type="button" data-inc="' + item.id + '" aria-label="Increase quantity">+</button>' +
        '</div>' +
        '<span class="cart-item-total">' + fmt(item.price * item.qty) + '</span></li>';
    }).join('');

    var sub = subtotal();
    var del = deliveryFee();
    $('#subtotalEl').textContent = fmt(sub);
    $('#deliveryEl').textContent = del === 0 ? 'FREE' : fmt(del);
    $('#totalEl').textContent = fmt(sub + del);
    var note = $('#freeNote');
    if (items.length && del > 0) {
      note.textContent = 'Add ' + fmt(FREE_DELIVERY_OVER - sub) + ' more for FREE delivery';
    } else if (items.length) {
      note.textContent = '🎉 You unlocked FREE delivery!';
    } else {
      note.textContent = '';
    }
  }

  function addToCart(id, name, price) {
    if (cart[id]) { cart[id].qty += 1; }
    else { cart[id] = { id: id, name: name, price: price, qty: 1 }; }
    renderCart();
    showToast('✓ Added: ' + name + ' — ' + fmt(price));
    openCart();
  }

  // Add-to-order buttons (menu + combos) and cart quantity controls
  document.addEventListener('click', function (e) {
    var addBtn = e.target.closest('.add-btn');
    if (addBtn) {
      addToCart(addBtn.getAttribute('data-id'), addBtn.getAttribute('data-name'), parseInt(addBtn.getAttribute('data-price'), 10));
      return;
    }
    var inc = e.target.closest('[data-inc]');
    if (inc) { cart[inc.getAttribute('data-inc')].qty += 1; renderCart(); return; }
    var dec = e.target.closest('[data-dec]');
    if (dec) {
      var id = dec.getAttribute('data-dec');
      cart[id].qty -= 1;
      if (cart[id].qty <= 0) delete cart[id];
      renderCart();
      return;
    }
    var rem = e.target.closest('[data-remove]');
    if (rem) { delete cart[rem.getAttribute('data-remove')]; renderCart(); }
  });

  $('#clearCartBtn').addEventListener('click', function () {
    cart = {};
    renderCart();
    showToast('Order cleared.');
  });

  // ---------- Cart drawer open/close ----------
  function openCart() {
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', function () { closeCart(); closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeCart(); closeModal(); closeLightbox(); }
  });

  // ---------- Checkout modal ----------
  var modal = $('#checkoutModal');
  var formWrap = $('#checkoutFormWrap');
  var successWrap = $('#checkoutSuccess');

  function openModal() {
    if (cartList().length === 0) { showToast('Your order is empty — add something first!'); return; }
    closeCart();
    $('#checkoutTotal').textContent = fmt(subtotal() + deliveryFee());
    formWrap.hidden = false;
    successWrap.hidden = true;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  $('#checkoutBtn').addEventListener('click', openModal);
  $('#closeModal').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  $('#successDone').addEventListener('click', function () {
    closeModal();
    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
  });

  // ---------- Checkout validation + success ----------
  function setError(inputId, errId, msg) {
    var input = document.getElementById(inputId);
    var err = document.getElementById(errId);
    err.textContent = msg || '';
    if (input) input.classList.toggle('invalid', !!msg);
    return !msg;
  }

  $('#checkoutForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#custName').value.trim();
    var phone = $('#custPhone').value.trim();
    var address = $('#custAddress').value.trim();
    var payment = $('#custPayment').value;
    var notes = $('#custNotes').value.trim();

    var okName = setError('custName', 'errName', name.length < 2 ? 'Please enter your full name.' : '');
    var phoneOk = /^[+\d][\d\s\-()]{8,}$/.test(phone);
    var okPhone = setError('custPhone', 'errPhone', phoneOk ? '' : 'Please enter a valid phone number (at least 9 digits).');
    var okAddress = setError('custAddress', 'errAddress', address.length < 6 ? 'Please enter your full delivery address in Fès.' : '');

    if (!okName || !okPhone || !okAddress) {
      showToast('Please fix the highlighted fields.');
      return;
    }

    var orderNo = 'BC-' + Math.floor(100000 + Math.random() * 900000);
    var total = subtotal() + deliveryFee();
    var summary = cartList().map(function (i) { return i.qty + ' × ' + i.name; }).join(' · ');
    $('#successName').textContent = name;
    $('#orderNumber').textContent = orderNo;
    $('#successDetail').textContent = summary + ' — Total ' + fmt(total) + ' · ' +
      (payment === 'cash' ? 'Cash on delivery' : 'Card on delivery') +
      ' · To: ' + address + (notes ? ' · Note: ' + notes : '') +
      ' · We will call ' + phone + ' if needed.';
    formWrap.hidden = true;
    successWrap.hidden = false;
    cart = {};
    renderCart();
  });

  // ---------- Gallery lightbox ----------
  var lightbox = $('#lightbox');
  var lightboxImg = $('#lightboxImg');
  var lightboxCaption = $('#lightboxCaption');
  function openLightbox(img, caption) {
    // Load a larger version of the same photo for the viewer.
    lightboxImg.src = img.src.replace('w=1200', 'w=1600');
    lightboxImg.alt = img.alt || caption || 'BUN CLUB photo';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  $all('.gallery-grid figure').forEach(function (fig) {
    fig.addEventListener('click', function () {
      var img = fig.querySelector('img');
      var cap = fig.querySelector('figcaption');
      openLightbox(img, cap ? cap.textContent : '');
    });
  });
  $('#closeLightbox').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });

  // ---------- Scroll reveal ----------
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $all('.reveal').forEach(function (el) { observer.observe(el); });

  renderCart();
})();
