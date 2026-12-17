// ============================================================
// CRESCENDO - Global App JS
// ============================================================

// --- Data Store ---
const STORE = {
  products: [
    { id: 1, name: 'Earbud Y168A', brand: 'SONIX', category: 'earbuds', price: 270, oldPrice: 320, rating: 4.5, reviews: 1240, badge: 'new', image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Premium wireless earbuds with active noise cancellation and crystal clear sound.' },
    { id: 2, name: 'Pro X168', brand: 'NEXO', category: 'headphones', price: 250, oldPrice: 299, rating: 4.8, reviews: 870, badge: 'hot', image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Studio-quality over-ear headphones with 40-hour battery life.' },
    { id: 3, name: 'Speaker P168A', brand: 'BASSO', category: 'speakers', price: 240, oldPrice: null, rating: 4.3, reviews: 560, badge: null, image: 'https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Portable wireless speaker with 360° surround sound.' },
    { id: 4, name: 'Studio Max Pro', brand: 'SONIX', category: 'headphones', price: 389, oldPrice: 450, rating: 4.9, reviews: 2100, badge: 'sale', image: 'https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Professional studio monitoring headphones for audiophiles.' },
    { id: 5, name: 'BassBox 500', brand: 'BASSO', category: 'speakers', price: 180, oldPrice: 220, rating: 4.2, reviews: 340, badge: 'sale', image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Deep bass portable speaker for outdoor adventures.' },
    { id: 6, name: 'AirBud Lite', brand: 'NEXO', category: 'earbuds', price: 129, oldPrice: null, rating: 4.0, reviews: 780, badge: 'new', image: 'https://images.pexels.com/photos/8378725/pexels-photo-8378725.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Lightweight earbuds with 28-hour total battery life.' },
    { id: 7, name: 'SmartWatch X1', brand: 'TECHRON', category: 'accessories', price: 199, oldPrice: 249, rating: 4.6, reviews: 1450, badge: 'hot', image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Smart fitness tracker with health monitoring and GPS.' },
    { id: 8, name: 'Wireless Charger Pro', brand: 'TECHRON', category: 'accessories', price: 69, oldPrice: 89, rating: 4.4, reviews: 920, badge: null, image: 'https://images.pexels.com/photos/4526414/pexels-photo-4526414.jpeg?auto=compress&cs=tinysrgb&w=400', desc: '15W fast wireless charger compatible with all Qi devices.' },
    { id: 9, name: 'Noise Canceller X', brand: 'SONIX', category: 'headphones', price: 310, oldPrice: 380, rating: 4.7, reviews: 630, badge: 'sale', image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Industry-leading noise cancellation with premium sound profile.' },
    { id: 10, name: 'Mini Speaker Go', brand: 'BASSO', category: 'speakers', price: 89, oldPrice: null, rating: 4.1, reviews: 415, badge: 'new', image: 'https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Ultra-compact speaker that packs a powerful punch.' },
    { id: 11, name: 'Cable Braided USB-C', brand: 'TECHRON', category: 'accessories', price: 29, oldPrice: null, rating: 4.3, reviews: 2300, badge: null, image: 'https://images.pexels.com/photos/4526407/pexels-photo-4526407.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Durable braided USB-C cable with fast charging support.' },
    { id: 12, name: 'Headphone Stand', brand: 'NEXO', category: 'accessories', price: 45, oldPrice: 60, rating: 4.5, reviews: 560, badge: null, image: 'https://images.pexels.com/photos/3945667/pexels-photo-3945667.jpeg?auto=compress&cs=tinysrgb&w=400', desc: 'Premium aluminum headphone stand with cable management.' },
  ],

  orders: [
    { id: '#ORD-001', date: '2026-06-28', status: 'delivered', items: 3, total: 760 },
    { id: '#ORD-002', date: '2026-07-01', status: 'shipped', items: 1, total: 250 },
    { id: '#ORD-003', date: '2026-07-05', status: 'processing', items: 2, total: 439 },
    { id: '#ORD-004', date: '2026-07-07', status: 'pending', items: 1, total: 69 },
  ],

  users: [
    { id: 1, name: 'Ali Rezaei', email: 'ali@example.com', role: 'admin', status: 'active', joined: '2025-01-10', orders: 14 },
    { id: 2, name: 'Sara Mohammadi', email: 'sara@example.com', role: 'user', status: 'active', joined: '2025-03-22', orders: 7 },
    { id: 3, name: 'Reza Hosseini', email: 'reza@example.com', role: 'user', status: 'inactive', joined: '2025-05-05', orders: 2 },
    { id: 4, name: 'Mina Karimi', email: 'mina@example.com', role: 'user', status: 'active', joined: '2026-01-15', orders: 5 },
  ]
};

// --- State ---
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
let currentUser = JSON.parse(localStorage.getItem('user') || 'null');

function saveCart() { localStorage.setItem('cart', JSON.stringify(cart)); updateNavBadges(); }
function saveWishlist() { localStorage.setItem('wishlist', JSON.stringify(wishlist)); updateNavBadges(); }

// --- Cart ---
function addToCart(productId, qty = 1) {
  const product = STORE.products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(c => c.id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ ...product, qty });
  saveCart();
  showToast(`<i class="bi bi-cart-check-fill text-success toast-icon"></i>`, `"${product.name}" added to cart!`);
}
function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  saveCart();
  renderCart && renderCart();
}
function updateCartQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart && renderCart();
}
function cartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }

// --- Wishlist ---
function toggleWishlist(productId) {
  const product = STORE.products.find(p => p.id === productId);
  if (!product) return;
  const idx = wishlist.findIndex(w => w.id === productId);
  if (idx >= 0) {
    wishlist.splice(idx, 1);
    showToast('', `Removed from wishlist`);
  } else {
    wishlist.push(product);
    showToast('', `"${product.name}" added to wishlist!`);
  }
  saveWishlist();
  return idx < 0;
}
function isWishlisted(productId) { return wishlist.some(w => w.id === productId); }

// --- Badges ---
function updateNavBadges() {
  document.querySelectorAll('.cart-badge-count').forEach(el => {
    el.textContent = cartCount();
    el.style.display = cartCount() > 0 ? 'flex' : 'none';
  });
  document.querySelectorAll('.wish-badge-count').forEach(el => {
    el.textContent = wishlist.length;
    el.style.display = wishlist.length > 0 ? 'flex' : 'none';
  });
}

// --- Toast ---
function showToast(iconHtml, message, type = 'success') {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast-custom';
    document.body.appendChild(toast);
  }
  const color = type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#7c3aed';
  toast.innerHTML = `
    <div style="width:36px;height:36px;background:${color}22;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
      <i class="bi bi-${type === 'success' ? 'check-circle-fill' : 'info-circle-fill'}" style="color:${color};font-size:18px"></i>
    </div>
    <span class="toast-msg">${message}</span>`;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// --- Stars HTML ---
function starsHtml(rating) {
  let s = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) s += '<i class="bi bi-star-fill"></i>';
    else if (rating >= i - 0.5) s += '<i class="bi bi-star-half"></i>';
    else s += '<i class="bi bi-star"></i>';
  }
  return s;
}

// --- Product Card ---
function productCardHtml(p) {
  const wishlisted = isWishlisted(p.id);
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return `
  <div class="product-card h-100" onclick="window.location='product-detail.html?id=${p.id}'">
    <div class="product-card-img">
      ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge}</span>` : ''}
      <div class="product-actions">
        <button class="btn-icon ${wishlisted ? 'active' : ''}" onclick="event.stopPropagation();handleWishlistClick(this,${p.id})" title="Wishlist">
          <i class="bi bi-heart${wishlisted ? '-fill' : ''}"></i>
        </button>
        <button class="btn-icon" onclick="event.stopPropagation();window.location='product-detail.html?id=${p.id}'" title="Quick View">
          <i class="bi bi-eye"></i>
        </button>
      </div>
      <img src="${p.image}" alt="${p.name}" loading="lazy">
    </div>
    <div class="product-card-body">
      <div class="product-brand">${p.brand}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-rating">
        <div class="stars">${starsHtml(p.rating)}</div>
        <span class="rating-count">(${p.reviews.toLocaleString()})</span>
      </div>
      <div class="product-price">
        <span class="price-current">$${p.price.toFixed(0)} USD</span>
        ${p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span><span class="price-discount">-${discount}%</span>` : ''}
        <button class="btn-add-cart ms-auto" onclick="event.stopPropagation();addToCart(${p.id})" title="Add to cart">
          <i class="bi bi-cart-plus"></i>
        </button>
      </div>
    </div>
  </div>`;
}

function handleWishlistClick(btn, id) {
  const added = toggleWishlist(id);
  const icon = btn.querySelector('i');
  icon.className = `bi bi-heart${added ? '-fill' : ''}`;
  btn.classList.toggle('active', added);
}

// --- Navbar active link ---
function setActiveNavLink() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link-custom').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) a.classList.add('active');
    else a.classList.remove('active');
  });
}

// --- Navbar scroll effect ---
function initNavbarScroll() {
  const nav = document.querySelector('.navbar-custom');
  if (!nav) return;
  const handler = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', handler);
  handler();
}

// --- Auth state in nav ---
function updateAuthNav() {
  const guestEls = document.querySelectorAll('.nav-guest');
  const userEls = document.querySelectorAll('.nav-user');
  const userNameEls = document.querySelectorAll('.nav-username');
  if (currentUser) {
    guestEls.forEach(el => el.style.display = 'none');
    userEls.forEach(el => el.style.display = 'flex');
    userNameEls.forEach(el => el.textContent = currentUser.name.split(' ')[0]);
  } else {
    guestEls.forEach(el => el.style.display = 'flex');
    userEls.forEach(el => el.style.display = 'none');
  }
}

function logout() {
  currentUser = null;
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  setActiveNavLink();
  updateNavBadges();
  updateAuthNav();
});
