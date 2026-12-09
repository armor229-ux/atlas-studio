/* AMARA CAFÉ — menu, cart, checkout, nav, reveal */
'use strict';

/* ---------- Menu data ---------- */
var MENU = [
  { id: 1,  name: 'Espresso',         cat: 'coffee',    price: 14, desc: 'A short, strong shot of our house-roast single origin.' },
  { id: 2,  name: 'Cappuccino',       cat: 'coffee',    price: 18, desc: 'Espresso, steamed milk and a thick cloud of foam.' },
  { id: 3,  name: 'Nouss-Nouss',      cat: 'coffee',    price: 16, desc: 'The Moroccan classic — half coffee, half hot milk.' },
  { id: 4,  name: 'Latte',            cat: 'coffee',    price: 20, desc: 'Silky steamed milk over a double shot, lightly sweet.' },
  { id: 5,  name: 'Mocha',            cat: 'coffee',    price: 22, desc: 'Espresso, chocolate and steamed milk, topped with cream.' },
  { id: 6,  name: 'Mint Tea',         cat: 'tea',       price: 15, desc: 'Fresh mint and green tea, poured high the Moroccan way.' },
  { id: 7,  name: 'Orange Juice',     cat: 'tea',       price: 20, desc: 'Freshly squeezed oranges, served cold. (Juices & drinks)' },
  { id: 8,  name: 'Avocado Smoothie', cat: 'tea',       price: 28, desc: 'Avocado, milk, almonds and a touch of honey. (Juices & drinks)' },
  { id: 9,  name: 'Breakfast',        cat: 'breakfast', price: 45, desc: 'Msemen, eggs, cheese, olives, honey, orange juice & mint tea.' },
  { id: 10, name: 'Msemen',           cat: 'breakfast', price: 10, desc: 'Warm flaky Moroccan pancake, served with honey or cheese.' },
  { id: 11, name: 'Croissant',        cat: 'pastries',  price: 12, desc: 'Buttery, flaky, baked in-house every morning.' },
  { id: 12, name: 'Cake',             cat: 'pastries',  price: 25, desc: 'Cake of the day — ask your server for today’s flavour.' }
];

var FREE_DELIVERY_OVER = 150;
var DELIVERY_FEE = 15;
var cart = {}; /* id -> qty */
var activeCategory = 'coffee';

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
  MENU.filter(function (item) { return item.cat === activeCategory; })
    .forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'menu-card';
      card.innerHTML =
        '<h3></h3>' +
        '<p class="menu-desc"></p>' +
        '<div class="menu-foot"><span class="menu-price"></span>' +
        '<button class="add-btn" type="button">Add to order</button></div>';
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
  var free = subtotal >= FREE_DELIVERY_OVER;
  var delivery = ids.length === 0 ? 0 : (free ? 0 : DELIVERY_FEE);
  var total = subtotal + delivery;

  $('#deliveryNote').textContent = free
    ? '🎉 You unlocked FREE delivery!'
    : 'Free delivery on orders over 150 MAD — add ' + money(FREE_DELIVERY_OVER - subtotal) + ' more.';

  $('#cartSummary').innerHTML =
    '<div class="row"><span>Subtotal</span><span>' + money(subtotal) + '</span></div>' +
    '<div class="row"><span>Delivery</span><span class="' + (free && ids.length ? 'free' : '') + '">' +
    (ids.length === 0 ? money(0) : (free ? 'FREE' : money(delivery))) + '</span></div>' +
    '<div class="row total"><span>Total</span><span>' + money(total) + '</span></div>';

  $('#placeOrderBtn').disabled = ids.length === 0;
  $('#placeOrderBtn').textContent = ids.length === 0 ? 'Your order is empty' : 'Place Order — ' + money(total);
}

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
  if (address.value.trim().length < 5) {
    error.textContent = 'Please enter your full delivery address.';
    address.classList.add('invalid'); address.focus(); return;
  }

  var subtotal = cartSubtotal();
  var delivery = subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
  var total = subtotal + delivery;
  var orderNo = 'AM-' + String(Date.now()).slice(-6);

  $('#successName').textContent = name.value.trim();
  $('#successOrderNo').textContent = '#' + orderNo;
  $('#successTotal').textContent = money(total);
  $('#successPhone').textContent = phone.value.trim();
  $('#successAddress').textContent = address.value.trim();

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
