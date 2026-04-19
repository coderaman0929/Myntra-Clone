// ===== PRODUCTS WITH REAL UNSPLASH IMAGES =====
const ALL_PRODUCTS = [
  // MEN
  { id:1,  category:'men',        brand:'Roadster',       name:'Slim Fit Casual Shirt — Blue Check',      img:'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop&q=80', price:799,  original:1599, discount:50, rating:4.3, reviews:1245 },
  { id:2,  category:'men',        brand:'HRX by Hrithik', name:'Men Solid Round Neck T-Shirt',             img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop&q=80', price:499,  original:999,  discount:50, rating:4.5, reviews:3201 },
  { id:3,  category:'men',        brand:"Levi's",         name:"511 Slim Fit Mid-Rise Jeans",              img:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop&q=80', price:2099, original:3999, discount:47, rating:4.6, reviews:892  },
  { id:4,  category:'men',        brand:'Nike',           name:'Dri-FIT Running Tee',                      img:'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=500&fit=crop&q=80', price:1499, original:2499, discount:40, rating:4.7, reviews:567  },
  { id:5,  category:'men',        brand:'US Polo',        name:'Men Polo Neck Regular T-Shirt',            img:'https://images.unsplash.com/photo-1625910513465-5ef7e7b3acb3?w=400&h=500&fit=crop&q=80', price:999,  original:1799, discount:44, rating:4.2, reviews:741  },
  { id:6,  category:'men',        brand:'Puma',           name:'Men Graphic Printed Hoodie',               img:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=500&fit=crop&q=80', price:1799, original:2999, discount:40, rating:4.4, reviews:329  },

  // WOMEN
  { id:7,  category:'women',      brand:'W',              name:'Floral Print Straight Kurta',              img:'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=400&h=500&fit=crop&q=80', price:699,  original:1499, discount:53, rating:4.5, reviews:2341 },
  { id:8,  category:'women',      brand:'Biba',           name:'Embroidered A-Line Kurta',                 img:'https://images.unsplash.com/photo-1594938298603-c8148c4b4d37?w=400&h=500&fit=crop&q=80', price:1199, original:2499, discount:52, rating:4.6, reviews:1876 },
  { id:9,  category:'women',      brand:'H&M',            name:'Wide-Leg Linen Blend Trousers',            img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=500&fit=crop&q=80', price:1499, original:2499, discount:40, rating:4.3, reviews:654  },
  { id:10, category:'women',      brand:'Mango',          name:'Women Tailored Fitted Blazer',             img:'https://images.unsplash.com/photo-1548624149-f9b7d1f2d2a4?w=400&h=500&fit=crop&q=80', price:2999, original:5999, discount:50, rating:4.7, reviews:412  },
  { id:11, category:'women',      brand:'Zara',           name:'Printed Flared Co-Ord Set',                img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop&q=80', price:2199, original:3999, discount:45, rating:4.4, reviews:789  },
  { id:12, category:'women',      brand:'Only',           name:'Women Floral Midi Dress',                  img:'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=400&h=500&fit=crop&q=80', price:999,  original:1999, discount:50, rating:4.2, reviews:1102 },

  // KIDS
  { id:13, category:'kids',       brand:'H&M Kids',       name:'Printed Cotton Round Neck T-Shirt',        img:'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&h=500&fit=crop&q=80', price:399,  original:699,  discount:43, rating:4.3, reviews:543  },
  { id:14, category:'kids',       brand:'UCB Kids',       name:'Solid Cargo Joggers',                      img:'https://images.unsplash.com/photo-1555009393-f20bdb245c4d?w=400&h=500&fit=crop&q=80', price:699,  original:1299, discount:46, rating:4.5, reviews:321  },
  { id:15, category:'kids',       brand:'Max Kids',       name:'Sequin Party Wear Dress',                  img:'https://images.unsplash.com/photo-1471286174890-9c112ac6b789?w=400&h=500&fit=crop&q=80', price:599,  original:999,  discount:40, rating:4.4, reviews:234  },

  // FOOTWEAR
  { id:16, category:'footwear',   brand:'Nike',           name:'Air Max 270 React Sneakers',               img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop&q=80', price:7999, original:11999,discount:33, rating:4.8, reviews:2341 },
  { id:17, category:'footwear',   brand:'Adidas',         name:'Ultraboost 22 Running Shoes',              img:'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=500&fit=crop&q=80', price:8499, original:12999,discount:35, rating:4.7, reviews:1567 },
  { id:18, category:'footwear',   brand:'Puma',           name:'Suede Classic XXI Sneakers',               img:'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop&q=80', price:3499, original:5999, discount:42, rating:4.5, reviews:876  },
  { id:19, category:'footwear',   brand:'Steve Madden',   name:'Women Block Heel Sandals',                 img:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop&q=80', price:2499, original:4999, discount:50, rating:4.3, reviews:432  },
  { id:20, category:'footwear',   brand:'Clarks',         name:'Men Derby Formal Leather Shoes',           img:'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&h=500&fit=crop&q=80', price:3299, original:5499, discount:40, rating:4.6, reviews:654  },

  // BEAUTY
  { id:21, category:'beauty',     brand:'Maybelline',     name:'Fit Me Matte + Poreless Foundation',       img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=500&fit=crop&q=80', price:499,  original:799,  discount:38, rating:4.4, reviews:5432 },
  { id:22, category:'beauty',     brand:"L'Oreal",        name:'Revitalift Day Cream SPF 15',              img:'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=500&fit=crop&q=80', price:699,  original:1199, discount:42, rating:4.3, reviews:2341 },
  { id:23, category:'beauty',     brand:'Lakme',          name:'9-to-5 Primer + Lipstick Combo',           img:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=500&fit=crop&q=80', price:349,  original:599,  discount:42, rating:4.5, reviews:3210 },

  // ACCESSORIES
  { id:24, category:'accessories',brand:'Fossil',         name:'Minimalist Leather Strap Watch',           img:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop&q=80', price:4999, original:8999, discount:44, rating:4.7, reviews:876  },
  { id:25, category:'accessories',brand:'Lavie',          name:'Structured Tote Bag — Tan',                img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop&q=80', price:1499, original:2999, discount:50, rating:4.4, reviews:1234 },
  { id:26, category:'accessories',brand:'Ray-Ban',        name:'Classic Wayfarer Sunglasses',              img:'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop&q=80', price:3999, original:6999, discount:43, rating:4.8, reviews:987  },

  // SPORTS
  { id:27, category:'sports',     brand:'Nike',           name:'Pro Compression Training Tights',          img:'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400&h=500&fit=crop&q=80', price:1799, original:2999, discount:40, rating:4.6, reviews:543  },
  { id:28, category:'sports',     brand:'Adidas',         name:'Tiro 23 Zip-Up Track Jacket',              img:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop&q=80', price:2499, original:3999, discount:37, rating:4.5, reviews:432  },
  { id:29, category:'sports',     brand:'Reebok',         name:'CrossFit Nano X3 Training Shoes',          img:'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=500&fit=crop&q=80', price:3999, original:6499, discount:38, rating:4.4, reviews:321  },

  // HOME
  { id:30, category:'home',       brand:'Spaces',         name:'Premium 300TC Cotton Bedsheet Set',        img:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=500&fit=crop&q=80', price:999,  original:1999, discount:50, rating:4.5, reviews:1876 },
  { id:31, category:'home',       brand:'Maspar',         name:'Block Print Cushion Covers — Set of 5',    img:'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=500&fit=crop&q=80', price:599,  original:999,  discount:40, rating:4.3, reviews:765  },
  { id:32, category:'home',       brand:"D'Decor",        name:'Floral Blackout Curtains — Set of 2',      img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=500&fit=crop&q=80', price:1799, original:2999, discount:40, rating:4.4, reviews:543  },
];

const SIZES = {
  men:['S','M','L','XL','XXL'], women:['XS','S','M','L','XL'],
  kids:['3-4Y','5-6Y','7-8Y','9-10Y'], footwear:['6','7','8','9','10'],
  beauty:['30ml','50ml','Full Size'], accessories:['Free Size'],
  sports:['S','M','L','XL'], home:['Single','Double','King']
};

// ===== STATE =====
let cart      = JSON.parse(localStorage.getItem('m_cart')  || '[]');
let wishlist  = JSON.parse(localStorage.getItem('m_wish')  || '[]');
let displayed = 8;
let filtered  = [...ALL_PRODUCTS];
let selSize   = '';

// ===== BOOT =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateBadges();
  heroSlider();
  initNavbar();
  initSidebar();
  initFilters();
  initDrawers();
  initModal();
  initCats();
  initBackToTop();
  initSearch();
});

// ===== HERO SLIDER =====
function heroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.dot');
  let cur = 0, timer;

  const go = n => {
    slides[cur].classList.remove('active');
    dots[cur].classList.remove('active');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('active');
    dots[cur].classList.add('active');
  };

  const play = () => { timer = setInterval(() => go(cur + 1), 4500); };
  const reset = () => { clearInterval(timer); play(); };

  document.getElementById('heroPrev').onclick = () => { reset(); go(cur - 1); };
  document.getElementById('heroNext').onclick = () => { reset(); go(cur + 1); };
  dots.forEach((d, i) => d.onclick = () => { reset(); go(i); });
  play();
}

// ===== NAVBAR =====
function initNavbar() {
  const nb = document.getElementById('navbar');
  window.addEventListener('scroll', () => nb.classList.toggle('scrolled', scrollY > 50));
  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      el.classList.add('active');
    });
  });
}

// ===== SIDEBAR =====
function initSidebar() {
  const sb  = document.getElementById('sidebar');
  const ov  = document.getElementById('sidebarOverlay');
  const open  = () => { sb.classList.add('open'); ov.classList.add('active'); document.body.style.overflow = 'hidden'; };
  const close = () => { sb.classList.remove('open'); ov.classList.remove('active'); document.body.style.overflow = ''; };
  document.getElementById('hamburger').onclick  = open;
  document.getElementById('closeSidebar').onclick = close;
  ov.onclick = close;
}

// ===== FILTERS & SORT =====
function initFilters() {
  document.getElementById('filterTabs').addEventListener('click', e => {
    const tab = e.target.closest('.ftab');
    if (!tab) return;
    document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    displayed = 8;
    applyAndRender();
  });
  document.getElementById('sortSelect').addEventListener('change', () => { displayed = 8; applyAndRender(); });
  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    displayed += 8;
    renderProducts();
    if (displayed >= filtered.length) document.getElementById('loadMoreBtn').style.display = 'none';
  });
}

function applyAndRender() {
  const f = document.querySelector('.ftab.active')?.dataset.filter || 'all';
  const s = document.getElementById('sortSelect').value;
  filtered = ALL_PRODUCTS.filter(p => f === 'all' || p.category === f);
  if (s === 'price-low')  filtered.sort((a,b) => a.price - b.price);
  if (s === 'price-high') filtered.sort((a,b) => b.price - a.price);
  if (s === 'discount')   filtered.sort((a,b) => b.discount - a.discount);
  if (s === 'rating')     filtered.sort((a,b) => b.rating - a.rating);
  document.getElementById('loadMoreBtn').style.display = 'block';
  renderProducts();
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const show = filtered.slice(0, displayed);

  grid.innerHTML = show.map(p => {
    const inWish = wishlist.some(w => w.id === p.id);
    return `
    <div class="product-card" data-id="${p.id}">
      <div class="p-img-wrap">
        <img class="p-img" src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop&q=80'"/>
        ${p.discount >= 50 ? '<span class="p-badge">TOP DEAL</span>' : p.discount >= 40 ? '<span class="p-badge">SALE</span>' : ''}
        <button class="p-wish ${inWish ? 'active' : ''}" data-id="${p.id}" title="${inWish ? 'Remove from wishlist' : 'Add to wishlist'}">
          ${inWish ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="p-info">
        <div class="p-brand">${p.brand}</div>
        <div class="p-name">${p.name}</div>
        <div class="p-rating">
          <span class="stars-bar">★ ${p.rating}</span>
          <span class="r-count">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="p-price">
          <span class="p-cur">₹${p.price.toLocaleString()}</span>
          <span class="p-orig">₹${p.original.toLocaleString()}</span>
          <span class="p-disc">(${p.discount}% OFF)</span>
        </div>
      </div>
      <div class="p-quickadd" data-id="${p.id}">ADD TO BAG</div>
    </div>`;
  }).join('');

  if (displayed >= filtered.length) document.getElementById('loadMoreBtn').style.display = 'none';

  // Events
  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('.p-wish') || e.target.closest('.p-quickadd')) return;
      openModal(+card.dataset.id);
    });
  });
  grid.querySelectorAll('.p-wish').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); toggleWish(+btn.dataset.id); }));
  grid.querySelectorAll('.p-quickadd').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); quickAdd(+btn.dataset.id); }));
}

// ===== CATEGORY CLICK =====
function initCats() {
  document.querySelectorAll('.cat-item').forEach(c => {
    c.addEventListener('click', () => {
      const f = c.dataset.filter;
      document.querySelectorAll('.ftab').forEach(t => {
        t.classList.toggle('active', t.dataset.filter === f || (f === 'all' && t.dataset.filter === 'all'));
      });
      // set closest tab
      const tab = document.querySelector(`.ftab[data-filter="${f}"]`);
      if (tab) { document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active')); tab.classList.add('active'); }
      displayed = 8;
      applyAndRender();
      document.getElementById('products').scrollIntoView({ behavior:'smooth' });
    });
  });
}

// ===== MODAL =====
function initModal() {
  document.getElementById('modalClose').onclick = closeModal;
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target.id === 'modalOverlay') closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

function openModal(id) {
  const p = ALL_PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const sizes = SIZES[p.category] || ['Free Size'];
  selSize = sizes[0];
  const inWish = wishlist.some(w => w.id === p.id);

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-inner">
      <div class="modal-img">
        <img src="${p.img}" alt="${p.name}" 
          onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop'"/>
      </div>
      <div class="modal-details">
        <div class="m-brand">${p.brand}</div>
        <div class="m-name">${p.name}</div>
        <div class="m-rating">
          <span class="rating-pill">★ ${p.rating}</span>
          <span style="color:#aaa;font-size:.8rem">${p.reviews.toLocaleString()} Ratings & Reviews</span>
        </div>
        <div class="m-price-big">₹${p.price.toLocaleString()}</div>
        <div class="m-price-row">
          <span class="m-orig">MRP ₹${p.original.toLocaleString()}</span>
          <span class="m-disc">${p.discount}% OFF</span>
        </div>
        <div class="size-lbl">Select Size</div>
        <div class="size-opts">
          ${sizes.map((s, i) => `<button class="sz-btn ${i===0?'active':''}" data-sz="${s}">${s}</button>`).join('')}
        </div>
        <div class="m-actions">
          <button class="btn-addbag" id="mAddBag">🛍️ &nbsp;Add to Bag</button>
          <button class="btn-wish2" id="mAddWish">${inWish ? '❤️ &nbsp;Wishlisted' : '🤍 &nbsp;Wishlist'}</button>
        </div>
      </div>
    </div>`;

  document.querySelectorAll('.sz-btn').forEach(b => b.onclick = function() {
    document.querySelectorAll('.sz-btn').forEach(x => x.classList.remove('active'));
    this.classList.add('active');
    selSize = this.dataset.sz;
  });
  document.getElementById('mAddBag').onclick  = () => { addToCart(p, selSize); closeModal(); };
  document.getElementById('mAddWish').onclick = () => {
    toggleWish(p.id);
    document.getElementById('mAddWish').innerHTML = wishlist.some(w=>w.id===p.id) ? '❤️ &nbsp;Wishlisted' : '🤍 &nbsp;Wishlist';
  };

  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// ===== CART =====
function quickAdd(id) {
  const p = ALL_PRODUCTS.find(x => x.id === id);
  addToCart(p, (SIZES[p.category] || ['Free Size'])[0]);
}
function addToCart(p, size) {
  const ex = cart.find(i => i.id === p.id && i.size === size);
  if (ex) ex.qty++;
  else cart.push({ ...p, size, qty:1 });
  saveCart();
  updateBadges();
  showToast(`Added to bag — ${p.brand}`);
  renderCart();
}
function removeItem(id, size) {
  cart = cart.filter(i => !(i.id===id && i.size===size));
  saveCart(); updateBadges(); renderCart();
}
function changeQty(id, size, d) {
  const it = cart.find(i => i.id===id && i.size===size);
  if (!it) return;
  it.qty += d;
  if (it.qty <= 0) removeItem(id, size);
  else { saveCart(); updateBadges(); renderCart(); }
}
function renderCart() {
  const body = document.getElementById('cartItems');
  const foot = document.getElementById('cartFoot');
  if (!cart.length) {
    body.innerHTML = `<div class="empty-state"><p>Your bag is empty!</p><span>Add items to get started 🛍️</span></div>`;
    foot.style.display = 'none'; return;
  }
  foot.style.display = 'block';
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  body.innerHTML = cart.map(it => `
    <div class="cart-item">
      <div class="ci-img"><img src="${it.img}" alt="${it.name}" loading="lazy"/></div>
      <div class="ci-info">
        <div class="ci-brand">${it.brand}</div>
        <div class="ci-name">${it.name}</div>
        <div class="ci-size">Size: ${it.size}</div>
        <div class="ci-price">₹${(it.price*it.qty).toLocaleString()}</div>
        <div class="ci-actions">
          <button class="qty-btn" onclick="changeQty(${it.id},'${it.size}',-1)">−</button>
          <span class="qty-val">${it.qty}</span>
          <button class="qty-btn" onclick="changeQty(${it.id},'${it.size}',1)">+</button>
          <span class="ci-remove" onclick="removeItem(${it.id},'${it.size}')">Remove</span>
        </div>
      </div>
    </div>`).join('');
  document.getElementById('cartTotal').textContent = `₹${total.toLocaleString()}`;
}
function saveCart() { localStorage.setItem('m_cart', JSON.stringify(cart)); }

// ===== WISHLIST =====
function toggleWish(id) {
  const p   = ALL_PRODUCTS.find(x => x.id === id);
  const idx = wishlist.findIndex(w => w.id === id);
  if (idx >= 0) { wishlist.splice(idx, 1); showToast('Removed from wishlist'); }
  else { wishlist.push(p); showToast(`${p.brand} added to wishlist ❤️`); }
  localStorage.setItem('m_wish', JSON.stringify(wishlist));
  updateBadges();
  renderProducts();
  renderWishlist();
}
function renderWishlist() {
  const body = document.getElementById('wishItems');
  if (!wishlist.length) {
    body.innerHTML = `<div class="empty-state"><p>Your wishlist is empty!</p><span>Save items you love ❤️</span></div>`; return;
  }
  body.innerHTML = wishlist.map(it => `
    <div class="cart-item">
      <div class="ci-img"><img src="${it.img}" alt="${it.name}" loading="lazy"/></div>
      <div class="ci-info">
        <div class="ci-brand">${it.brand}</div>
        <div class="ci-name">${it.name}</div>
        <div class="ci-price">₹${it.price.toLocaleString()} <span style="color:#bbb;text-decoration:line-through;font-size:.73rem;font-weight:400">₹${it.original.toLocaleString()}</span></div>
        <div class="ci-actions">
          <button class="qty-btn" style="width:auto;padding:4px 12px;border-radius:4px" onclick="quickAdd(${it.id})">+ Add to Bag</button>
          <span class="ci-remove" onclick="toggleWish(${it.id})">Remove</span>
        </div>
      </div>
    </div>`).join('');
}

// ===== BADGES =====
function updateBadges() {
  const bc = cart.reduce((s,i)=>s+i.qty,0);
  const wc = wishlist.length;
  const bEl = document.getElementById('bagCount');
  const wEl = document.getElementById('wishCount');
  bEl.textContent = bc; bEl.style.display = bc > 0 ? 'flex' : 'none';
  wEl.textContent = wc; wEl.style.display = wc > 0 ? 'flex' : 'none';
  if (bc > 0) { bEl.classList.remove('pop'); void bEl.offsetWidth; bEl.classList.add('pop'); }
}

// ===== DRAWERS =====
function initDrawers() {
  const dOv = document.getElementById('drawerOverlay');

  document.getElementById('bagBtn').onclick = () => {
    renderCart();
    document.getElementById('cartDrawer').classList.add('open');
    dOv.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  document.getElementById('closeCart').onclick = closeDrawers;

  document.getElementById('wishlistBtn').onclick = () => {
    renderWishlist();
    document.getElementById('wishDrawer').classList.add('open');
    dOv.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  document.getElementById('closeWish').onclick = closeDrawers;

  dOv.onclick = closeDrawers;

  document.querySelector('.checkout-btn').onclick = () => {
    showToast('🎉 Proceeding to checkout...');
    setTimeout(closeDrawers, 900);
  };
}
function closeDrawers() {
  ['cartDrawer','wishDrawer'].forEach(id => document.getElementById(id).classList.remove('open'));
  document.getElementById('drawerOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// ===== SEARCH =====
function initSearch() {
  const inp = document.getElementById('searchInput');
  inp.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const q = inp.value.trim().toLowerCase();
    if (!q) { filtered = [...ALL_PRODUCTS]; renderProducts(); return; }
    filtered = ALL_PRODUCTS.filter(p =>
      p.brand.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q)  ||
      p.category.toLowerCase().includes(q)
    );
    displayed = 50;
    document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
    document.querySelector('.ftab[data-filter="all"]').classList.add('active');
    renderProducts();
    document.getElementById('products').scrollIntoView({ behavior:'smooth' });
    showToast(`${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${inp.value.trim()}"`);
  });
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2600);
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById('btt');
  window.addEventListener('scroll', () => btn.classList.toggle('visible', scrollY > 400));
  btn.onclick = () => window.scrollTo({ top:0, behavior:'smooth' });
}