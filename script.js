// ============================================
// MISS A COSMETICS — store logic
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     0. STATE (persisted to localStorage so refresh keeps it)
     ========================================================= */
  const store = {
    get cart() { return JSON.parse(localStorage.getItem('missa_cart') || '[]'); },
    set cart(v) { localStorage.setItem('missa_cart', JSON.stringify(v)); },
    get user() { return JSON.parse(localStorage.getItem('missa_user') || 'null'); },
    set user(v) { v ? localStorage.setItem('missa_user', JSON.stringify(v)) : localStorage.removeItem('missa_user'); },
    get address() { return JSON.parse(localStorage.getItem('missa_address') || 'null'); },
    set address(v) { localStorage.setItem('missa_address', JSON.stringify(v)); }
  };

  const peso = (n) => `₱${n.toLocaleString('en-PH')}`;
  const toast = (msg) => {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('is-visible'), 2200);
  };

  /* =========================================================
     1. PRODUCT CATALOG
     ========================================================= */
  const PALETTE = {
    wine: '#6E1E36', gold: '#C89B5C', rose: '#E8AFA9',
    sage: '#7C8A6E', blush: '#F7E1E4', ink: '#241318'
  };

  const products = [
    { id:'lp01', cat:'Lips', name:'Velvet Matte Tint — Terracotta', desc:'Long-wear matte that doesn\u2019t dry your lips out.', price:399, tag:'Bestseller', shape:'lipstick', color: PALETTE.wine },
    { id:'lp02', cat:'Lips', name:'Velvet Matte Tint — Rosewood', desc:'Our best-selling everyday mauve-rose shade.', price:399, tag:null, shape:'lipstick', color: '#8C4356' },
    { id:'lp03', cat:'Lips', name:'Glass Gloss — Sheer Guava', desc:'Non-sticky high-shine gloss with a fruity finish.', price:349, tag:'New', shape:'gloss', color: PALETTE.rose },
    { id:'lp04', cat:'Lips', name:'Lip Liner Duo — Nude & Rose', desc:'Creamy liner that doubles as an all-over lip color.', price:289, tag:null, shape:'liner', color: PALETTE.gold },
    { id:'fc01', cat:'Face', name:'Second Skin Foundation', desc:'Buildable medium coverage, 24 shades, SPF 25.', price:699, tag:'Bestseller', shape:'bottle', color: '#D8B18C' },
    { id:'fc02', cat:'Face', name:'Cloud Setting Powder', desc:'Blurs pores without the cakey, dry-down look.', price:459, tag:null, shape:'compact', color: PALETTE.blush },
    { id:'fc03', cat:'Face', name:'Sculpt Stick Trio', desc:'Cream contour, blush, and highlight in one stick.', price:549, tag:'New', shape:'stick', color: PALETTE.rose },
    { id:'fc04', cat:'Face', name:'Dew Drop Highlighter', desc:'Liquid highlighter for a lit-from-within glow.', price:429, tag:null, shape:'dropper', color: PALETTE.gold },
    { id:'ey01', cat:'Eyes', name:'Everyday Nudes Palette', desc:'9 wearable mattes and shimmers for day-to-night.', price:799, tag:'Bestseller', shape:'palette', color: PALETTE.gold },
    { id:'ey02', cat:'Eyes', name:'Precision Gel Liner — Espresso', desc:'Waterproof gel liner, glides on, stays put.', price:329, tag:null, shape:'liner', color: '#3A2318' },
    { id:'ey03', cat:'Eyes', name:'Lash Lift Mascara', desc:'Curls and holds without flaking by noon.', price:389, tag:'New', shape:'mascara', color: PALETTE.ink },
    { id:'ey04', cat:'Eyes', name:'Feather Brow Pen', desc:'Hair-like strokes for a natural, filled-in brow.', price:349, tag:null, shape:'pen', color: '#5B3A28' },
    { id:'sk01', cat:'Skincare', name:'Centella Calm Serum', desc:'Soothes redness and irritation, fragrance-free.', price:649, tag:'Bestseller', shape:'dropper', color: PALETTE.sage },
    { id:'sk02', cat:'Skincare', name:'Rice Milk Gentle Cleanser', desc:'A cream cleanser that never leaves skin tight.', price:399, tag:null, shape:'bottle', color: '#EFE6D9' },
    { id:'sk03', cat:'Skincare', name:'Barrier Repair Moisturizer', desc:'Ceramide-rich cream for compromised, sensitive skin.', price:599, tag:'New', shape:'jar', color: PALETTE.blush },
    { id:'sk04', cat:'Skincare', name:'Niacinamide 10% Serum', desc:'Refines pores and evens tone with daily use.', price:499, tag:null, shape:'dropper', color: PALETTE.gold },
    { id:'sk05', cat:'Skincare', name:'Everyday Sunscreen SPF50', desc:'No white cast, sits well under makeup.', price:459, tag:'Bestseller', shape:'bottle', color: '#F2D9C4' },
    { id:'fr01', cat:'Fragrance', name:'Miss A Eau de Parfum — Bloom', desc:'White florals with a soft musk base.', price:1299, tag:'New', shape:'perfume', color: PALETTE.rose },
    { id:'fr02', cat:'Fragrance', name:'Miss A Eau de Parfum — Skin', desc:'A warm, barely-there vanilla musk scent.', price:1299, tag:null, shape:'perfume', color: PALETTE.gold },
    { id:'tl01', cat:'Tools', name:'Soft Blend Sponge Duo', desc:'Latex-free, for flawless foundation application.', price:249, tag:null, shape:'sponge', color: PALETTE.rose },
    { id:'tl02', cat:'Tools', name:'5-Piece Brush Set', desc:'Everything you need for a full face, in one roll.', price:699, tag:'Bestseller', shape:'brush', color: PALETTE.wine }
  ];

  /* ---- SVG packshot generator: draws a distinct silhouette per shape ---- */
  function packshot(shape, hex) {
    const base = `xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 170"`;
    const shadow = `<ellipse cx="70" cy="158" rx="34" ry="6" fill="${PALETTE.ink}" opacity="0.12"/>`;
    switch (shape) {
      case 'lipstick': return `<svg ${base}>${shadow}
        <rect x="52" y="90" width="36" height="55" rx="6" fill="#2b2b2b"/>
        <rect x="52" y="90" width="36" height="14" fill="${PALETTE.gold}"/>
        <path d="M55 90 C 55 55, 62 40, 70 30 C 78 40, 85 55, 85 90 Z" fill="${hex}"/>
        <rect x="50" y="40" width="40" height="52" rx="8" fill="none" stroke="${PALETTE.gold}" stroke-width="1.2" opacity="0.5"/></svg>`;
      case 'gloss': return `<svg ${base}>${shadow}
        <rect x="55" y="60" width="30" height="80" rx="14" fill="${hex}" fill-opacity="0.35" stroke="${hex}" stroke-width="1.6"/>
        <rect x="60" y="34" width="20" height="30" rx="6" fill="${PALETTE.ink}"/>
        <ellipse cx="70" cy="105" rx="9" ry="20" fill="${hex}" fill-opacity="0.6"/></svg>`;
      case 'liner': return `<svg ${base}>${shadow}
        <rect x="62" y="30" width="16" height="110" rx="8" fill="${hex}"/>
        <rect x="62" y="30" width="16" height="26" rx="8" fill="${PALETTE.ink}"/>
        <polygon points="62,140 78,140 70,155" fill="${PALETTE.ink}"/></svg>`;
      case 'bottle': return `<svg ${base}>${shadow}
        <rect x="42" y="55" width="56" height="90" rx="10" fill="${hex}" fill-opacity="0.28" stroke="${hex}" stroke-width="1.6"/>
        <rect x="58" y="34" width="24" height="26" rx="5" fill="${hex}" fill-opacity="0.28" stroke="${hex}" stroke-width="1.6"/>
        <rect x="52" y="20" width="36" height="16" rx="6" fill="${PALETTE.ink}"/>
        <rect x="48" y="88" width="44" height="34" rx="2" fill="#fff" stroke="${hex}" stroke-opacity="0.4"/></svg>`;
      case 'compact': return `<svg ${base}>${shadow}
        <rect x="30" y="60" width="80" height="66" rx="10" fill="${hex}" fill-opacity="0.3" stroke="${hex}" stroke-width="1.8"/>
        <circle cx="70" cy="93" r="20" fill="#fff" stroke="${hex}" stroke-width="1.4"/>
        <rect x="66" y="52" width="8" height="10" fill="${PALETTE.gold}"/></svg>`;
      case 'stick': return `<svg ${base}>${shadow}
        <rect x="58" y="35" width="24" height="100" rx="10" fill="${hex}"/>
        <rect x="58" y="35" width="24" height="22" rx="10" fill="${PALETTE.ink}"/></svg>`;
      case 'dropper': return `<svg ${base}>${shadow}
        <rect x="48" y="70" width="44" height="70" rx="8" fill="${hex}" fill-opacity="0.3" stroke="${hex}" stroke-width="1.6"/>
        <rect x="60" y="30" width="20" height="44" fill="${PALETTE.ink}" opacity="0.85"/>
        <rect x="64" y="18" width="12" height="16" rx="4" fill="${PALETTE.gold}"/></svg>`;
      case 'palette': return `<svg ${base}>${shadow}
        <rect x="24" y="55" width="92" height="70" rx="8" fill="${PALETTE.ink}" opacity="0.9"/>
        <g>
          <rect x="32" y="63" width="18" height="18" fill="${hex}"/>
          <rect x="54" y="63" width="18" height="18" fill="${PALETTE.rose}"/>
          <rect x="76" y="63" width="18" height="18" fill="${PALETTE.wine}"/>
          <rect x="98" y="63" width="10" height="18" fill="${PALETTE.gold}"/>
          <rect x="32" y="85" width="18" height="18" fill="${PALETTE.sage}"/>
          <rect x="54" y="85" width="18" height="18" fill="#C4A484"/>
          <rect x="76" y="85" width="18" height="18" fill="#7A5C4E"/>
          <rect x="98" y="85" width="10" height="18" fill="${PALETTE.blush}"/>
        </g></svg>`;
      case 'mascara': return `<svg ${base}>${shadow}
        <rect x="58" y="55" width="24" height="85" rx="8" fill="${hex}"/>
        <rect x="55" y="30" width="30" height="28" rx="6" fill="${PALETTE.gold}"/></svg>`;
      case 'pen': return `<svg ${base}>${shadow}
        <rect x="60" y="28" width="20" height="112" rx="9" fill="${hex}"/>
        <polygon points="60,140 80,140 70,152" fill="${PALETTE.ink}"/>
        <rect x="63" y="28" width="14" height="14" fill="${PALETTE.gold}"/></svg>`;
      case 'jar': return `<svg ${base}>${shadow}
        <rect x="38" y="60" width="64" height="66" rx="12" fill="${hex}" fill-opacity="0.3" stroke="${hex}" stroke-width="1.8"/>
        <rect x="34" y="46" width="72" height="20" rx="8" fill="${PALETTE.gold}"/></svg>`;
      case 'perfume': return `<svg ${base}>${shadow}
        <rect x="46" y="65" width="48" height="75" rx="4" fill="${hex}" fill-opacity="0.25" stroke="${hex}" stroke-width="1.8"/>
        <rect x="60" y="40" width="20" height="26" fill="${PALETTE.gold}"/>
        <rect x="64" y="26" width="12" height="16" rx="3" fill="${PALETTE.ink}"/>
        <line x1="46" y1="90" x2="94" y2="90" stroke="${hex}" stroke-width="1" opacity="0.5"/>
        <line x1="46" y1="102" x2="94" y2="102" stroke="${hex}" stroke-width="1" opacity="0.5"/></svg>`;
      case 'sponge': return `<svg ${base}>${shadow}
        <path d="M70 40 C 100 45, 108 90, 92 120 C 82 140, 58 140, 48 120 C 32 90, 40 45, 70 40 Z" fill="${hex}" fill-opacity="0.55" stroke="${hex}" stroke-width="1.6"/></svg>`;
      case 'brush': return `<svg ${base}>${shadow}
        <ellipse cx="70" cy="48" rx="20" ry="26" fill="${hex}" fill-opacity="0.6"/>
        <rect x="65" y="70" width="10" height="20" fill="${PALETTE.gold}"/>
        <rect x="63" y="88" width="14" height="52" rx="6" fill="${PALETTE.ink}"/></svg>`;
      default: return `<svg ${base}>${shadow}<circle cx="70" cy="90" r="40" fill="${hex}" fill-opacity="0.3"/></svg>`;
    }
  }

  /* =========================================================
     2. RENDER PRODUCT GRID (with filter + search)
     ========================================================= */
  const grid = document.getElementById('productGrid');
  const shopCount = document.getElementById('shopCount');
  const shopEmpty = document.getElementById('shopEmpty');
  const shopEmptyQuery = document.getElementById('shopEmptyQuery');
  let activeFilter = 'All';
  let activeQuery = '';

  function renderGrid() {
    let list = products.filter(p => activeFilter === 'All' || p.cat === activeFilter);
    if (activeQuery) {
      const q = activeQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    }

    shopEmpty.hidden = list.length !== 0;
    shopEmptyQuery.textContent = activeQuery || activeFilter;
    shopCount.textContent = list.length ? `${list.length} product${list.length > 1 ? 's' : ''}` : '';

    grid.innerHTML = list.map(p => `
      <article class="product-card" data-id="${p.id}">
        <div class="product-card__media" style="background:${p.color}22">
          ${p.tag ? `<span class="product-card__tag">${p.tag}</span>` : ''}
          <span class="product-card__cat">${p.cat}</span>
          ${packshot(p.shape, p.color)}
        </div>
        <div class="product-card__body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="product-card__foot">
            <span class="product-card__price">${peso(p.price)}</span>
            <button class="product-card__add" data-add="${p.id}">+ Add</button>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-add]').forEach(btn => {
      btn.addEventListener('click', () => addToCart(btn.dataset.add));
    });

    // reveal animation
    const cards = grid.querySelectorAll('.product-card');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('is-visible'), i * 40);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      cards.forEach(c => obs.observe(c));
    } else {
      cards.forEach(c => c.classList.add('is-visible'));
    }
  }

  document.getElementById('filterBar').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    activeFilter = btn.dataset.filter;
    renderGrid();
  });

  document.querySelectorAll('[data-filter-link]').forEach(link => {
    link.addEventListener('click', (e) => {
      const cat = link.dataset.filterLink;
      activeFilter = cat;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('is-active', b.dataset.filter === cat));
      renderGrid();
    });
  });

  renderGrid();

  /* =========================================================
     3. SEARCH PANEL
     ========================================================= */
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const searchInput = document.getElementById('searchInput');
  const searchClose = document.getElementById('searchClose');

  searchToggle.addEventListener('click', () => {
    searchPanel.classList.toggle('is-open');
    if (searchPanel.classList.contains('is-open')) searchInput.focus();
  });
  searchClose.addEventListener('click', () => {
    searchPanel.classList.remove('is-open');
    searchInput.value = '';
    activeQuery = '';
    renderGrid();
  });
  searchInput.addEventListener('input', () => {
    activeQuery = searchInput.value.trim();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth', block: 'start' });
    renderGrid();
  });

  /* =========================================================
     4. MOBILE NAV
     ========================================================= */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.classList.remove('is-open');
  }));

  /* =========================================================
     5. ACCOUNT MENU
     ========================================================= */
  const accountToggle = document.getElementById('accountToggle');
  const accountMenu = document.getElementById('accountMenu');
  const accountMenuLoggedOut = document.getElementById('accountMenuLoggedOut');
  const accountMenuLoggedIn = document.getElementById('accountMenuLoggedIn');
  const accountName = document.getElementById('accountName');

  function refreshAccountUI() {
    const user = store.user;
    if (user) {
      accountMenuLoggedOut.style.display = 'none';
      accountMenuLoggedIn.style.display = 'block';
      accountName.textContent = user.name.split(' ')[0];
    } else {
      accountMenuLoggedOut.style.display = 'block';
      accountMenuLoggedIn.style.display = 'none';
    }
  }
  refreshAccountUI();

  accountToggle.addEventListener('click', () => accountMenu.classList.toggle('is-open'));
  document.addEventListener('click', (e) => {
    if (!accountMenu.contains(e.target) && e.target !== accountToggle) accountMenu.classList.remove('is-open');
  });
  document.getElementById('openLoginFromMenu').addEventListener('click', () => { accountMenu.classList.remove('is-open'); openModal('loginModal'); });
  document.getElementById('logoutBtn').addEventListener('click', () => {
    store.user = null;
    refreshAccountUI();
    accountMenu.classList.remove('is-open');
    toast('Logged out.');
  });

  /* =========================================================
     6. MODAL HELPERS
     ========================================================= */
  const overlay = document.getElementById('overlay');
  function openModal(id) {
    document.getElementById(id).classList.add('is-open');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeAllModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('is-open'));
    document.getElementById('cartDrawer').classList.remove('is-open');
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  overlay.addEventListener('click', closeAllModals);
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeAllModals());
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllModals(); });

  /* =========================================================
     7. CART
     ========================================================= */
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const cartFootEl = document.getElementById('cartFoot');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const bagCountEl = document.getElementById('bagCount');
  const cartDrawer = document.getElementById('cartDrawer');

  function cartTotal(cart) {
    return cart.reduce((sum, item) => {
      const p = products.find(pr => pr.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  }

  function renderCart() {
    const cart = store.cart;
    const count = cart.reduce((s, i) => s + i.qty, 0);
    bagCountEl.textContent = count;

    if (cart.length === 0) {
      cartEmptyEl.classList.add('is-visible');
      cartFootEl.style.display = 'none';
      cartItemsEl.innerHTML = '';
      return;
    }
    cartEmptyEl.classList.remove('is-visible');
    cartFootEl.style.display = 'block';

    cartItemsEl.innerHTML = cart.map(item => {
      const p = products.find(pr => pr.id === item.id);
      if (!p) return '';
      return `
        <div class="cart-item" data-id="${p.id}">
          <div class="cart-item__media" style="background:${p.color}22">${packshot(p.shape, p.color)}</div>
          <div>
            <div class="cart-item__name">${p.name}</div>
            <div class="cart-item__variant">${p.cat}</div>
            <div class="cart-item__price">${peso(p.price)}</div>
            <div class="cart-item__qty">
              <button class="qty-btn" data-qty="-1">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-qty="1">+</button>
            </div>
          </div>
          <button class="cart-item__remove" data-remove>Remove</button>
        </div>`;
    }).join('');

    cartSubtotalEl.textContent = peso(cartTotal(cart));

    cartItemsEl.querySelectorAll('.cart-item').forEach(row => {
      const id = row.dataset.id;
      row.querySelectorAll('[data-qty]').forEach(b => {
        b.addEventListener('click', () => changeQty(id, Number(b.dataset.qty)));
      });
      row.querySelector('[data-remove]').addEventListener('click', () => removeFromCart(id));
    });
  }

  function addToCart(id) {
    const cart = store.cart;
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, qty: 1 });
    store.cart = cart;
    renderCart();
    const p = products.find(pr => pr.id === id);
    toast(`${p ? p.name : 'Item'} added to bag`);
  }
  function changeQty(id, delta) {
    let cart = store.cart;
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    store.cart = cart;
    renderCart();
  }
  function removeFromCart(id) {
    store.cart = store.cart.filter(i => i.id !== id);
    renderCart();
  }

  document.getElementById('cartToggle').addEventListener('click', () => {
    cartDrawer.classList.add('is-open');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('cartClose').addEventListener('click', closeAllModals);
  document.getElementById('cartEmptyShop').addEventListener('click', () => {
    closeAllModals();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  });

  renderCart();

  /* =========================================================
     8. AUTH (login gate)
     ========================================================= */
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const loginError = document.getElementById('loginError');
  const signupError = document.getElementById('signupError');

  document.querySelectorAll('[data-auth-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-auth-tab]').forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const isLogin = tab.dataset.authTab === 'login';
      loginForm.hidden = !isLogin;
      signupForm.hidden = isLogin;
      loginError.textContent = '';
      signupError.textContent = '';
    });
  });

  // What to do after a successful login — set by whoever opened the modal.
  let onAuthSuccess = null;

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    if (!email || password.length < 4) {
      loginError.textContent = 'Enter a valid email and a password of 4+ characters.';
      return;
    }
    store.user = { name: email.split('@')[0], email };
    loginForm.reset();
    loginError.textContent = '';
    refreshAccountUI();
    toast(`Welcome back, ${store.user.name}!`);
    closeAllModals();
    if (onAuthSuccess) { const fn = onAuthSuccess; onAuthSuccess = null; fn(); }
  });

  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    if (!name || !email || password.length < 4) {
      signupError.textContent = 'Fill in every field — password needs 4+ characters.';
      return;
    }
    store.user = { name, email };
    signupForm.reset();
    signupError.textContent = '';
    refreshAccountUI();
    toast(`Welcome to Miss A, ${name.split(' ')[0]}!`);
    closeAllModals();
    if (onAuthSuccess) { const fn = onAuthSuccess; onAuthSuccess = null; fn(); }
  });

  /* =========================================================
     9. CHECKOUT FLOW
     ========================================================= */
  const stepAddress = document.getElementById('stepAddress');
  const stepPayment = document.getElementById('stepPayment');
  const stepReview = document.getElementById('stepReview');
  const stepConfirm = document.getElementById('stepConfirm');
  const steps = document.querySelectorAll('#checkoutSteps .step');

  function showStep(name) {
    stepAddress.hidden = name !== 'address';
    stepPayment.hidden = name !== 'payment';
    stepReview.hidden = name !== 'review';
    stepConfirm.hidden = name !== 'confirm';
    document.getElementById('checkoutSteps').style.display = name === 'confirm' ? 'none' : 'flex';

    const order = ['address', 'payment', 'review'];
    const idx = order.indexOf(name);
    steps.forEach((s, i) => {
      s.classList.toggle('is-active', i === idx);
      s.classList.toggle('is-done', idx > -1 && i < idx);
    });
  }

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (store.cart.length === 0) return;
    if (!store.user) {
      // Gate: must log in before checking out.
      closeAllModals();
      onAuthSuccess = beginCheckout;
      openModal('loginModal');
      toast('Please log in to check out.');
      return;
    }
    beginCheckout();
  });

  function beginCheckout() {
    closeAllModals();
    // prefill saved address if present
    const saved = store.address;
    if (saved) {
      document.getElementById('addrName').value = saved.name || '';
      document.getElementById('addrPhone').value = saved.phone || '';
      document.getElementById('addrLine1').value = saved.line1 || '';
      document.getElementById('addrCity').value = saved.city || '';
      document.getElementById('addrProvince').value = saved.province || '';
      document.getElementById('addrZip').value = saved.zip || '';
    } else if (store.user) {
      document.getElementById('addrName').value = store.user.name;
    }
    showStep('address');
    openModal('checkoutModal');
  }

  // --- Step 1: Address ---
  document.getElementById('addressForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const address = {
      name: document.getElementById('addrName').value.trim(),
      phone: document.getElementById('addrPhone').value.trim(),
      line1: document.getElementById('addrLine1').value.trim(),
      city: document.getElementById('addrCity').value.trim(),
      province: document.getElementById('addrProvince').value.trim(),
      zip: document.getElementById('addrZip').value.trim()
    };
    if (document.getElementById('addrSave').checked) store.address = address;
    checkoutDraft.address = address;
    showStep('payment');
  });

  // --- Step 2: Payment ---
  const checkoutDraft = { address: null, payment: null, paymentDetail: {} };
  const paymentDetailEl = document.getElementById('paymentDetail');
  const paymentError = document.getElementById('paymentError');

  const paymentDetailTemplates = {
    GCash: `
      <label>GCash mobile number
        <input type="tel" id="payGcashNumber" placeholder="09XX XXX XXXX">
      </label>
      <p class="hint">You'll get a payment request in your GCash app once you place the order.</p>`,
    PayMaya: `
      <label>Maya mobile number
        <input type="tel" id="payMayaNumber" placeholder="09XX XXX XXXX">
      </label>
      <p class="hint">You'll get a payment request in your Maya app once you place the order.</p>`,
    PayPal: `
      <label>PayPal email
        <input type="email" id="payPaypalEmail" placeholder="you@email.com">
      </label>
      <p class="hint">You'll be redirected to PayPal to confirm payment after ordering.</p>`,
    Bank: `
      <label>Bank
        <select id="payBankName">
          <option>BDO</option>
          <option>BPI</option>
          <option>Metrobank</option>
          <option>UnionBank</option>
        </select>
      </label>
      <p class="hint">Transfer details and a reference number will be emailed to you.</p>`
  };

  document.getElementById('paymentOptions').addEventListener('change', (e) => {
    if (e.target.name !== 'payment') return;
    checkoutDraft.payment = e.target.value;
    paymentDetailEl.innerHTML = paymentDetailTemplates[e.target.value] || '';
    paymentError.textContent = '';
  });

  document.getElementById('backToAddress').addEventListener('click', () => showStep('address'));

  document.getElementById('continueToReview').addEventListener('click', () => {
    if (!checkoutDraft.payment) {
      paymentError.textContent = 'Choose a payment method to continue.';
      return;
    }
    // capture method-specific detail
    if (checkoutDraft.payment === 'GCash') checkoutDraft.paymentDetail = { number: document.getElementById('payGcashNumber')?.value.trim() };
    if (checkoutDraft.payment === 'PayMaya') checkoutDraft.paymentDetail = { number: document.getElementById('payMayaNumber')?.value.trim() };
    if (checkoutDraft.payment === 'PayPal') checkoutDraft.paymentDetail = { email: document.getElementById('payPaypalEmail')?.value.trim() };
    if (checkoutDraft.payment === 'Bank') checkoutDraft.paymentDetail = { bank: document.getElementById('payBankName')?.value };

    buildReview();
    showStep('review');
  });

  // --- Step 3: Review ---
  function buildReview() {
    const a = checkoutDraft.address;
    document.getElementById('reviewAddress').textContent =
      `${a.name} · ${a.phone}\n${a.line1}, ${a.city}, ${a.province} ${a.zip}`;

    const detailBits = [];
    if (checkoutDraft.paymentDetail.number) detailBits.push(checkoutDraft.paymentDetail.number);
    if (checkoutDraft.paymentDetail.email) detailBits.push(checkoutDraft.paymentDetail.email);
    if (checkoutDraft.paymentDetail.bank) detailBits.push(checkoutDraft.paymentDetail.bank);
    document.getElementById('reviewPayment').textContent =
      `${checkoutDraft.payment}${detailBits.length ? ' — ' + detailBits.join(', ') : ''}`;

    const cart = store.cart;
    const itemsEl = document.getElementById('reviewItems');
    itemsEl.innerHTML = cart.map(item => {
      const p = products.find(pr => pr.id === item.id);
      if (!p) return '';
      return `<div class="review-item-row"><span>${p.name} × ${item.qty}</span><span>${peso(p.price * item.qty)}</span></div>`;
    }).join('');

    const subtotal = cartTotal(cart);
    const shipping = subtotal >= 1500 || subtotal === 0 ? 0 : 99;
    const total = subtotal + shipping;
    document.getElementById('reviewTotals').innerHTML = `
      <div class="row"><span>Subtotal</span><span>${peso(subtotal)}</span></div>
      <div class="row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : peso(shipping)}</span></div>
      <div class="row row--total"><span>Total</span><span>${peso(total)}</span></div>`;
    checkoutDraft._total = total;
  }

  document.getElementById('backToPayment').addEventListener('click', () => showStep('payment'));

  document.getElementById('placeOrderBtn').addEventListener('click', () => {
    const orderId = 'MA' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('confirmOrderId').textContent = `#${orderId}`;
    document.getElementById('confirmName').textContent = store.user ? `, ${store.user.name.split(' ')[0]}` : '';
    document.getElementById('confirmDetail').textContent =
      `We'll charge ${peso(checkoutDraft._total || 0)} via ${checkoutDraft.payment} and ship to ${checkoutDraft.address.city}, ${checkoutDraft.address.province}. A confirmation will be sent to your email.`;

    store.cart = [];
    renderCart();
    checkoutDraft.payment = null;
    checkoutDraft.paymentDetail = {};
    document.querySelectorAll('input[name="payment"]').forEach(r => r.checked = false);
    paymentDetailEl.innerHTML = '';

    showStep('confirm');
  });

  document.getElementById('confirmDone').addEventListener('click', () => {
    closeAllModals();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  });

  /* =========================================================
     10. NEWSLETTER
     ========================================================= */
  const journalForm = document.getElementById('journalForm');
  const journalMsg = document.getElementById('journalMsg');
  journalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('journalEmail').value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      journalMsg.textContent = "That email doesn't look right — try again.";
      journalMsg.style.color = '#E8AFA9';
      return;
    }
    journalMsg.textContent = `You're on the list as ${email}.`;
    journalMsg.style.color = '#C89B5C';
    journalForm.reset();
  });

  /* =========================================================
     11. NAV SHADOW ON SCROLL
     ========================================================= */
  const nav = document.getElementById('nav');
  document.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 12 ? '0 6px 24px rgba(36,19,24,.08)' : 'none';
  }, { passive: true });

});