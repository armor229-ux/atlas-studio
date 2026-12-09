// Fresh Press — nav, menu tabs, cart, checkout, lightbox, open-now
(function () {
  'use strict';

  var FREE_DELIVERY_OVER = 150;
  var DELIVERY_FEE = 15;
  var cart = {}; // id -> {id, name, price, qty}

  function $(s) { return document.querySelector(s); }
  function $all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector('.site-header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  /* ---------- Hamburger ---------- */
  var hamburger = $('#hamburger');
  var navLinks = $('#navLinks');
  hamburger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $all('#navLinks a').forEach(function (a) {
    a.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  var navAnchors = $all('#navLinks a[href^="#"]');
  var sections = navAnchors
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(function (el) { return el; });
  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var id = '#' + entry.target.id;
      navAnchors.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === id);
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(function (s) { sectionObserver.observe(s); });

  /* ---------- Menu tabs ---------- */
  var tabs = $all('.tab');
  var cards = $all('.menu-card');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      var cat = tab.getAttribute('data-tab');
      cards.forEach(function (card) {
        var show = card.getAttribute('data-category') === cat;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---------- Toast ---------- */
  var toast = $('#toast');
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2200);
  }

  /* ---------- Cart ---------- */
  var drawer = $('#cartDrawer');
  var overlay = $('#cartOverlay');
  var cartCount = $('#cartCount');
  var cartItemsEl = $('#cartItems');
  var cartEmpty = $('#cartEmpty');
  var cartContent = $('#cartContent');
  var orderSuccess = $('#orderSuccess');

  function openCart() {
    drawer.classList.add('open');
    overlay.classList.add('show');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    drawer.classList.remove('open');
    overlay.classList.remove('show');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  $('#cartOpenBtn').addEventListener('click', openCart);
  $('#cartCloseBtn').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCart(); });
  $('#heroOrderBtn').addEventListener('click', function () {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });
  $('#visitOrderBtn').addEventListener('click', function () {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });
  $('#emptyBrowseBtn').addEventListener('click', function () {
    closeCart();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });

  function selectedMethod() {
    var checked = document.querySelector('input[name="method"]:checked');
    return checked ? checked.value : 'delivery';
  }

  function cartTotals() {
    var subtotal = 0, count = 0;
    Object.keys(cart).forEach(function (id) {
      subtotal += cart[id].price * cart[id].qty;
      count += cart[id].qty;
    });
    var delivery = 0;
    if (selectedMethod() === 'delivery') delivery = subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
    return { subtotal: subtotal, count: count, delivery: delivery, total: subtotal + delivery };
  }

  function renderCart() {
    var t = cartTotals();
    cartCount.textContent = t.count;
    cartCount.classList.remove('bump');
    void cartCount.offsetWidth; // restart bump animation
    cartCount.classList.add('bump');
    cartEmpty.hidden = t.count > 0;
    cartContent.hidden = t.count === 0;
    if (t.count === 0) { orderSuccess.hidden = true; return; }

    cartItemsEl.innerHTML = '';
    Object.keys(cart).forEach(function (id) {
      var item = cart[id];
      var li = document.createElement('li');
      li.innerHTML =
        '<div><div class="cart-item-name"></div><div class="cart-item-price"></div></div>' +
        '<div class="qty-controls">' +
        '<button type="button" data-action="minus" aria-label="Remove one">−</button>' +
        '<span><strong>' + item.qty + '</strong></span>' +
        '<button type="button" data-action="plus" aria-label="Add one">+</button>' +
        '</div>';
      li.querySelector('.cart-item-name').textContent = item.name;
      li.querySelector('.cart-item-price').textContent = item.price + ' MAD each — ' + (item.price * item.qty) + ' MAD';
      li.querySelector('[data-action="minus"]').addEventListener('click', function () { changeQty(id, -1); });
      li.querySelector('[data-action="plus"]').addEventListener('click', function () { changeQty(id, 1); });
      cartItemsEl.appendChild(li);
    });

    $('#cartSubtotal').textContent = t.subtotal + ' MAD';
    $('#cartDelivery').textContent = t.delivery === 0 ? 'FREE' : t.delivery + ' MAD';
    $('#cartTotal').textContent = t.total + ' MAD';

    var note = $('#freeDeliveryNote');
    var bar = $('#deliveryProgressBar');
    if (selectedMethod() === 'delivery') {
      if (t.delivery === 0) {
        note.textContent = '🎉 You unlocked FREE delivery!';
      } else {
        note.textContent = 'Add ' + (FREE_DELIVERY_OVER - t.subtotal) + ' MAD more for free delivery.';
      }
      bar.style.width = Math.min(100, Math.round((t.subtotal / FREE_DELIVERY_OVER) * 100)) + '%';
    } else {
      note.textContent = 'Pickup selected — no delivery fee.';
      bar.style.width = '100%';
    }
  }

  function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id].qty += delta;
    if (cart[id].qty <= 0) delete cart[id];
    renderCart();
  }

  function addToCart(card, btn) {
    var id = card.getAttribute('data-id');
    var name = card.getAttribute('data-name');
    var price = parseInt(card.getAttribute('data-price'), 10);
    if (!cart[id]) cart[id] = { id: id, name: name, price: price, qty: 0 };
    cart[id].qty += 1;
    renderCart();
    showToast('✓ ' + name + ' added to your order');
    if (btn) {
      btn.classList.add('added');
      btn.textContent = 'Added ✓';
      setTimeout(function () {
        btn.classList.remove('added');
        btn.textContent = 'Add +';
      }, 900);
    }
  }

  $all('.btn-add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      addToCart(btn.closest('.menu-card'), btn);
    });
  });

  $('#cartClearBtn').addEventListener('click', function () {
    cart = {};
    renderCart();
    showToast('Order cleared');
  });

  /* Delivery / pickup toggle */
  $all('input[name="method"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      var isDelivery = selectedMethod() === 'delivery';
      $('#addressLabel').style.display = isDelivery ? '' : 'none';
      renderCart();
    });
  });

  /* ---------- Checkout ---------- */
  $('#checkoutForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var errorEl = $('#formError');
    var name = $('#checkoutName').value.trim();
    var phone = $('#checkoutPhone').value.trim();
    var method = selectedMethod();
    var address = $('#checkoutAddress').value.trim();
    var note = $('#checkoutNote').value.trim();
    var t = cartTotals();

    var error = '';
    if (t.count === 0) error = 'Your order is empty — add something from the menu first.';
    else if (name.length < 2) error = 'Please enter your full name.';
    else if (!/^[+0-9][0-9\s\-]{8,14}$/.test(phone)) error = 'Please enter a valid phone number, e.g. 06 12 34 56 78.';
    else if (method === 'delivery' && address.length < 5) error = 'Please enter your delivery address in Fès.';
    if (error) {
      errorEl.textContent = error;
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;

    var orderId = 'FP-' + String(Math.floor(1000 + Math.random() * 9000));
    $('#successName').textContent = name;
    $('#successOrderId').textContent = orderId;
    $('#successDetail').textContent =
      t.count + ' item' + (t.count > 1 ? 's' : '') + ' — ' + t.total + ' MAD total, ' +
      (method === 'delivery' ? 'delivered to ' + address : 'pickup at Avenue Hassan II, Fès') +
      '. We will call ' + phone + ' to confirm.' +
      (note ? ' Note: ' + note : '');
    cartContent.hidden = true;
    cartEmpty.hidden = true;
    orderSuccess.hidden = false;
    cart = {};
    cartCount.textContent = '0';
    this.reset();
    $('#addressLabel').style.display = '';
    showToast('🎉 Order ' + orderId + ' confirmed!');
  });

  $('#successCloseBtn').addEventListener('click', function () {
    orderSuccess.hidden = true;
    closeCart();
    renderCart();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Gallery lightbox ---------- */
  var lightbox = $('#lightbox');
  var lightboxImg = $('#lightboxImg');
  var lightboxCaption = $('#lightboxCaption');
  $all('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var img = item.querySelector('img');
      lightboxImg.src = img.src.replace('w=1200', 'w=1600');
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = item.querySelector('figcaption').textContent;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

  /* ---------- Open-now indicator ---------- */
  (function openNow() {
    var el = $('#openNow');
    if (!el) return;
    var now = new Date();
    var day = now.getDay(); // 0 = Sunday
    var hour = now.getHours() + now.getMinutes() / 60;
    var open, close;
    if (day === 0) { open = 9; close = 18; }
    else if (day === 6) { open = 9; close = 21; }
    else { open = 8; close = 20; }
    if (hour >= open && hour < close) {
      el.textContent = '● Open now — come and say hi!';
      el.classList.remove('closed');
    } else {
      el.textContent = '● Currently closed — opens at ' + open + ':00.';
      el.classList.add('closed');
    }
  })();

  /* ---------- Scroll reveal ---------- */
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $all('.reveal').forEach(function (el) { revealObserver.observe(el); });

  renderCart();
})();
