/* AMARA CAFÉ — menu, cart, checkout, nav, open-hours, reveal */
'use strict';

/* ---------- Menu data (prices in MAD — do not change) ---------- */
var MENU = [
  { id: 1,  name: 'Espresso',         cat: 'coffee',    price: 14, desc: 'A short, strong shot of our house-roast single origin.', img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=900&q=80' },
  { id: 2,  name: 'Cappuccino',       cat: 'coffee',    price: 18, desc: 'Espresso, steamed milk and a thick cloud of foam.', img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=900&q=80' },
  { id: 3,  name: 'Nouss-Nouss',      cat: 'coffee',    price: 16, desc: 'The Moroccan classic — half coffee, half hot milk.', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80' },
  { id: 4,  name: 'Latte',            cat: 'coffee',    price: 20, desc: 'Silky steamed milk over a double shot, lightly sweet.', img: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=900&q=80' },
  { id: 5,  name: 'Mocha',            cat: 'coffee',    price: 22, desc: 'Espresso, chocolate and steamed milk, topped with cream.', img: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=900&q=80' },
  { id: 6,  name: 'Mint Tea',         cat: 'tea',       price: 15, desc: 'Fresh mint and green tea, poured high the Moroccan way.', img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=900&q=80' },
  { id: 7,  name: 'Orange Juice',     cat: 'tea',       price: 20, desc: 'Freshly squeezed oranges, served cold. (Juices & drinks)', img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=900&q=80' },
  { id: 8,  name: 'Avocado Smoothie', cat: 'tea',       price: 28, desc: 'Avocado, milk, almonds and a touch of honey. (Juices & drinks)', img: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=900&q=80' },
  { id: 9,  name: 'Breakfast',        cat: 'breakfast', price: 45, desc: 'Msemen, eggs, cheese, olives, honey, orange juice & mint tea.', img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=900&q=80' },
  { id: 10, name: 'Msemen',           cat: 'breakfast', price: 10, desc: 'Warm flaky Moroccan pancake, served with honey or cheese.', img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=900&q=80' },
  { id: 11, name: 'Croissant',        cat: 'pastries',  price: 12, desc: 'Buttery, flaky, baked in-house every morning.', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=80' },
  { id: 12, name: 'Cake',             cat: 'pastries',  price: 25, desc: 'Cake of the day — ask your server for today’s flavour.', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=80' }
];

var CAT_LABELS = { coffee: 'Coffee', tea: 'Tea & Juices', breakfast: 'Breakfast', pastries: 'Pastries' };
var FREE_DELIVERY_OVER = 150;
var DELIVERY_FEE = 15;
var cart = {}; /* id -> qty */
var activeCategory = 'all';

/* ---------- Helpers ---------- */
function $(sel) { return document.querySelector(sel); }
function money(n) { return n + ' MAD'; }

var toastTimer = null;
function showToast(msg) {
  var t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
}

/* ---------- Menu rendering + tabs ---------- */
function renderMenu() {
  var grid = $('#menuGrid');
  grid.innerHTML = '';
  MENU.filter(function (item) {
      return activeCategory === 'all' || item.cat === activeCategory;
    })
    .forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'menu-card';
      card.innerHTML =
        '<div class="menu-photo"><img alt="" loading="lazy"><span class="menu-cat"></span></div>' +
        '<div class="menu-body"><h3></h3>' +
        '<p class="menu-desc"></p>' +
        '<div class="menu-foot"><span class="menu-price"></span>' +
        '<button class="add-btn" type="button">Add to order</button></div></div>';
      var img = card.querySelector('.menu-photo img');
      img.src = item.img;
      img.alt = item.name + ' at Amara Café';
      card.querySelector('.menu-cat').textContent = CAT_LABELS[item.cat];
      card.querySelector('h3').textContent = item.name;
      card.querySelector('.menu-desc').textContent = item.desc;
      card.querySelector('.menu-price').textContent = money(item.price);
      card.querySelector('.add-btn').addEventListener('click', function () {
        addToCart(item.id);
      });
      grid.appendChild(card);
    });
}

document.querySelectorAll('.tab').forEach(function (tab) {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.tab').forEach(function (t) {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    activeCategory = tab.getAttribute('data-category');
    renderMenu();
  });
});

/* ---------- Cart ---------- */
function cartCount() {
  return Object.keys(cart).reduce(function (sum, id) { return sum + cart[id]; }, 0);
}
function cartSubtotal() {
  return Object.keys(cart).reduce(function (sum, id) {
    var item = MENU.find(function (m) { return m.id === Number(id); });
    return sum + (item ? item.price * cart[id] : 0);
  }, 0);
}
function orderType() {
  var checked = document.querySelector('input[name="orderType"]:checked');
  return checked ? checked.value : 'delivery';
}
function deliveryFee(subtotal, count) {
  if (count === 0) return 0;
  if (orderType() === 'pickup') return 0;
  return subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  var item = MENU.find(function (m) { return m.id === id; });
  showToast(item.name + ' added to your order ✓');
}

function setQty(id, qty) {
  if (qty <= 0) { delete cart[id]; } else { cart[id] = qty; }
  renderCart();
}

function renderCart() {
  $('#cartCount').textContent = cartCount();

  var box = $('#cartItems');
  box.innerHTML = '';
  var ids = Object.keys(cart);
  if (ids.length === 0) {
    box.innerHTML = '<p class="cart-empty">Your order is empty.<br>Add something tasty from the menu!</p>';
  }
  ids.forEach(function (id) {
    var item = MENU.find(function (m) { return m.id === Number(id); });
    if (!item) return;
    var qty = cart[id];
    var row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML =
      '<div class="cart-item-info"><strong></strong><span></span></div>' +
      '<div class="qty-controls">' +
      '<button type="button" class="qty-minus" aria-label="Decrease quantity">−</button>' +
      '<span class="qty-num"></span>' +
      '<button type="button" class="qty-plus" aria-label="Increase quantity">+</button>' +
      '</div><span class="cart-item-total"></span>';
    row.querySelector('strong').textContent = item.name;
    row.querySelector('.cart-item-info span').textContent = money(item.price) + ' each';
    row.querySelector('.qty-num').textContent = qty;
    row.querySelector('.cart-item-total').textContent = money(item.price * qty);
    row.querySelector('.qty-minus').addEventListener('click', function () { setQty(item.id, qty - 1); });
    row.querySelector('.qty-plus').addEventListener('click', function () { setQty(item.id, qty + 1); });
    box.appendChild(row);
  });

  var subtotal = cartSubtotal();
  var count = ids.length;
  var fee = deliveryFee(subtotal, count);
  var free = orderType() === 'pickup' || (count > 0 && subtotal >= FREE_DELIVERY_OVER);
  var total = subtotal + fee;

  $('#deliveryNote').textContent = count === 0
    ? 'Free delivery on orders over 150 MAD.'
    : (orderType() === 'pickup'
      ? 'Pickup at Avenue Hassan II, Fès — ready in about 20 minutes.'
      : (free
        ? '🎉 You unlocked FREE delivery!'
        : 'Free delivery on orders over 150 MAD — add ' + money(FREE_DELIVERY_OVER - subtotal) + ' more.'));

  $('#cartSummary').innerHTML =
    '<div class="row"><span>Subtotal</span><span>' + money(subtotal) + '</span></div>' +
    '<div class="row"><span>' + (orderType() === 'pickup' ? 'Pickup' : 'Delivery') + '</span><span class="' + (free && count ? 'free' : '') + '">' +
    (count === 0 ? money(0) : (free ? 'FREE' : money(fee))) + '</span></div>' +
    '<div class="row total"><span>Total</span><span>' + money(total) + '</span></div>';

  var btn = $('#placeOrderBtn');
  btn.disabled = count === 0;
  btn.textContent = count === 0 ? 'Your order is empty' : 'Place Order — ' + money(total);
}

document.querySelectorAll('input[name="orderType"]').forEach(function (radio) {
  radio.addEventListener('change', function () {
    var isPickup = orderType() === 'pickup';
    var label = $('#addressLabel');
    label.childNodes[0].textContent = isPickup ? 'Your name for pickup ' : 'Delivery address ';
    $('#custAddress').placeholder = isPickup
      ? 'Not needed for pickup'
      : 'Street, neighbourhood, Fès';
    $('#custAddress').disabled = isPickup;
    renderCart();
  });
});

/* ---------- Cart drawer open/close ---------- */
function openCart() {
  $('#cartDrawer').classList.add('open');
  $('#drawerOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  $('#cartDrawer').classList.remove('open');
  $('#drawerOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
$('#cartOpenBtn').addEventListener('click', openCart);
$('#cartCloseBtn').addEventListener('click', closeCart);
$('#drawerOverlay').addEventListener('click', closeCart);
$('#footerOrderBtn').addEventListener('click', function () {
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});
$('#heroAddBtn').addEventListener('click', function () { addToCart(3); openCart(); });
$('#signatureAddBtn').addEventListener('click', function () { addToCart(3); openCart(); });
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeCart();
});

/* ---------- Checkout ---------- */
function validPhone(p) {
  var digits = p.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 13;
}

$('#checkoutForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var name = $('#custName');
  var phone = $('#custPhone');
  var address = $('#custAddress');
  var error = $('#formError');
  [name, phone, address].forEach(function (f) { f.classList.remove('invalid'); });
  error.textContent = '';

  if (cartCount() === 0) {
    error.textContent = 'Your order is empty — add something from the menu first.';
    return;
  }
  if (name.value.trim().length < 2) {
    error.textContent = 'Please enter your full name.';
    name.classList.add('invalid'); name.focus(); return;
  }
  if (!validPhone(phone.value)) {
    error.textContent = 'Please enter a valid phone number (at least 9 digits).';
    phone.classList.add('invalid'); phone.focus(); return;
  }
  if (orderType() === 'delivery' && address.value.trim().length < 5) {
    error.textContent = 'Please enter your full delivery address.';
    address.classList.add('invalid'); address.focus(); return;
  }

  var subtotal = cartSubtotal();
  var fee = deliveryFee(subtotal, cartCount() > 0 ? 1 : 0);
  var total = subtotal + fee;
  var orderNo = 'AM-' + String(Date.now()).slice(-6);

  $('#successName').textContent = name.value.trim();
  $('#successOrderNo').textContent = '#' + orderNo;
  $('#successTotal').textContent = money(total);
  $('#successPhone').textContent = phone.value.trim();
  $('#successAddress').textContent = orderType() === 'pickup'
    ? 'Pickup at Amara Café, Avenue Hassan II, Fès'
    : address.value.trim();

  $('#checkoutForm').hidden = true;
  $('#orderSuccess').hidden = false;
  cart = {};
  renderCart();
  showToast('Order confirmed — thank you! ✓');
});

$('#newOrderBtn').addEventListener('click', function () {
  $('#orderSuccess').hidden = true;
  $('#checkoutForm').hidden = false;
  $('#checkoutForm').reset();
  $('#custAddress').disabled = false;
  $('#addressLabel').childNodes[0].textContent = 'Delivery address ';
  $('#formError').textContent = '';
  closeCart();
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});

/* ---------- Mobile hamburger ---------- */
var hamburger = $('#hamburger');
var nav = $('#mainNav');
hamburger.addEventListener('click', function () {
  var open = nav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  hamburger.textContent = open ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    nav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.textContent = '☰';
  });
});

/* ---------- Sticky header shadow ---------- */
var header = $('#siteHeader');
window.addEventListener('scroll', function () {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* ---------- Open-now badge + today's hours ---------- */
/* Mon–Fri 7–22, Sat 8–23, Sun 8–21 */
var HOURS = [
  { day: 'Sunday',    open: 8,  close: 21, row: 2 },
  { day: 'Monday',    open: 7,  close: 22, row: 0 },
  { day: 'Tuesday',   open: 7,  close: 22, row: 0 },
  { day: 'Wednesday', open: 7,  close: 22, row: 0 },
  { day: 'Thursday',  open: 7,  close: 22, row: 0 },
  { day: 'Friday',    open: 7,  close: 22, row: 0 },
  { day: 'Saturday',  open: 8,  close: 23, row: 1 }
];
(function updateHours() {
  var now = new Date();
  var today = HOURS[now.getDay()];
  var hour = now.getHours() + now.getMinutes() / 60;
  var isOpen = hour >= today.open && hour < today.close;
  var badge = $('#openBadge');
  badge.textContent = isOpen ? 'Open now · until ' + today.close + ':00' : 'Closed · opens ' + today.open + ':00';
  badge.classList.toggle('closed', !isOpen);
  var line = $('#todayLine');
  line.textContent = isOpen
    ? 'Today (' + today.day + ') we are open until ' + today.close + ':00.'
    : 'Today (' + today.day + ') we open at ' + today.open + ':00.';
  line.classList.toggle('closed-now', !isOpen);
  var rows = document.querySelectorAll('.hours-table tr');
  if (rows[today.row]) rows[today.row].classList.add('today');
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
document.querySelectorAll('.reveal').forEach(function (el) {
  revealObserver.observe(el);
});

/* ---------- Init ---------- */
renderMenu();
renderCart();
