/* Baraka Market — Complete Client-Side Application (Zero Dependencies) */
(function () {
  'use strict';

  const STORAGE_KEY = 'baraka_market_state_v2';

  // ---------------- Icons (Crisp inline Lucide-style SVGs) ----------------
  const I = {
    lock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    leaf: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    cart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
    search: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    pin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    clock: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    shield: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    alert: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
    edit: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
    trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    mail: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    users: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    box: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
    bag: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    grid: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
    user: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    upload: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
    ban: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg>`,
    logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
    copy: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    info: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    send: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
  };

  // ---------------- State & Persistence ----------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.products && parsed.users && parsed.store) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('State read error:', e);
    }
    return window.createInitialBarakaState();
  }

  let db = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {
      showToast("Xotira to'lib qoldi. Kichikroq rasm yuklang.", 'warn');
    }
  }

  // Session & UI state
  const ui = {
    view: 'store', // 'store' | 'seller' | 'admin'
    currentUserId: null, // null = guest buyer (free browsing!)
    cart: [], // [{ productId, qty }]
    search: '',
    category: 'all',
    expiryFilter: 'all', // 'all' | 'fresh' | 'soon' | 'expired'
    sort: 'featured',
    sellerTab: 'overview', // 'overview' | 'products' | 'orders' | 'profile'
    adminTab: 'overview', // 'overview' | 'buyers' | 'messages' | 'orders' | 'products' | 'store'
    buyerSearch: '',
    buyerFilter: 'all',
    msgFilter: 'all',
    selectedMsgId: null,
    adminProductFilter: 'all',
    orderFilter: 'all',
    modal: null, // { type, data }
    cartOpen: false,
    authTab: 'login',
    showPass: false,
    detailQty: 1,
    deliveryType: 'delivery',
    draftProductImg: '',
    draftAvatarImg: '',
  };

  // ---------------- Helpers ----------------
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatSum(amount) {
    const n = Math.round(Number(amount) || 0);
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm";
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso.length === 10 ? iso + 'T12:00:00' : iso);
    if (isNaN(d.getTime())) return iso;
    const months = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'];
    return `${d.getDate()}-${months[d.getMonth()]}, ${d.getFullYear()}`;
  }

  function formatDateTime(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${formatDate(iso)} • ${hh}:${mm}`;
  }

  function initials(name) {
    return (name || '?')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');
  }

  function getUser(id) {
    return db.users.find((u) => u.id === id) || null;
  }

  function currentUser() {
    return ui.currentUserId ? getUser(ui.currentUserId) : null;
  }

  function isBlockedActor(email, phone) {
    const cu = currentUser();
    if (cu && cu.role === 'buyer' && cu.blocked) return cu;
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPhone = (phone || '').replace(/\D/g, '');
    return db.users.find((u) => {
      if (u.role !== 'buyer' || !u.blocked) return false;
      if (cleanEmail && u.email && u.email.toLowerCase() === cleanEmail) return true;
      if (cleanPhone && cleanPhone.length >= 9 && (u.phone || '').replace(/\D/g, '').endsWith(cleanPhone.slice(-9))) {
        return true;
      }
      return false;
    }) || null;
  }

  function catLabel(id) {
    const c = window.BARAKA_CATEGORIES.find((x) => x.id === id);
    return c ? c.label : id;
  }

  function getExpiryInfo(product) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exp = new Date((product.expiresAt || '') + 'T00:00:00');
    const prod = new Date((product.producedAt || '') + 'T00:00:00');

    if (isNaN(exp.getTime())) {
      return { status: 'fresh', days: 999, label: "Muddati o'tmagan", badgeClass: 'badge-fresh', pct: 100, color: '#16a34a' };
    }

    const days = Math.round((exp - today) / 86400000);
    const totalSpan = !isNaN(prod.getTime()) ? Math.max(1, Math.round((exp - prod) / 86400000)) : 30;
    const pct = Math.max(0, Math.min(100, Math.round((days / totalSpan) * 100)));

    if (days < 0) {
      return {
        status: 'expired',
        days,
        label: `Muddati o'tgan (${Math.abs(days)} kun)`,
        shortLabel: "Muddati o'tgan",
        badgeClass: 'badge-expired',
        pct: 0,
        color: '#dc2626',
      };
    }
    if (days <= 5) {
      return {
        status: 'soon',
        days,
        label: days === 0 ? 'Bugun tugaydi' : `Muddati yaqin (${days} kun)`,
        shortLabel: days === 0 ? 'Bugun tugaydi' : `${days} kun qoldi`,
        badgeClass: 'badge-soon',
        pct: Math.max(12, pct),
        color: '#d97706',
      };
    }
    return {
      status: 'fresh',
      days,
      label: product.category === 'kiyim' ? 'Kafolat muddati faol' : "Muddati o'tmagan",
      shortLabel: product.category === 'kiyim' ? 'Kafolat faol' : `${days} kun qoldi`,
      badgeClass: 'badge-fresh',
      pct: Math.max(25, pct),
      color: '#16a34a',
    };
  }

  function orderStatusMeta(status) {
    const map = {
      yangi: { label: 'Yangi', cls: 'badge-info' },
      tasdiqlandi: { label: 'Tasdiqlandi', cls: 'badge-soon' },
      yetkazilmoqda: { label: 'Yetkazilmoqda', cls: 'badge-soon' },
      yetkazildi: { label: 'Yetkazildi', cls: 'badge-fresh' },
      bekor: { label: 'Bekor qilindi', cls: 'badge-expired' },
    };
    return map[status] || { label: status, cls: 'badge-neutral' };
  }

  function renderAvatar(user, sizeClass = '') {
    if (user && user.avatar) {
      return `<img src="${esc(user.avatar)}" alt="${esc(user.name)}" class="avatar ${sizeClass}" />`;
    }
    return `<div class="avatar ${sizeClass}">${esc(initials(user ? user.name : 'X'))}</div>`;
  }

  function prodImgAttrs(p) {
    const fb = p.fallback || window.BARAKA_HERO_FALLBACK;
    return `src="${esc(p.image || fb)}" data-fallback="${esc(fb)}" onerror="if(this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}"`;
  }

  function showToast(msg, type = 'success') {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `${type === 'error' || type === 'warn' ? I.alert : I.check}<span>${esc(msg)}</span>`;
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function cartCount() {
    return ui.cart.reduce((s, item) => s + item.qty, 0);
  }

  function cartSubtotal() {
    return ui.cart.reduce((s, item) => {
      const p = db.products.find((x) => x.id === item.productId);
      return p ? s + p.price * item.qty : s;
    }, 0);
  }

  function addToCart(productId, qty = 1) {
    const p = db.products.find((x) => x.id === productId);
    if (!p) return;
    const exp = getExpiryInfo(p);
    if (exp.status === 'expired') {
      showToast("Bu mahsulotning muddati o'tgan — sotuvdan olingan!", 'error');
      return;
    }
    const cu = currentUser();
    if (cu && cu.role === 'buyer' && cu.blocked) {
      showToast("Hisobingiz bloklangan. Buyurtma bera olmaysiz.", 'error');
      return;
    }
    const existing = ui.cart.find((c) => c.productId === productId);
    if (existing) {
      existing.qty = Math.min(p.stock || 99, existing.qty + qty);
    } else {
      ui.cart.push({ productId, qty: Math.min(p.stock || 99, qty) });
    }
    showToast(`"${p.name}" savatga qo'shildi`);
    render();
  }

  function compressImageFile(file, maxW, quality, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxW / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        callback(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => showToast("Rasmni o'qib bo'lmadi", 'error');
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function genOrderId() {
    const nums = db.orders.map((o) => parseInt((o.id || '').replace(/\D/g, ''), 10) || 1000);
    return `BRK-${Math.max(1043, ...nums) + 1}`;
  }

  function getFilteredProducts() {
    const q = ui.search.trim().toLowerCase();
    let list = db.products.filter((p) => {
      if (ui.category !== 'all' && p.category !== ui.category) return false;
      if (ui.expiryFilter !== 'all' && getExpiryInfo(p).status !== ui.expiryFilter) return false;
      if (q) {
        const hay = `${p.name} ${p.description} ${p.origin} ${catLabel(p.category)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (ui.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (ui.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (ui.sort === 'expiry') list = [...list].sort((a, b) => getExpiryInfo(a).days - getExpiryInfo(b).days);
    return list;
  }

  // ---------------- Top Navbar ----------------
  function renderTopbar() {
    const cu = currentUser();
    const unread = db.messages.filter((m) => !m.read).length;
    const roleMode = cu ? cu.role : 'guest';

    return `
      <header class="topbar">
        <div class="container topbar-inner">
          <button class="brand" data-action="go-store">
            <span class="brand-mark">${I.leaf}</span>
            <span>
              ${esc(db.store.name)}
              <span class="brand-sub">${esc(db.store.tagline)}</span>
            </span>
          </button>

          <nav class="nav-links" aria-label="Asosiy menyu">
            ${
              ui.view === 'store'
                ? `
                  <button class="nav-link active" data-action="scroll-to" data-target="catalog">Mahsulotlar</button>
                  <button class="nav-link" data-action="scroll-to" data-target="freshness">Muddat haqida</button>
                  <button class="nav-link" data-action="scroll-to" data-target="location">Manzil</button>
                  <button class="nav-link" data-action="scroll-to" data-target="contact">Aloqa</button>
                `
                : `
                  <button class="nav-link" data-action="go-store">← Do'konga qaytish</button>
                  ${
                    roleMode === 'seller'
                      ? `<button class="nav-link active" data-action="switch-view" data-view="seller">Sotuvchi paneli</button>`
                      : ''
                  }
                  ${
                    roleMode === 'admin'
                      ? `<button class="nav-link active" data-action="switch-view" data-view="admin">Admin paneli ${unread ? `(${unread})` : ''}</button>`
                      : ''
                  }
                `
            }
          </nav>

          <div class="topbar-actions">
            ${
              ui.view === 'store'
                ? `
                  <button class="icon-btn" data-action="open-cart" aria-label="Savat">
                    ${I.cart}
                    <span class="hide-sm">Savat</span>
                    ${cartCount() > 0 ? `<span class="badge-count">${cartCount()}</span>` : ''}
                  </button>
                `
                : ''
            }

            ${
              cu
                ? `
                  <button class="avatar-chip" data-action="open-account">
                    ${renderAvatar(cu)}
                    <span class="tabular" style="max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(cu.name.split(' ')[0])}</span>
                  </button>
                `
                : ''
            }
          </div>
        </div>
      </header>
    `;
  }

  // ---------------- Storefront (Buyer View) ----------------
  function renderStorefront() {
    const cu = currentUser();
    const products = getFilteredProducts();
    const expiredCount = db.products.filter((p) => getExpiryInfo(p).status === 'expired').length;
    const freshCount = db.products.filter((p) => getExpiryInfo(p).status !== 'expired').length;

    const categoryCards = window.BARAKA_CATEGORIES.filter((c) => c.id !== 'all')
      .map((c) => {
        const count = db.products.filter((p) => p.category === c.id).length;
        return `
          <button class="cat-card ${ui.category === c.id ? 'active' : ''}" data-action="set-category" data-cat="${c.id}">
            <span class="cat-icon" style="background:${c.bg};">${c.icon}</span>
            <span>
              <span class="cat-name">${esc(c.label)}</span><br/>
              <span class="cat-count">${count} ta mahsulot</span>
            </span>
          </button>
        `;
      })
      .join('');

    const productCards = products.length
      ? products
          .map((p) => {
            const exp = getExpiryInfo(p);
            const seller = getUser(p.sellerId);
            const discountPct = p.oldPrice && p.oldPrice > p.price ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
            const isExp = exp.status === 'expired';
            return `
              <article class="product-card ${isExp ? 'is-expired' : ''}">
                <div class="product-thumb" data-action="open-product" data-id="${esc(p.id)}">
                  <img ${prodImgAttrs(p)} alt="${esc(p.name)}" loading="lazy" />
                  <div class="thumb-top-left">
                    <span class="badge ${exp.badgeClass}">${esc(exp.shortLabel)}</span>
                  </div>
                  ${
                    discountPct > 0 && !isExp
                      ? `<div class="thumb-top-right"><span class="badge badge-discount">-${discountPct}%</span></div>`
                      : ''
                  }
                </div>
                <div class="product-body">
                  <div class="product-cat-row">
                    <span>${esc(catLabel(p.category))}</span>
                    <span>${esc(seller ? seller.shopName || seller.name : '')}</span>
                  </div>
                  <h3 class="product-title" data-action="open-product" data-id="${esc(p.id)}">${esc(p.name)}</h3>
                  <p class="product-guide-snippet">${esc(p.guide?.storage || p.description)}</p>
                  <div class="product-expiry-line ${exp.status}">
                    ${isExp ? I.alert : I.clock}
                    <span>Muddat: <strong>${esc(formatDate(p.expiresAt))}</strong> (${esc(exp.label)})</span>
                  </div>
                  <div class="product-foot">
                    <div>
                      ${p.oldPrice > p.price ? `<span class="price-old tabular">${esc(formatSum(p.oldPrice))}</span>` : ''}
                      <span class="price-now tabular">${esc(formatSum(p.price))}</span>
                      <span class="price-unit">/ ${esc(p.unit)}</span>
                    </div>
                    ${
                      isExp
                        ? `<button class="btn btn-sm btn-danger" data-action="open-product" data-id="${esc(p.id)}">Yo'riqnoma</button>`
                        : `<button class="btn btn-sm btn-primary" data-action="add-cart" data-id="${esc(p.id)}">${I.plus} Savat</button>`
                    }
                  </div>
                </div>
              </article>
            `;
          })
          .join('')
      : `
        <div class="empty-state" style="grid-column:1/-1;">
          <div style="font-size:2.4rem;">🔍</div>
          <h3>Mahsulot topilmadi</h3>
          <p>Qidiruv so'zini yoki muddat/kategoriya filtrini o'zgartirib ko'ring.</p>
          <button class="btn btn-primary btn-sm" data-action="reset-filters">Filtrlarni tozalash</button>
        </div>
      `;

    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(db.store.lat + ',' + db.store.lng)}`;
    const yandexUrl = `https://yandex.uz/maps/?pt=${encodeURIComponent(db.store.lng + ',' + db.store.lat)}&z=16&l=map`;

    return `
      <main>
        ${
          cu && cu.role === 'buyer' && cu.blocked
            ? `
              <div class="container">
                <div class="status-banner danger">
                  ${I.ban}
                  <div>
                    <strong>Hisobingiz administrator tomonidan bloklangan.</strong>
                    Sabab: ${esc(cu.blockReason || "Qoidalarni buzish.")}
                    (Mahsulotlarni ko'rish mumkin, lekin buyurtma va xabar yuborish cheklangan.)
                  </div>
                </div>
              </div>
            `
            : ''
        }

        <!-- Hero -->
        <section class="hero">
          <div class="container">
            <div class="hero-card fade-up">
              <div class="hero-content">
                <span class="hero-eyebrow">${I.shield} Xavfsiz shaxsiy kabinet orqali sifatli xarid</span>
                <h1 class="hero-title">Yangi oziq-ovqat va sifatli kiyimlar — <span>har kuni bir joyda</span></h1>
                <p class="hero-desc">
                  Sabzavotlar, mevalar, ichimliklar va paxtali kiyim-kechaklar. Har bir mahsulotning narxi,
                  yaroqlilik muddati va saqlash yo'riqnomasi ochiq ko'rsatiladi.
                </p>
                <div class="hero-actions">
                  <button class="btn btn-primary btn-lg" data-action="scroll-to" data-target="catalog">Xaridni boshlash ${I.arrowRight}</button>
                  <button class="btn btn-secondary btn-lg" data-action="scroll-to" data-target="location">${I.pin} Do'kon manzili</button>
                  ${
                    cu && cu.role === 'buyer'
                      ? `<button class="btn btn-soft btn-lg" data-action="open-buyer-hub">${I.bag} Buyurtmalarim</button>`
                      : `<button class="btn btn-soft btn-lg" data-action="scroll-to" data-target="contact">${I.mail} Xabar yuborish</button>`
                  }
                </div>
                <div class="hero-stats">
                  <div>
                    <div class="hero-stat-val tabular">${freshCount} ta</div>
                    <div class="hero-stat-lbl">Yangi va faol mahsulot</div>
                  </div>
                  <div>
                    <div class="hero-stat-val tabular">${expiredCount} ta</div>
                    <div class="hero-stat-lbl">Muddati o'tgan (nazoratda)</div>
                  </div>
                  <div>
                    <div class="hero-stat-val">45 daq</div>
                    <div class="hero-stat-lbl">Tezkor yetkazish</div>
                  </div>
                </div>
              </div>
              <div class="hero-visual">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85"
                  data-fallback="${esc(window.BARAKA_HERO_FALLBACK)}"
                  onerror="if(this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}"
                  alt="Baraka Market yangi oziq-ovqat mahsulotlari"
                />
                <div class="hero-float-card">
                  <div>
                    <div class="hero-float-title">${I.pin} ${esc(db.store.landmark)}</div>
                    <div class="hero-float-sub">${esc(db.store.hours)} • Bepul yetkazish ${esc(formatSum(db.store.freeDeliveryFrom))} dan</div>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="scroll-to" data-target="location">Xarita</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Categories -->
        <section class="section" style="padding-top:16px;padding-bottom:10px;">
          <div class="container">
            <div class="cat-grid">${categoryCards}</div>
          </div>
        </section>

        <!-- Product Catalog -->
        <section class="section" id="catalog">
          <div class="container">
            <div class="section-head">
              <div>
                <h2 class="section-title">Mahsulotlar katalogi</h2>
                <p class="section-sub">Mahsulot ustiga bosib to'liq <strong>yo'riqnoma</strong>, saqlash sharoiti va sotuvchi ma'lumotlarini ko'ring.</p>
              </div>
              <span class="badge badge-neutral tabular">${products.length} ta natija</span>
            </div>

            <div class="toolbar">
              <div class="search-box">
                ${I.search}
                <input
                  id="catalog-search"
                  class="input"
                  type="text"
                  value="${esc(ui.search)}"
                  placeholder="Mahsulot qidirish (masalan: pomidor, olma, sut)..."
                />
              </div>

              <div class="chip-group">
                <button class="chip ${ui.category === 'all' ? 'active' : ''}" data-action="set-category" data-cat="all">Barchasi</button>
                <button class="chip ${ui.expiryFilter === 'all' ? 'active' : ''}" data-action="set-expiry" data-exp="all">Barcha muddat</button>
                <button class="chip ${ui.expiryFilter === 'fresh' ? 'active' : ''}" data-action="set-expiry" data-exp="fresh">✓ Muddati o'tmagan</button>
                <button class="chip warn ${ui.expiryFilter === 'soon' ? 'active' : ''}" data-action="set-expiry" data-exp="soon">⏳ Muddati yaqin</button>
                <button class="chip danger ${ui.expiryFilter === 'expired' ? 'active' : ''}" data-action="set-expiry" data-exp="expired">⚠ Muddati o'tgan</button>
              </div>

              <select id="catalog-sort" class="select" style="width:auto;min-width:170px;">
                <option value="featured" ${ui.sort === 'featured' ? 'selected' : ''}>Saralash: Ommabop</option>
                <option value="price-asc" ${ui.sort === 'price-asc' ? 'selected' : ''}>Arzondan qimmatga</option>
                <option value="price-desc" ${ui.sort === 'price-desc' ? 'selected' : ''}>Qimmatdan arzonga</option>
                <option value="expiry" ${ui.sort === 'expiry' ? 'selected' : ''}>Muddati yaqinlar oldinda</option>
              </select>
            </div>

            <div class="product-grid">${productCards}</div>
          </div>
        </section>

        <!-- Freshness & Expiry Guide -->
        <section class="section" id="freshness">
          <div class="container">
            <div class="section-head">
              <div>
                <h2 class="section-title">Yaroqlilik muddati va sifat yo'riqnomasi</h2>
                <p class="section-sub">Har bir xaridor sog'lig'ini himoya qilish uchun barcha mahsulotlar 3 bosqichda nazorat qilinadi.</p>
              </div>
            </div>
            <div class="guide-strip">
              <div class="guide-box">
                <div class="guide-dot" style="background:#dcfce7;color:#166534;">✓</div>
                <div>
                  <h4>Muddati o'tmagan (Yangi)</h4>
                  <p>Yaroqlilik muddatidan 5 kundan ko'p qolgan mahsulotlar. Xavfsiz xarid qilish va uzoqroq saqlash mumkin.</p>
                </div>
              </div>
              <div class="guide-box">
                <div class="guide-dot" style="background:#fef3c7;color:#92400e;">!</div>
                <div>
                  <h4>Muddati yaqin (0–5 kun)</h4>
                  <p>Qisqa muddat ichida iste'mol qilish tavsiya etiladigan mahsulotlar. Saqlash haroratiga qat'iy amal qiling.</p>
                </div>
              </div>
              <div class="guide-box">
                <div class="guide-dot" style="background:#fee2e2;color:#991b1b;">×</div>
                <div>
                  <h4>Muddati o'tgan (Bloklangan)</h4>
                  <p>Muddati tugagan mahsulotlarni savatga qo'shish avtomatik bloklanadi va administratorga ko'rinadi.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Location & Contact -->
        <section class="section" id="location">
          <div class="container">
            <div class="section-head">
              <div>
                <h2 class="section-title">Do'kon manzili va admin bilan aloqa</h2>
                <p class="section-sub">Tashrif buyuring yoki savollaringizni to'g'ridan-to'g'ri administratorga yuboring.</p>
              </div>
            </div>

            <div class="location-grid">
              <div class="card">
                <div class="map-wrap">
                  <svg class="map-svg" viewBox="0 0 700 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Baraka Market joylashgan xarita">
                    <rect width="700" height="320" fill="#eaf1e6"/>
                    <!-- Park patches -->
                    <rect x="30" y="28" width="160" height="105" rx="18" fill="#d3e8cd"/>
                    <rect x="490" y="185" width="170" height="100" rx="18" fill="#d3e8cd"/>
                    <circle cx="520" cy="68" r="34" fill="#d3e8cd"/>
                    <!-- Secondary streets -->
                    <path d="M0 95 L700 95 M0 225 L700 225 M140 0 L140 320 M560 0 L560 320" stroke="#ffffff" stroke-width="10"/>
                    <!-- Blocks -->
                    <rect x="170" y="120" width="90" height="80" rx="10" fill="#dfe6da"/>
                    <rect x="285" y="120" width="75" height="80" rx="10" fill="#dfe6da"/>
                    <rect x="395" y="120" width="135" height="80" rx="10" fill="#dbe6d6"/>
                    <rect x="170" y="20" width="170" height="52" rx="10" fill="#dfe6da"/>
                    <rect x="380" y="20" width="100" height="52" rx="10" fill="#dfe6da"/>
                    <!-- Main Avenue -->
                    <path d="M0 170 Q240 165 370 155 T700 140" fill="none" stroke="#fff7d6" stroke-width="24"/>
                    <path d="M0 170 Q240 165 370 155 T700 140" fill="none" stroke="#f5d46e" stroke-width="2" stroke-dasharray="10 10"/>
                    <path d="M350 0 L365 320" fill="none" stroke="#ffffff" stroke-width="18"/>
                    <!-- Labels -->
                    <text x="64" y="84" font-size="12" font-weight="700" fill="#3a6b43">Chilonzor bog'i</text>
                    <text x="515" y="242" font-size="12" font-weight="700" fill="#3a6b43">Yashil xiyobon</text>
                    <text x="38" y="160" font-size="12" font-weight="700" fill="#7c5c00">Bunyodkor ko'chasi</text>
                    <!-- Metro badge -->
                    <rect x="195" y="180" width="106" height="24" rx="12" fill="#1d4ed8"/>
                    <text x="248" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">M  Chilonzor</text>
                    <!-- Store pin -->
                    <circle cx="360" cy="148" r="18" fill="#14532d" opacity="0.28" class="pin-pulse"/>
                    <path d="M360 102 C343 102 331 114 331 130 C331 151 360 174 360 174 C360 174 389 151 389 130 C389 114 377 102 360 102 Z" fill="#14532d"/>
                    <circle cx="360" cy="130" r="11" fill="#ffffff"/>
                    <circle cx="360" cy="130" r="5" fill="#ea580c"/>
                    <rect x="394" y="106" width="142" height="36" rx="10" fill="#14532d"/>
                    <text x="465" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">${esc(db.store.name)}</text>
                  </svg>
                  <div class="map-overlay-card">
                    <div>
                      <div style="font-weight:800;font-size:0.9rem;">${esc(db.store.address)}</div>
                      <div style="font-size:0.78rem;color:var(--text-muted);">${esc(db.store.landmark)}</div>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                      <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Google Maps</a>
                      <a href="${yandexUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Yandex Maps</a>
                    </div>
                  </div>
                </div>

                <div class="info-list">
                  <div class="info-tile">
                    <div class="info-tile-lbl">Ish vaqti</div>
                    <div class="info-tile-val">${esc(db.store.hours)}</div>
                  </div>
                  <div class="info-tile">
                    <div class="info-tile-lbl">Telefon raqam</div>
                    <div class="info-tile-val tabular">${esc(db.store.phone)}</div>
                  </div>
                  <div class="info-tile">
                    <div class="info-tile-lbl">Yetkazib berish</div>
                    <div class="info-tile-val tabular">${esc(formatSum(db.store.deliveryFee))} (bepul ${esc(formatSum(db.store.freeDeliveryFrom))} dan)</div>
                  </div>
                  <div class="info-tile">
                    <div class="info-tile-lbl">Manzilni nusxalash</div>
                    <button class="btn btn-sm btn-soft" style="margin-top:2px;" data-action="copy-address">${I.copy} Nusxa olish</button>
                  </div>
                </div>
              </div>

              <div class="card" id="contact">
                <h3 style="margin:0 0 4px;font-size:1.18rem;font-weight:800;">Adminga xabar yuborish</h3>
                <p style="margin:0 0 16px;font-size:0.86rem;color:var(--text-muted);">
                  Mahsulot muddati, yetkazib berish yoki takliflaringiz bo'yicha yozing — xabar darhol Admin paneliga tushadi.
                </p>
                <form id="contact-form">
                  <div class="field-row">
                    <div class="field">
                      <label class="label">Ismingiz</label>
                      <input class="input" name="name" required value="${esc(cu ? cu.name : '')}" placeholder="Masalan: Jasur" />
                    </div>
                    <div class="field">
                      <label class="label">Telefon raqamingiz</label>
                      <input class="input" name="phone" required value="${esc(cu ? cu.phone : '')}" placeholder="+998 90 123 45 67" />
                    </div>
                  </div>
                  <div class="field">
                    <label class="label">Email (ixtiyoriy)</label>
                    <input class="input" name="email" type="email" value="${esc(cu ? cu.email : '')}" placeholder="email@mail.uz" />
                  </div>
                  <div class="field">
                    <label class="label">Mavzu</label>
                    <input class="input" name="subject" required placeholder="Masalan: Buyurtma yetkazib berish haqida" />
                  </div>
                  <div class="field">
                    <label class="label">Xabaringiz</label>
                    <textarea class="textarea" name="body" required placeholder="Savol yoki taklifingizni batafsil yozing..."></textarea>
                  </div>
                  <button type="submit" class="btn btn-primary btn-block">${I.send} Xabarni yuborish</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.1rem;color:#fff;margin-bottom:10px;">
                <span class="brand-mark">${I.leaf}</span> ${esc(db.store.name)}
              </div>
              <p>${esc(db.store.address)}. Har kuni yangi oziq-ovqat, ichimliklar va sifatli kiyim-kechaklar.</p>
            </div>
            <div>
              <h4>Bo'limlar</h4>
              <ul>
                <li><button data-action="set-category" data-cat="sabzavot">Sabzavotlar</button></li>
                <li><button data-action="set-category" data-cat="meva">Mevalar</button></li>
                <li><button data-action="set-category" data-cat="ichimlik">Ichimliklar</button></li>
                <li><button data-action="set-category" data-cat="kiyim">Kiyim-kechaklar</button></li>
              </ul>
            </div>
            <div>
              <h4>Hisob</h4>
              <ul>
                <li><button data-action="open-account">Mening profilim</button></li>
                <li><button data-action="logout">Chiqish (login oynasi)</button></li>
              </ul>
            </div>
            <div>
              <h4>Aloqa</h4>
              <ul>
                <li>${esc(db.store.phone)}</li>
                <li>${esc(db.store.email)}</li>
                <li>${esc(db.store.hours)}</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${esc(db.store.name)}. Barcha huquqlar himoyalangan.</span>
            <button data-action="reset-demo" style="text-decoration:underline;">Demo ma'lumotlarni tiklash</button>
          </div>
        </div>
      </footer>
    `;
  }

  // ---------------- Seller Dashboard ----------------
  function renderSellerDashboard() {
    const cu = currentUser();
    if (!cu || cu.role !== 'seller') {
      return `<div class="container section"><div class="empty-state"><h3>Sotuvchi paneliga kirish kerak</h3><button class="btn btn-primary" data-action="quick-role" data-role="seller">Sotuvchi bo'lib kirish</button></div></div>`;
    }

    const myProducts = db.products.filter((p) => p.sellerId === cu.id);
    const mySoon = myProducts.filter((p) => getExpiryInfo(p).status === 'soon').length;
    const myExpired = myProducts.filter((p) => getExpiryInfo(p).status === 'expired').length;
    const myOrders = db.orders.filter((o) => o.items.some((it) => it.sellerId === cu.id));
    const activeOrders = myOrders.filter((o) => o.status !== 'yetkazildi' && o.status !== 'bekor').length;

    let bodyHtml = '';

    if (ui.sellerTab === 'overview') {
      bodyHtml = `
        <div class="section-head">
          <div>
            <h1 class="section-title">Assalomu alaykum, ${esc(cu.name.split(' ')[0])}!</h1>
            <p class="section-sub">${esc(cu.shopName || 'Sotuvchi')} — mahsulotlaringiz va buyurtmalaringiz holati.</p>
          </div>
          <button class="btn btn-primary" data-action="open-product-form">${I.plus} Yangi mahsulot</button>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-lbl">Jami mahsulotlarim</div>
            <div class="kpi-val brand tabular">${myProducts.length}</div>
            <div class="kpi-note">Katalogda ko'rinmoqda</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-lbl">Muddati yaqin</div>
            <div class="kpi-val warn tabular">${mySoon}</div>
            <div class="kpi-note">0–5 kun qolganlar</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-lbl">Muddati o'tgan</div>
            <div class="kpi-val danger tabular">${myExpired}</div>
            <div class="kpi-note">Yangilash tavsiya etiladi</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-lbl">Faol buyurtmalar</div>
            <div class="kpi-val tabular">${activeOrders}</div>
            <div class="kpi-note">Jami: ${myOrders.length} ta</div>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
            <h3 style="margin:0;font-size:1.05rem;">So'nggi mahsulotlar va muddat holati</h3>
            <button class="btn btn-sm btn-soft" data-action="seller-tab" data-tab="products">Barchasi →</button>
          </div>
          <div class="table-wrap">
            <table class="table">
              <thead>
                <tr><th>Mahsulot</th><th>Narxi</th><th>Muddat</th><th>Holati</th><th>Amal</th></tr>
              </thead>
              <tbody>
                ${myProducts
                  .slice(0, 6)
                  .map((p) => {
                    const exp = getExpiryInfo(p);
                    return `
                      <tr>
                        <td>
                          <div class="row-media">
                            <img ${prodImgAttrs(p)} class="row-thumb" alt="${esc(p.name)}" />
                            <div><strong>${esc(p.name)}</strong><div style="font-size:0.76rem;color:var(--text-subtle);">${esc(catLabel(p.category))} • ${p.stock} ${esc(p.unit)}</div></div>
                          </div>
                        </td>
                        <td class="tabular"><strong>${esc(formatSum(p.price))}</strong></td>
                        <td>${esc(formatDate(p.expiresAt))}</td>
                        <td><span class="badge ${exp.badgeClass}">${esc(exp.shortLabel)}</span></td>
                        <td><button class="btn btn-sm btn-secondary" data-action="open-product-form" data-id="${esc(p.id)}">${I.edit} Tahrir</button></td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (ui.sellerTab === 'products') {
      bodyHtml = `
        <div class="section-head">
          <div>
            <h1 class="section-title">Mahsulotlarim (${myProducts.length})</h1>
            <p class="section-sub">Rasm joylang, narx, muddat va saqlash yo'riqnomasini yangilang.</p>
          </div>
          <button class="btn btn-primary" data-action="open-product-form">${I.plus} Mahsulot qo'shish</button>
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr><th>Mahsulot</th><th>Kategoriya</th><th>Narx</th><th>Zaxira</th><th>Yaroqlilik muddati</th><th>Holat</th><th>Amallar</th></tr>
            </thead>
            <tbody>
              ${
                myProducts.length
                  ? myProducts
                      .map((p) => {
                        const exp = getExpiryInfo(p);
                        return `
                          <tr>
                            <td>
                              <div class="row-media">
                                <img ${prodImgAttrs(p)} class="row-thumb" alt="${esc(p.name)}" />
                                <div>
                                  <strong>${esc(p.name)}</strong>
                                  <div style="font-size:0.75rem;color:var(--text-subtle);">${esc(p.origin)}</div>
                                </div>
                              </div>
                            </td>
                            <td>${esc(catLabel(p.category))}</td>
                            <td class="tabular"><strong>${esc(formatSum(p.price))}</strong><div style="font-size:0.74rem;color:var(--text-subtle);">/${esc(p.unit)}</div></td>
                            <td class="tabular">${p.stock}</td>
                            <td>${esc(formatDate(p.expiresAt))}</td>
                            <td><span class="badge ${exp.badgeClass}">${esc(exp.shortLabel)}</span></td>
                            <td>
                              <div style="display:flex;gap:6px;">
                                <button class="btn btn-sm btn-secondary" data-action="open-product-form" data-id="${esc(p.id)}" title="Tahrirlash">${I.edit}</button>
                                <button class="btn btn-sm btn-danger" data-action="delete-product" data-id="${esc(p.id)}" title="O'chirish">${I.trash}</button>
                              </div>
                            </td>
                          </tr>
                        `;
                      })
                      .join('')
                  : `<tr><td colspan="7" style="text-align:center;padding:30px;">Hozircha mahsulot yo'q. "+ Mahsulot qo'shish" tugmasini bosing.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      `;
    } else if (ui.sellerTab === 'orders') {
      bodyHtml = `
        <div class="section-head">
          <div>
            <h1 class="section-title">Kelgan buyurtmalar</h1>
            <p class="section-sub">Sizning mahsulotlaringiz ishtirok etgan buyurtmalar holatini yangilang.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr><th>Buyurtma</th><th>Xaridor</th><th>Mahsulotlarim</th><th>Jami</th><th>Holat</th></tr>
            </thead>
            <tbody>
              ${
                myOrders.length
                  ? myOrders
                      .map((o) => {
                        const myItems = o.items.filter((it) => it.sellerId === cu.id);
                        const mySum = myItems.reduce((s, it) => s + it.price * it.qty, 0);
                        return `
                          <tr>
                            <td><strong>#${esc(o.id)}</strong><div style="font-size:0.75rem;color:var(--text-subtle);">${esc(formatDateTime(o.createdAt))}</div></td>
                            <td><strong>${esc(o.buyerName)}</strong><div style="font-size:0.75rem;color:var(--text-subtle);">${esc(o.buyerPhone)}</div></td>
                            <td>${myItems.map((it) => `<div>${esc(it.name)} × ${it.qty} ${esc(it.unit)}</div>`).join('')}</td>
                            <td class="tabular"><strong>${esc(formatSum(mySum))}</strong></td>
                            <td>
                              <select class="select" style="min-width:140px;" data-order-status="${esc(o.id)}">
                                <option value="yangi" ${o.status === 'yangi' ? 'selected' : ''}>Yangi</option>
                                <option value="tasdiqlandi" ${o.status === 'tasdiqlandi' ? 'selected' : ''}>Tasdiqlandi</option>
                                <option value="yetkazilmoqda" ${o.status === 'yetkazilmoqda' ? 'selected' : ''}>Yetkazilmoqda</option>
                                <option value="yetkazildi" ${o.status === 'yetkazildi' ? 'selected' : ''}>Yetkazildi</option>
                                <option value="bekor" ${o.status === 'bekor' ? 'selected' : ''}>Bekor qilindi</option>
                              </select>
                            </td>
                          </tr>
                        `;
                      })
                      .join('')
                  : `<tr><td colspan="5" style="text-align:center;padding:30px;">Hozircha buyurtmalar yo'q.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      `;
    } else if (ui.sellerTab === 'profile') {
      const previewAvatar = ui.draftAvatarImg || cu.avatar || '';
      bodyHtml = `
        <div class="section-head">
          <div>
            <h1 class="section-title">Profilni o'zgartirish va rasm joylash</h1>
            <p class="section-sub">O'zgartirishlar mahsulot kartochkalarida va xaridorlar ko'radigan sotuvchi oynasida darhol yangilanadi.</p>
          </div>
        </div>
        <div class="card" style="max-width:720px;">
          <form id="seller-profile-form">
            <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;padding-bottom:18px;margin-bottom:18px;border-bottom:1px solid var(--line);">
              ${
                previewAvatar
                  ? `<img src="${esc(previewAvatar)}" class="avatar lg" alt="Profil rasmi" />`
                  : `<div class="avatar lg">${esc(initials(cu.name))}</div>`
              }
              <div>
                <div style="font-weight:800;font-size:1.05rem;">${esc(cu.name)}</div>
                <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:10px;">${esc(cu.shopName || 'Sotuvchi')} • ${esc(cu.email)}</div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <label class="btn btn-sm btn-primary" style="cursor:pointer;">
                    ${I.upload} Rasm joylash
                    <input type="file" accept="image/*" id="seller-avatar-input" hidden />
                  </label>
                  ${
                    previewAvatar
                      ? `<button type="button" class="btn btn-sm btn-danger" data-action="remove-avatar">${I.trash} Rasmni o'chirish</button>`
                      : ''
                  }
                </div>
                <div class="helper">JPG, PNG yoki WebP formatidagi rasmni kompyuteringizdan tanlang.</div>
              </div>
            </div>

            <div class="field-row">
              <div class="field">
                <label class="label">To'liq ism-familiya</label>
                <input class="input" name="name" required value="${esc(cu.name)}" />
              </div>
              <div class="field">
                <label class="label">Do'kon / Bo'lim nomi</label>
                <input class="input" name="shopName" required value="${esc(cu.shopName || '')}" />
              </div>
            </div>
            <div class="field-row">
              <div class="field">
                <label class="label">Telefon raqam</label>
                <input class="input" name="phone" required value="${esc(cu.phone || '')}" />
              </div>
              <div class="field">
                <label class="label">Ish vaqti</label>
                <input class="input" name="hours" value="${esc(cu.hours || '08:00 — 21:00')}" />
              </div>
            </div>
            <div class="field">
              <label class="label">Joylashuv / Bo'lim manzili</label>
              <input class="input" name="address" value="${esc(cu.address || '')}" />
            </div>
            <div class="field">
              <label class="label">Sotuvchi haqida qisqacha ma'lumot</label>
              <textarea class="textarea" name="bio">${esc(cu.bio || '')}</textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-lg">${I.check} O'zgarishlarni saqlash</button>
          </form>
        </div>
        <div class="card" style="max-width:720px;margin-top:18px;">
          <h3 style="margin:0 0 6px;font-size:1.05rem;">${I.lock} Parolni o'zgartirish</h3>
          <p style="margin:0 0 14px;font-size:0.84rem;color:var(--text-muted);">Yangi parol kamida 4 belgidan iborat bo'lsin.</p>
          <form id="change-password-form">
            <div class="field-row">
              <div class="field">
                <label class="label">Joriy parol</label>
                <input class="input" name="currentPassword" type="password" required placeholder="Hozirgi parol" />
              </div>
              <div class="field">
                <label class="label">Yangi parol</label>
                <input class="input" name="newPassword" type="password" required minlength="4" placeholder="Yangi parol" />
              </div>
            </div>
            <div class="field">
              <label class="label">Yangi parolni takrorlang</label>
              <input class="input" name="confirmPassword" type="password" required minlength="4" placeholder="Yangi parolni qayta kiriting" />
            </div>
            <button type="submit" class="btn btn-soft">${I.lock} Parolni yangilash</button>
          </form>
        </div>
      `;
    }

    return `
      <div class="dash-shell">
        <aside class="dash-sidebar">
          <div class="dash-role-box">
            <span class="dash-role-tag">Sotuvchi paneli</span>
            <div class="dash-role-name">${esc(cu.name)}</div>
            <div class="dash-role-sub">${esc(cu.shopName || '')}</div>
          </div>
          <button class="dash-nav-btn ${ui.sellerTab === 'overview' ? 'active' : ''}" data-action="seller-tab" data-tab="overview">
            <span class="dash-nav-btn-left">${I.grid} Umumiy ko'rinish</span>
          </button>
          <button class="dash-nav-btn ${ui.sellerTab === 'products' ? 'active' : ''}" data-action="seller-tab" data-tab="products">
            <span class="dash-nav-btn-left">${I.box} Mahsulotlarim</span>
            <span class="badge badge-neutral">${myProducts.length}</span>
          </button>
          <button class="dash-nav-btn ${ui.sellerTab === 'orders' ? 'active' : ''}" data-action="seller-tab" data-tab="orders">
            <span class="dash-nav-btn-left">${I.bag} Buyurtmalar</span>
            ${activeOrders ? `<span class="dash-nav-badge">${activeOrders}</span>` : ''}
          </button>
          <button class="dash-nav-btn ${ui.sellerTab === 'profile' ? 'active' : ''}" data-action="seller-tab" data-tab="profile">
            <span class="dash-nav-btn-left">${I.user} Profil va rasm</span>
          </button>
          <button class="dash-nav-btn" style="margin-top:auto;" data-action="go-store">
            <span class="dash-nav-btn-left">← Do'konga qaytish</span>
          </button>
        </aside>
        <main class="dash-main fade-up">${bodyHtml}</main>
      </div>
    `;
  }

  // ---------------- Admin Dashboard ----------------
  function renderAdminDashboard() {
    const cu = currentUser();
    if (!cu || cu.role !== 'admin') {
      return `<div class="container section"><div class="empty-state"><h3>Admin paneliga kirish kerak</h3><button class="btn btn-primary" data-action="quick-role" data-role="admin">Admin bo'lib kirish</button></div></div>`;
    }

    const buyers = db.users.filter((u) => u.role === 'buyer');
    const blockedCount = buyers.filter((u) => u.blocked).length;
    const unreadMsgs = db.messages.filter((m) => !m.read).length;
    const expiredProducts = db.products.filter((p) => getExpiryInfo(p).status === 'expired');
    const newOrders = db.orders.filter((o) => o.status === 'yangi').length;
    const revenue = db.orders.filter((o) => o.status !== 'bekor').reduce((s, o) => s + o.total, 0);

    let bodyHtml = '';

    if (ui.adminTab === 'overview') {
      bodyHtml = `
        <div class="section-head">
          <div>
            <h1 class="section-title">Admin boshqaruv paneli</h1>
            <p class="section-sub">Xaridorlarni bloklash, xabarlarni o'qish, buyurtma yaratish va sifat nazorati.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-secondary" data-action="admin-tab" data-tab="messages">${I.mail} Xabarlar ${unreadMsgs ? `(${unreadMsgs})` : ''}</button>
            <button class="btn btn-primary" data-action="open-admin-order">${I.plus} Buyurtma qilish</button>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-lbl">Umumiy tushum</div>
            <div class="kpi-val brand tabular" style="font-size:1.28rem;">${esc(formatSum(revenue))}</div>
            <div class="kpi-note">${db.orders.length} ta buyurtma</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-lbl">O'qilmagan xabarlar</div>
            <div class="kpi-val warn tabular">${unreadMsgs}</div>
            <div class="kpi-note">Jami: ${db.messages.length} ta xabar</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-lbl">Bloklangan xaridorlar</div>
            <div class="kpi-val danger tabular">${blockedCount}</div>
            <div class="kpi-note">Jami xaridorlar: ${buyers.length} ta</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-lbl">Muddati o'tgan mahsulot</div>
            <div class="kpi-val danger tabular">${expiredProducts.length}</div>
            <div class="kpi-note">Jami mahsulotlar: ${db.products.length} ta</div>
          </div>
        </div>

        <div class="location-grid">
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <h3 style="margin:0;font-size:1.02rem;">Oxirgi xabarlar</h3>
              <button class="btn btn-sm btn-soft" data-action="admin-tab" data-tab="messages">Barchasini o'qish →</button>
            </div>
            ${db.messages
              .slice(0, 3)
              .map(
                (m) => `
                  <button class="msg-item ${!m.read ? 'unread' : ''}" style="margin-bottom:8px;" data-action="open-admin-msg" data-id="${esc(m.id)}">
                    <div style="display:flex;justify-content:space-between;gap:8px;">
                      <strong>${!m.read ? '<span class="msg-dot"></span>' : ''}${esc(m.subject)}</strong>
                      <span style="font-size:0.74rem;color:var(--text-subtle);">${esc(formatDate(m.createdAt))}</span>
                    </div>
                    <div style="font-size:0.8rem;color:var(--text-muted);margin-top:3px;">${esc(m.senderName)} — ${esc(m.body.slice(0, 68))}...</div>
                  </button>
                `
              )
              .join('')}
          </div>

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <h3 style="margin:0;font-size:1.02rem;">Muddati o'tgan mahsulotlar nazorati</h3>
              <button class="btn btn-sm btn-soft" data-action="admin-tab" data-tab="products">Boshqarish →</button>
            </div>
            ${
              expiredProducts.length
                ? expiredProducts
                    .map(
                      (p) => `
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border:1px solid var(--danger-border);background:var(--danger-bg);border-radius:12px;margin-bottom:8px;">
                          <div class="row-media">
                            <img ${prodImgAttrs(p)} class="row-thumb" alt="${esc(p.name)}" />
                            <div>
                              <strong style="font-size:0.88rem;">${esc(p.name)}</strong>
                              <div style="font-size:0.75rem;color:var(--danger);">Muddat: ${esc(formatDate(p.expiresAt))}</div>
                            </div>
                          </div>
                          <button class="btn btn-sm btn-danger" data-action="delete-product" data-id="${esc(p.id)}">${I.trash} O'chirish</button>
                        </div>
                      `
                    )
                    .join('')
                : `<div class="status-banner success" style="margin-top:0;">${I.check} Barcha mahsulotlarning muddati joyida!</div>`
            }
          </div>
        </div>
      `;
    } else if (ui.adminTab === 'buyers') {
      const q = ui.buyerSearch.trim().toLowerCase();
      const filteredBuyers = buyers.filter((u) => {
        if (ui.buyerFilter === 'active' && u.blocked) return false;
        if (ui.buyerFilter === 'blocked' && !u.blocked) return false;
        if (q) {
          return `${u.name} ${u.email} ${u.phone}`.toLowerCase().includes(q);
        }
        return true;
      });

      bodyHtml = `
        <div class="section-head">
          <div>
            <h1 class="section-title">Xaridorlarni boshqarish va bloklash</h1>
            <p class="section-sub">Bloklangan xaridorlar buyurtma bera olmaydi va xabar yubora olmaydi.</p>
          </div>
        </div>

        <div class="toolbar">
          <div class="search-box">
            ${I.search}
            <input id="buyer-search" class="input" type="text" value="${esc(ui.buyerSearch)}" placeholder="Ism, telefon yoki email qidirish..." />
          </div>
          <div class="chip-group">
            <button class="chip ${ui.buyerFilter === 'all' ? 'active' : ''}" data-action="buyer-filter" data-val="all">Barchasi (${buyers.length})</button>
            <button class="chip ${ui.buyerFilter === 'active' ? 'active' : ''}" data-action="buyer-filter" data-val="active">Faol (${buyers.length - blockedCount})</button>
            <button class="chip danger ${ui.buyerFilter === 'blocked' ? 'active' : ''}" data-action="buyer-filter" data-val="blocked">Bloklangan (${blockedCount})</button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr><th>Xaridor</th><th>Telefon / Email</th><th>Buyurtmalar</th><th>Sarflagan</th><th>Holat</th><th>Amal</th></tr>
            </thead>
            <tbody>
              ${filteredBuyers
                .map((u) => {
                  const uOrders = db.orders.filter((o) => o.buyerId === u.id || o.buyerPhone === u.phone);
                  const spent = uOrders.filter((o) => o.status !== 'bekor').reduce((s, o) => s + o.total, 0);
                  return `
                    <tr>
                      <td>
                        <div class="row-media">
                          ${renderAvatar(u)}
                          <div>
                            <strong>${esc(u.name)}</strong>
                            ${u.blocked && u.blockReason ? `<div style="font-size:0.74rem;color:var(--danger);max-width:240px;">Sabab: ${esc(u.blockReason)}</div>` : `<div style="font-size:0.74rem;color:var(--text-subtle);">${esc(u.address || '')}</div>`}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="tabular">${esc(u.phone || '—')}</div>
                        <div style="font-size:0.75rem;color:var(--text-subtle);">${esc(u.email)}</div>
                      </td>
                      <td class="tabular"><strong>${uOrders.length}</strong> ta</td>
                      <td class="tabular">${esc(formatSum(spent))}</td>
                      <td>
                        ${
                          u.blocked
                            ? `<span class="badge badge-expired">${I.ban} Bloklangan</span>`
                            : `<span class="badge badge-fresh">${I.check} Faol</span>`
                        }
                      </td>
                      <td>
                        ${
                          u.blocked
                            ? `<button class="btn btn-sm btn-soft" data-action="unblock-buyer" data-id="${esc(u.id)}">Blokdan chiqarish</button>`
                            : `<button class="btn btn-sm btn-danger" data-action="open-block-modal" data-id="${esc(u.id)}">${I.ban} Bloklash</button>`
                        }
                      </td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (ui.adminTab === 'messages') {
      const filteredMsgs = db.messages.filter((m) => {
        if (ui.msgFilter === 'unread') return !m.read;
        if (ui.msgFilter === 'replied') return !!m.reply;
        return true;
      });
      const activeMsg = filteredMsgs.find((m) => m.id === ui.selectedMsgId) || filteredMsgs[0] || null;
      const senderUser = activeMsg && activeMsg.senderId ? getUser(activeMsg.senderId) : null;

      bodyHtml = `
        <div class="section-head">
          <div>
            <h1 class="section-title">Xaridorlardan kelgan xabarlar</h1>
            <p class="section-sub">Xabarni tanlab o'qing, javob yozing yoki qoidabuzar xaridorni bloklang.</p>
          </div>
          <div class="chip-group">
            <button class="chip ${ui.msgFilter === 'all' ? 'active' : ''}" data-action="msg-filter" data-val="all">Barchasi (${db.messages.length})</button>
            <button class="chip warn ${ui.msgFilter === 'unread' ? 'active' : ''}" data-action="msg-filter" data-val="unread">O'qilmagan (${unreadMsgs})</button>
            <button class="chip ${ui.msgFilter === 'replied' ? 'active' : ''}" data-action="msg-filter" data-val="replied">Javob berilgan</button>
          </div>
        </div>

        <div class="inbox-grid">
          <div class="msg-list">
            ${
              filteredMsgs.length
                ? filteredMsgs
                    .map(
                      (m) => `
                        <button class="msg-item ${!m.read ? 'unread' : ''} ${activeMsg && activeMsg.id === m.id ? 'active' : ''}" data-action="select-msg" data-id="${esc(m.id)}">
                          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
                            <strong style="font-size:0.88rem;">${!m.read ? '<span class="msg-dot"></span>' : ''}${esc(m.senderName)}</strong>
                            <span style="font-size:0.72rem;color:var(--text-subtle);">${esc(formatDate(m.createdAt))}</span>
                          </div>
                          <div style="font-size:0.82rem;font-weight:700;margin-top:3px;">${esc(m.subject)}</div>
                          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(m.body)}</div>
                          ${m.reply ? `<div style="margin-top:6px;"><span class="badge badge-fresh">✓ Javob berildi</span></div>` : ''}
                        </button>
                      `
                    )
                    .join('')
                : `<div class="empty-state"><p>Xabarlar topilmadi.</p></div>`
            }
          </div>

          <div class="card">
            ${
              activeMsg
                ? `
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:14px;">
                    <div>
                      <h3 style="margin:0 0 4px;font-size:1.12rem;">${esc(activeMsg.subject)}</h3>
                      <div style="font-size:0.84rem;color:var(--text-muted);">
                        <strong>${esc(activeMsg.senderName)}</strong> • ${esc(activeMsg.senderPhone || '—')} ${activeMsg.senderEmail ? `• ${esc(activeMsg.senderEmail)}` : ''}
                      </div>
                      <div style="font-size:0.76rem;color:var(--text-subtle);margin-top:2px;">${esc(formatDateTime(activeMsg.createdAt))}</div>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button class="btn btn-sm btn-secondary" data-action="toggle-msg-read" data-id="${esc(activeMsg.id)}">
                        ${activeMsg.read ? "O'qilmagan qilish" : "O'qildi"}
                      </button>
                      ${
                        senderUser && senderUser.role === 'buyer'
                          ? senderUser.blocked
                            ? `<button class="btn btn-sm btn-soft" data-action="unblock-buyer" data-id="${esc(senderUser.id)}">Blokdan chiqarish</button>`
                            : `<button class="btn btn-sm btn-danger" data-action="open-block-modal" data-id="${esc(senderUser.id)}">${I.ban} Bloklash</button>`
                          : ''
                      }
                      <button class="btn btn-sm btn-danger" data-action="delete-msg" data-id="${esc(activeMsg.id)}">${I.trash}</button>
                    </div>
                  </div>

                  <div style="background:var(--bg);padding:16px;border-radius:14px;border:1px solid var(--line);line-height:1.65;margin-bottom:18px;white-space:pre-wrap;">${esc(activeMsg.body)}</div>

                  ${
                    activeMsg.reply
                      ? `
                        <div style="background:var(--brand-soft);border:1px solid var(--brand-border);padding:14px;border-radius:14px;margin-bottom:16px;">
                          <div style="font-size:0.76rem;font-weight:800;color:var(--brand);margin-bottom:4px;">Admin javobi (${esc(formatDateTime(activeMsg.repliedAt))})</div>
                          <div style="white-space:pre-wrap;">${esc(activeMsg.reply)}</div>
                        </div>
                      `
                      : ''
                  }

                  <form id="admin-reply-form" data-msg-id="${esc(activeMsg.id)}">
                    <label class="label">${activeMsg.reply ? 'Javobni tahrirlash' : 'Xaridorga javob yozish'}</label>
                    <textarea class="textarea" name="reply" required placeholder="Hurmatli xaridor, savolingizga javob...">${esc(activeMsg.reply || '')}</textarea>
                    <div style="margin-top:10px;display:flex;justify-content:flex-end;">
                      <button type="submit" class="btn btn-primary">${I.send} Javobni saqlash va yuborish</button>
                    </div>
                  </form>
                `
                : `<div class="empty-state" style="border:none;"><p>O'qish uchun chap ro'yxatdan xabar tanlang.</p></div>`
            }
          </div>
        </div>
      `;
    } else if (ui.adminTab === 'orders') {
      const filteredOrders = db.orders.filter((o) => ui.orderFilter === 'all' || o.status === ui.orderFilter);
      bodyHtml = `
        <div class="section-head">
          <div>
            <h1 class="section-title">Buyurtmalar (${db.orders.length})</h1>
            <p class="section-sub">Barcha buyurtmalarni boshqaring yoki xaridor nomidan yangi buyurtma yarating.</p>
          </div>
          <button class="btn btn-primary" data-action="open-admin-order">${I.plus} Yangi buyurtma qilish</button>
        </div>

        <div class="chip-group" style="margin-bottom:16px;">
          <button class="chip ${ui.orderFilter === 'all' ? 'active' : ''}" data-action="order-filter" data-val="all">Barchasi</button>
          <button class="chip ${ui.orderFilter === 'yangi' ? 'active' : ''}" data-action="order-filter" data-val="yangi">Yangi (${newOrders})</button>
          <button class="chip ${ui.orderFilter === 'yetkazilmoqda' ? 'active' : ''}" data-action="order-filter" data-val="yetkazilmoqda">Yetkazilmoqda</button>
          <button class="chip ${ui.orderFilter === 'yetkazildi' ? 'active' : ''}" data-action="order-filter" data-val="yetkazildi">Yetkazildi</button>
          <button class="chip danger ${ui.orderFilter === 'bekor' ? 'active' : ''}" data-action="order-filter" data-val="bekor">Bekor qilingan</button>
        </div>

        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr><th>ID / Sana</th><th>Xaridor</th><th>Tarkib</th><th>To'lov / Yetkazish</th><th>Jami</th><th>Holat</th></tr>
            </thead>
            <tbody>
              ${filteredOrders
                .map(
                  (o) => `
                    <tr>
                      <td><strong>#${esc(o.id)}</strong><div style="font-size:0.75rem;color:var(--text-subtle);">${esc(formatDateTime(o.createdAt))}</div></td>
                      <td>
                        <strong>${esc(o.buyerName)}</strong>
                        <div style="font-size:0.75rem;color:var(--text-subtle);">${esc(o.buyerPhone)}</div>
                        <div style="font-size:0.75rem;color:var(--text-muted);">${esc(o.address)}</div>
                      </td>
                      <td>${o.items.map((it) => `<div>${esc(it.name)} × ${it.qty}</div>`).join('')}</td>
                      <td>
                        <div style="font-weight:700;">${esc(o.paymentMethod)}</div>
                        <div style="font-size:0.75rem;color:var(--text-subtle);">${o.deliveryType === 'pickup' ? "Do'kondan olish" : 'Yetkazib berish'}</div>
                      </td>
                      <td class="tabular"><strong>${esc(formatSum(o.total))}</strong></td>
                      <td>
                        <select class="select" style="min-width:140px;" data-order-status="${esc(o.id)}">
                          <option value="yangi" ${o.status === 'yangi' ? 'selected' : ''}>Yangi</option>
                          <option value="tasdiqlandi" ${o.status === 'tasdiqlandi' ? 'selected' : ''}>Tasdiqlandi</option>
                          <option value="yetkazilmoqda" ${o.status === 'yetkazilmoqda' ? 'selected' : ''}>Yetkazilmoqda</option>
                          <option value="yetkazildi" ${o.status === 'yetkazildi' ? 'selected' : ''}>Yetkazildi</option>
                          <option value="bekor" ${o.status === 'bekor' ? 'selected' : ''}>Bekor qilindi</option>
                        </select>
                      </td>
                    </tr>
                  `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (ui.adminTab === 'products') {
      const list = db.products.filter((p) => {
        if (ui.adminProductFilter === 'all') return true;
        return getExpiryInfo(p).status === ui.adminProductFilter;
      });
      bodyHtml = `
        <div class="section-head">
          <div>
            <h1 class="section-title">Barcha mahsulotlar nazorati</h1>
            <p class="section-sub">Muddati o'tgan mahsulotlarni tezda toping, tahrirlang yoki katalogdan o'chiring.</p>
          </div>
          <button class="btn btn-primary" data-action="open-product-form">${I.plus} Mahsulot qo'shish</button>
        </div>

        <div class="chip-group" style="margin-bottom:16px;">
          <button class="chip ${ui.adminProductFilter === 'all' ? 'active' : ''}" data-action="admin-prod-filter" data-val="all">Barchasi (${db.products.length})</button>
          <button class="chip ${ui.adminProductFilter === 'fresh' ? 'active' : ''}" data-action="admin-prod-filter" data-val="fresh">Muddati o'tmagan</button>
          <button class="chip warn ${ui.adminProductFilter === 'soon' ? 'active' : ''}" data-action="admin-prod-filter" data-val="soon">Muddati yaqin</button>
          <button class="chip danger ${ui.adminProductFilter === 'expired' ? 'active' : ''}" data-action="admin-prod-filter" data-val="expired">Muddati o'tgan (${expiredProducts.length})</button>
        </div>

        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr><th>Mahsulot</th><th>Sotuvchi</th><th>Narx</th><th>Muddat</th><th>Holat</th><th>Amal</th></tr>
            </thead>
            <tbody>
              ${list
                .map((p) => {
                  const exp = getExpiryInfo(p);
                  const seller = getUser(p.sellerId);
                  return `
                    <tr>
                      <td>
                        <div class="row-media">
                          <img ${prodImgAttrs(p)} class="row-thumb" alt="${esc(p.name)}" />
                          <div><strong>${esc(p.name)}</strong><div style="font-size:0.75rem;color:var(--text-subtle);">${esc(catLabel(p.category))}</div></div>
                        </div>
                      </td>
                      <td>${esc(seller ? seller.shopName || seller.name : '—')}</td>
                      <td class="tabular"><strong>${esc(formatSum(p.price))}</strong></td>
                      <td>${esc(formatDate(p.expiresAt))}</td>
                      <td><span class="badge ${exp.badgeClass}">${esc(exp.shortLabel)}</span></td>
                      <td>
                        <div style="display:flex;gap:6px;">
                          <button class="btn btn-sm btn-secondary" data-action="open-product-form" data-id="${esc(p.id)}">${I.edit}</button>
                          <button class="btn btn-sm btn-danger" data-action="delete-product" data-id="${esc(p.id)}">${I.trash}</button>
                        </div>
                      </td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (ui.adminTab === 'store') {
      const s = db.store;
      bodyHtml = `
        <div class="section-head">
          <div>
            <h1 class="section-title">Do'kon manzili va sozlamalari</h1>
            <p class="section-sub">Manzil o'zgartirilsa, asosiy saytdagi xarita va aloqa bo'limi ham darhol yangilanadi.</p>
          </div>
        </div>
        <div class="card" style="max-width:720px;">
          <form id="store-settings-form">
            <div class="field-row">
              <div class="field">
                <label class="label">Do'kon nomi</label>
                <input class="input" name="name" required value="${esc(s.name)}" />
              </div>
              <div class="field">
                <label class="label">Qisqa shior</label>
                <input class="input" name="tagline" value="${esc(s.tagline)}" />
              </div>
            </div>
            <div class="field">
              <label class="label">To'liq manzil</label>
              <input class="input" name="address" required value="${esc(s.address)}" />
            </div>
            <div class="field">
              <label class="label">Mo'ljal</label>
              <input class="input" name="landmark" value="${esc(s.landmark)}" />
            </div>
            <div class="field-row">
              <div class="field">
                <label class="label">Telefon</label>
                <input class="input" name="phone" required value="${esc(s.phone)}" />
              </div>
              <div class="field">
                <label class="label">Ish vaqti</label>
                <input class="input" name="hours" required value="${esc(s.hours)}" />
              </div>
            </div>
            <div class="field-row">
              <div class="field">
                <label class="label">Yetkazib berish narxi (so'm)</label>
                <input class="input" name="deliveryFee" type="number" min="0" value="${s.deliveryFee}" />
              </div>
              <div class="field">
                <label class="label">Bepul yetkazish chegarasi (so'm)</label>
                <input class="input" name="freeDeliveryFrom" type="number" min="0" value="${s.freeDeliveryFrom}" />
              </div>
            </div>
            <button type="submit" class="btn btn-primary btn-lg">${I.check} Sozlamalarni saqlash</button>
          </form>
        </div>
        <div class="card" style="max-width:720px;margin-top:18px;">
          <h3 style="margin:0 0 6px;font-size:1.05rem;">${I.lock} Admin parolini o'zgartirish</h3>
          <p style="margin:0 0 14px;font-size:0.84rem;color:var(--text-muted);">Email: <strong>${esc(cu.email)}</strong>. Xavfsizlik uchun kuchli parol tanlang.</p>
          <form id="change-password-form">
            <div class="field-row">
              <div class="field">
                <label class="label">Joriy parol</label>
                <input class="input" name="currentPassword" type="password" required placeholder="Hozirgi parol" />
              </div>
              <div class="field">
                <label class="label">Yangi parol</label>
                <input class="input" name="newPassword" type="password" required minlength="4" placeholder="Yangi parol" />
              </div>
            </div>
            <div class="field">
              <label class="label">Yangi parolni takrorlang</label>
              <input class="input" name="confirmPassword" type="password" required minlength="4" placeholder="Yangi parolni qayta kiriting" />
            </div>
            <button type="submit" class="btn btn-primary">${I.lock} Admin parolini yangilash</button>
          </form>
        </div>
      `;
    }

    return `
      <div class="dash-shell">
        <aside class="dash-sidebar">
          <div class="dash-role-box" style="background:linear-gradient(135deg,#0f2417 0%,#14532d 100%);">
            <span class="dash-role-tag">Administrator</span>
            <div class="dash-role-name">${esc(cu.name)}</div>
            <div class="dash-role-sub">${esc(db.store.name)}</div>
          </div>
          <button class="dash-nav-btn ${ui.adminTab === 'overview' ? 'active' : ''}" data-action="admin-tab" data-tab="overview">
            <span class="dash-nav-btn-left">${I.grid} Umumiy ko'rinish</span>
          </button>
          <button class="dash-nav-btn ${ui.adminTab === 'buyers' ? 'active' : ''}" data-action="admin-tab" data-tab="buyers">
            <span class="dash-nav-btn-left">${I.users} Xaridorlar (Bloklash)</span>
            ${blockedCount ? `<span class="badge badge-expired">${blockedCount}</span>` : ''}
          </button>
          <button class="dash-nav-btn ${ui.adminTab === 'messages' ? 'active' : ''}" data-action="admin-tab" data-tab="messages">
            <span class="dash-nav-btn-left">${I.mail} Xabarlar</span>
            ${unreadMsgs ? `<span class="dash-nav-badge">${unreadMsgs}</span>` : ''}
          </button>
          <button class="dash-nav-btn ${ui.adminTab === 'orders' ? 'active' : ''}" data-action="admin-tab" data-tab="orders">
            <span class="dash-nav-btn-left">${I.bag} Buyurtmalar</span>
            ${newOrders ? `<span class="dash-nav-badge">${newOrders}</span>` : ''}
          </button>
          <button class="dash-nav-btn ${ui.adminTab === 'products' ? 'active' : ''}" data-action="admin-tab" data-tab="products">
            <span class="dash-nav-btn-left">${I.box} Mahsulotlar</span>
            ${expiredProducts.length ? `<span class="badge badge-expired">${expiredProducts.length}</span>` : ''}
          </button>
          <button class="dash-nav-btn ${ui.adminTab === 'store' ? 'active' : ''}" data-action="admin-tab" data-tab="store">
            <span class="dash-nav-btn-left">${I.pin} Do'kon manzili</span>
          </button>
          <button class="dash-nav-btn" style="margin-top:auto;" data-action="go-store">
            <span class="dash-nav-btn-left">← Do'konga qaytish</span>
          </button>
        </aside>
        <main class="dash-main fade-up">${bodyHtml}</main>
      </div>
    `;
  }

  // ---------------- Cart Drawer ----------------
  function renderCartDrawer() {
    if (!ui.cartOpen) return '';
    const sub = cartSubtotal();
    const isDelivery = ui.deliveryType === 'delivery';
    const fee = isDelivery && sub > 0 && sub < db.store.freeDeliveryFrom ? db.store.deliveryFee : 0;
    const total = sub + fee;
    const needFree = Math.max(0, db.store.freeDeliveryFrom - sub);
    const cu = currentUser();

    return `
      <div class="drawer-overlay" data-action="close-cart-bg">
        <div class="drawer" role="dialog" aria-label="Xarid savati">
          <div class="drawer-head">
            <h2 class="modal-title">${I.cart} Savat (${cartCount()})</h2>
            <button class="close-btn" data-action="close-cart" aria-label="Yopish">${I.x}</button>
          </div>
          <div class="drawer-body">
            ${
              ui.cart.length
                ? `
                  ${
                    isDelivery
                      ? `
                        <div style="background:var(--brand-soft);border:1px solid var(--brand-border);padding:10px 12px;border-radius:12px;font-size:0.8rem;margin-bottom:14px;">
                          ${
                            needFree > 0
                              ? `Bepul yetkazish uchun yana <strong class="tabular">${esc(formatSum(needFree))}</strong> qo'shing.`
                              : `<strong>Tabriklaymiz!</strong> Buyurtmangiz bepul yetkazib beriladi.`
                          }
                          <div class="progress-track">
                            <div class="progress-fill" style="width:${Math.min(100, Math.round((sub / Math.max(1, db.store.freeDeliveryFrom)) * 100))}%;background:#16a34a;"></div>
                          </div>
                        </div>
                      `
                      : ''
                  }

                  ${ui.cart
                    .map((item) => {
                      const p = db.products.find((x) => x.id === item.productId);
                      if (!p) return '';
                      return `
                        <div class="cart-item">
                          <img ${prodImgAttrs(p)} class="cart-img" alt="${esc(p.name)}" />
                          <div style="flex:1;min-width:0;">
                            <div style="font-weight:800;font-size:0.9rem;">${esc(p.name)}</div>
                            <div style="font-size:0.8rem;color:var(--brand);font-weight:700;margin:2px 0 8px;">${esc(formatSum(p.price))} / ${esc(p.unit)}</div>
                            <div style="display:flex;align-items:center;justify-content:space-between;">
                              <div class="qty-ctrl">
                                <button data-action="cart-dec" data-id="${esc(p.id)}">−</button>
                                <span class="tabular" style="font-weight:800;min-width:20px;text-align:center;">${item.qty}</span>
                                <button data-action="cart-inc" data-id="${esc(p.id)}">+</button>
                              </div>
                              <button class="btn btn-sm btn-danger" style="padding:5px 8px;" data-action="cart-remove" data-id="${esc(p.id)}">${I.trash}</button>
                            </div>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}

                  <form id="checkout-form" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--line);">
                    <h4 style="margin:0 0 10px;font-size:0.95rem;">Buyurtma ma'lumotlari</h4>
                    <div class="chip-group" style="margin-bottom:12px;">
                      <button type="button" class="chip ${ui.deliveryType === 'delivery' ? 'active' : ''}" data-action="set-delivery" data-val="delivery">Yetkazib berish</button>
                      <button type="button" class="chip ${ui.deliveryType === 'pickup' ? 'active' : ''}" data-action="set-delivery" data-val="pickup">Do'kondan olish</button>
                    </div>
                    <div class="field">
                      <label class="label">Ism-familiyangiz</label>
                      <input class="input" name="name" required value="${esc(cu ? cu.name : '')}" placeholder="Ali Valiyev" />
                    </div>
                    <div class="field">
                      <label class="label">Telefon raqam</label>
                      <input class="input" name="phone" required value="${esc(cu ? cu.phone : '')}" placeholder="+998 90 123 45 67" />
                    </div>
                    ${
                      isDelivery
                        ? `
                          <div class="field">
                            <label class="label">Yetkazish manzili</label>
                            <input class="input" name="address" required value="${esc(cu ? cu.address || '' : '')}" placeholder="Tuman, ko'cha, uy raqami" />
                          </div>
                        `
                        : `<div class="helper" style="margin-bottom:12px;">Manzil: <strong>${esc(db.store.address)}</strong></div>`
                    }
                    <div class="field">
                      <label class="label">To'lov turi</label>
                      <select class="select" name="paymentMethod">
                        <option value="Naqd pul">Naqd pul</option>
                        <option value="Payme / Click">Payme / Click</option>
                        <option value="Bank kartasi">Bank kartasi (Uzcard / Humo)</option>
                      </select>
                    </div>
                    <div class="field">
                      <label class="label">Izoh (ixtiyoriy)</label>
                      <input class="input" name="note" placeholder="Kuryer uchun eslatma..." />
                    </div>
                  </form>
                `
                : `
                  <div class="empty-state" style="border:none;">
                    <div style="font-size:2.6rem;">🛒</div>
                    <h3>Savatingiz bo'sh</h3>
                    <p>Yoqtirgan yangi mahsulotlaringizni savatga qo'shing.</p>
                    <button class="btn btn-primary btn-sm" data-action="close-cart">Katalogga qaytish</button>
                  </div>
                `
            }
          </div>
          ${
            ui.cart.length
              ? `
                <div class="drawer-foot">
                  <div style="display:flex;justify-content:space-between;font-size:0.86rem;color:var(--text-muted);margin-bottom:4px;">
                    <span>Mahsulotlar</span><span class="tabular">${esc(formatSum(sub))}</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;font-size:0.86rem;color:var(--text-muted);margin-bottom:8px;">
                    <span>Yetkazib berish</span><span class="tabular">${fee === 0 ? 'Bepul' : esc(formatSum(fee))}</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:1.08rem;margin-bottom:12px;">
                    <span>Jami to'lov</span><span class="tabular" style="color:var(--brand);">${esc(formatSum(total))}</span>
                  </div>
                  <button type="submit" form="checkout-form" class="btn btn-primary btn-lg btn-block">${I.check} Buyurtma berish</button>
                </div>
              `
              : ''
          }
        </div>
      </div>
    `;
  }

  // ---------------- Modals ----------------
  function renderModal() {
    if (!ui.modal) return '';
    const { type, data } = ui.modal;

    // Product Detail & Yo'riqnoma
    if (type === 'product') {
      const p = db.products.find((x) => x.id === data.id);
      if (!p) return '';
      const exp = getExpiryInfo(p);
      const seller = getUser(p.sellerId);
      const isExp = exp.status === 'expired';

      return `
        <div class="overlay" data-action="close-modal-bg">
          <div class="modal wide" role="dialog" aria-label="${esc(p.name)}">
            <div class="modal-head">
              <h2 class="modal-title">${esc(catLabel(p.category))} • Batafsil yo'riqnoma</h2>
              <button class="close-btn" data-action="close-modal">${I.x}</button>
            </div>
            <div class="modal-body">
              <div class="detail-grid">
                <div>
                  <img ${prodImgAttrs(p)} class="detail-img" alt="${esc(p.name)}" />
                  <div class="guide-panel" style="margin-top:12px;">
                    <h5>${I.clock} Yaroqlilik muddati holati</h5>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                      <span class="badge ${exp.badgeClass}">${esc(exp.label)}</span>
                      <span style="font-size:0.78rem;color:var(--text-muted);">${exp.pct}% qolgan</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${exp.pct}%;background:${exp.color};"></div>
                    </div>
                    <dl class="guide-kv" style="margin-top:10px;">
                      <dt>Ishlab chiqarilgan:</dt><dd>${esc(formatDate(p.producedAt))}</dd>
                      <dt>Amal qilish muddati:</dt><dd><strong>${esc(formatDate(p.expiresAt))}</strong></dd>
                      <dt>Kelib chiqishi:</dt><dd>${esc(p.origin || '—')}</dd>
                    </dl>
                  </div>
                </div>
                <div>
                  <h3 style="margin:0 0 8px;font-size:1.35rem;font-weight:800;">${esc(p.name)}</h3>
                  <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:10px;">
                    <span class="price-now tabular" style="font-size:1.5rem;">${esc(formatSum(p.price))}</span>
                    <span class="price-unit">/ ${esc(p.unit)}</span>
                    ${p.oldPrice > p.price ? `<span class="price-old tabular" style="font-size:0.95rem;">${esc(formatSum(p.oldPrice))}</span>` : ''}
                  </div>
                  <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.92rem;">${esc(p.description)}</p>

                  <div class="guide-panel">
                    <h5>${I.info} Mahsulot yo'riqnomasi</h5>
                    <dl class="guide-kv">
                      <dt>Saqlash:</dt><dd>${esc(p.guide?.storage || '—')}</dd>
                      <dt>Foydalanish:</dt><dd>${esc(p.guide?.usage || '—')}</dd>
                      <dt>Tarkibi:</dt><dd>${esc(p.guide?.composition || '—')}</dd>
                      <dt>Ogohlantirish:</dt><dd style="${isExp ? 'color:var(--danger);font-weight:800;' : ''}">${esc(p.guide?.safety || '—')}</dd>
                    </dl>
                  </div>

                  ${
                    seller
                      ? `
                        <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;margin-bottom:14px;">
                          ${renderAvatar(seller, 'md')}
                          <div>
                            <div style="font-size:0.74rem;color:var(--text-subtle);font-weight:700;">SOTUVCHI</div>
                            <div style="font-weight:800;font-size:0.9rem;">${esc(seller.name)} — ${esc(seller.shopName || '')}</div>
                            <div style="font-size:0.76rem;color:var(--text-muted);">${esc(seller.phone || '')}</div>
                          </div>
                        </div>
                      `
                      : ''
                  }

                  ${
                    isExp
                      ? `<div class="status-banner danger" style="margin-top:0;">${I.alert} Ushbu mahsulotning muddati o'tgan. Xavfsizlik uchun savatga qo'shish bloklangan.</div>`
                      : `
                        <div style="display:flex;gap:10px;align-items:center;">
                          <div class="qty-ctrl" style="padding:5px 8px;">
                            <button data-action="detail-dec">−</button>
                            <span class="tabular" style="font-weight:800;min-width:26px;text-align:center;">${ui.detailQty}</span>
                            <button data-action="detail-inc">+</button>
                          </div>
                          <button class="btn btn-primary btn-lg" style="flex:1;" data-action="add-cart-detail" data-id="${esc(p.id)}">${I.cart} Savatga qo'shish</button>
                        </div>
                      `
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Auth / Role Switcher Modal
    if (type === 'auth') {
      return `
        <div class="overlay" data-action="close-modal-bg">
          <div class="modal narrow" role="dialog" aria-label="Kirish yoki ro'yxatdan o'tish">
            <div class="modal-head">
              <h2 class="modal-title">${ui.authTab === 'login' ? 'Hisobga kirish' : "Yangi xaridor ro'yxati"}</h2>
              <button class="close-btn" data-action="close-modal">${I.x}</button>
            </div>
            <div class="modal-body">
              <div class="chip-group" style="margin-bottom:14px;">
                <button class="chip ${ui.authTab === 'login' ? 'active' : ''}" data-action="auth-tab" data-val="login">Kirish</button>
                <button class="chip ${ui.authTab === 'register' ? 'active' : ''}" data-action="auth-tab" data-val="register">Ro'yxatdan o'tish</button>
              </div>

              ${
                ui.authTab === 'login'
                  ? `
                    <form id="login-form">
                      <div class="field">
                        <label class="label">Email</label>
                        <input class="input" name="email" type="email" required placeholder="ali@mail.uz" />
                      </div>
                      <div class="field">
                        <label class="label">Parol</label>
                        <input class="input" name="password" type="password" required placeholder="123" />
                      </div>
                      <button type="submit" class="btn btn-primary btn-block">Kirish</button>
                    </form>
                    <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--line);">
                      <div style="font-size:0.78rem;font-weight:700;color:var(--text-subtle);">YOKI 1 BOSISHDA DEMO KIRISH (parol: 123)</div>
                      <div class="demo-cards">
                        <button class="demo-card" data-action="quick-role" data-role="buyer">
                          <div style="font-weight:800;">Xaridor</div>
                          <div style="font-size:0.72rem;color:var(--text-muted);">ali@mail.uz</div>
                        </button>
                        <button class="demo-card" data-action="quick-role" data-role="seller">
                          <div style="font-weight:800;">Sotuvchi</div>
                          <div style="font-size:0.72rem;color:var(--text-muted);">sotuvchi@baraka.uz</div>
                        </button>
                        <button class="demo-card" data-action="quick-role" data-role="admin">
                          <div style="font-weight:800;">Admin</div>
                          <div style="font-size:0.72rem;color:var(--text-muted);">admin@baraka.uz</div>
                        </button>
                      </div>
                    </div>
                  `
                  : `
                    <form id="register-form">
                      <div class="field">
                        <label class="label">Ism-familiya</label>
                        <input class="input" name="name" required placeholder="Aziza Karimova" />
                      </div>
                      <div class="field">
                        <label class="label">Telefon raqam</label>
                        <input class="input" name="phone" required placeholder="+998 90 123 45 67" />
                      </div>
                      <div class="field">
                        <label class="label">Email</label>
                        <input class="input" name="email" type="email" required placeholder="aziza@mail.uz" />
                      </div>
                      <div class="field">
                        <label class="label">Parol</label>
                        <input class="input" name="password" type="password" required minlength="3" placeholder="Kamida 3 belgi" />
                      </div>
                      <button type="submit" class="btn btn-primary btn-block">Ro'yxatdan o'tish</button>
                    </form>
                  `
              }
            </div>
          </div>
        </div>
      `;
    }

    // Account Quick Menu
    if (type === 'account') {
      const cu = currentUser();
      if (!cu) return '';
      return `
        <div class="overlay" data-action="close-modal-bg">
          <div class="modal narrow">
            <div class="modal-head">
              <h2 class="modal-title">Mening hisobim</h2>
              <button class="close-btn" data-action="close-modal">${I.x}</button>
            </div>
            <div class="modal-body">
              <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
                ${renderAvatar(cu, 'lg')}
                <div>
                  <div style="font-weight:800;font-size:1.1rem;">${esc(cu.name)}</div>
                  <div style="font-size:0.84rem;color:var(--text-muted);">${esc(cu.email)}</div>
                  <span class="badge ${cu.role === 'admin' ? 'badge-info' : cu.role === 'seller' ? 'badge-soon' : 'badge-fresh'}" style="margin-top:5px;">
                    ${cu.role === 'admin' ? 'Administrator' : cu.role === 'seller' ? 'Sotuvchi' : 'Xaridor'}
                  </span>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${
                  cu.role === 'seller'
                    ? `<button class="btn btn-primary btn-block" data-action="switch-view" data-view="seller">${I.grid} Sotuvchi panelini ochish</button>
                       <button class="btn btn-soft btn-block" data-action="seller-tab-goto" data-tab="profile">${I.user} Profil va rasmni o'zgartirish</button>`
                    : ''
                }
                ${
                  cu.role === 'admin'
                    ? `<button class="btn btn-primary btn-block" data-action="switch-view" data-view="admin">${I.grid} Admin panelini ochish</button>`
                    : ''
                }
                ${
                  cu.role === 'buyer'
                    ? `<button class="btn btn-primary btn-block" data-action="open-buyer-hub">${I.bag} Buyurtmalarim va xabarlarim</button>`
                    : ''
                }
                <button class="btn btn-danger btn-block" data-action="logout">${I.logout} Chiqish (Mehmon rejimi)</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Buyer Hub (Orders & Messages with Admin Replies)
    if (type === 'buyer-hub') {
      const cu = currentUser();
      const myOrders = cu ? db.orders.filter((o) => o.buyerId === cu.id || o.buyerPhone === cu.phone) : [];
      const myMsgs = cu ? db.messages.filter((m) => m.senderId === cu.id || m.senderEmail === cu.email) : [];

      return `
        <div class="overlay" data-action="close-modal-bg">
          <div class="modal wide">
            <div class="modal-head">
              <h2 class="modal-title">${I.bag} Buyurtmalarim va xabarlarim</h2>
              <button class="close-btn" data-action="close-modal">${I.x}</button>
            </div>
            <div class="modal-body">
              <h4 style="margin:0 0 10px;">Buyurtmalarim (${myOrders.length})</h4>
              ${
                myOrders.length
                  ? myOrders
                      .map((o) => {
                        const st = orderStatusMeta(o.status);
                        return `
                          <div style="border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:10px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                            <div>
                              <strong>#${esc(o.id)}</strong> <span style="font-size:0.78rem;color:var(--text-subtle);">• ${esc(formatDateTime(o.createdAt))}</span>
                              <div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">${o.items.map((it) => `${esc(it.name)} × ${it.qty}`).join(', ')}</div>
                            </div>
                            <div style="text-align:right;">
                              <div class="tabular" style="font-weight:800;color:var(--brand);">${esc(formatSum(o.total))}</div>
                              <span class="badge ${st.cls}" style="margin-top:4px;">${esc(st.label)}</span>
                            </div>
                          </div>
                        `;
                      })
                      .join('')
                  : `<p style="color:var(--text-muted);">Hozircha buyurtmalaringiz yo'q.</p>`
              }

              <h4 style="margin:20px 0 10px;">Adminga yuborilgan xabarlar (${myMsgs.length})</h4>
              ${
                myMsgs.length
                  ? myMsgs
                      .map(
                        (m) => `
                          <div style="border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:10px;">
                            <div style="display:flex;justify-content:space-between;">
                              <strong>${esc(m.subject)}</strong>
                              <span style="font-size:0.75rem;color:var(--text-subtle);">${esc(formatDateTime(m.createdAt))}</span>
                            </div>
                            <div style="font-size:0.86rem;color:var(--text-muted);margin:6px 0;">${esc(m.body)}</div>
                            ${
                              m.reply
                                ? `<div style="background:var(--brand-soft);border:1px solid var(--brand-border);padding:10px;border-radius:10px;font-size:0.84rem;"><strong>Admin javobi:</strong> ${esc(m.reply)}</div>`
                                : `<span class="badge badge-neutral">Javob kutilmoqda</span>`
                            }
                          </div>
                        `
                      )
                      .join('')
                  : `<p style="color:var(--text-muted);">Hozircha xabar yubormagansiz.</p>`
              }
            </div>
          </div>
        </div>
      `;
    }

    // Order Receipt
    if (type === 'receipt') {
      const o = db.orders.find((x) => x.id === data.orderId);
      if (!o) return '';
      return `
        <div class="overlay" data-action="close-modal-bg">
          <div class="modal narrow">
            <div class="modal-head">
              <h2 class="modal-title">Buyurtma qabul qilindi!</h2>
              <button class="close-btn" data-action="close-modal">${I.x}</button>
            </div>
            <div class="modal-body" style="text-align:center;">
              <div style="width:62px;height:62px;border-radius:999px;background:var(--brand-soft);color:var(--brand);display:grid;place-items:center;margin:0 auto 12px;font-size:1.8rem;">✓</div>
              <h3 style="margin:0 0 4px;">Raqam: #${esc(o.id)}</h3>
              <p style="margin:0 0 16px;color:var(--text-muted);font-size:0.9rem;">Rahmat, <strong>${esc(o.buyerName)}</strong>! Tez orada siz bilan bog'lanamiz.</p>
              <div style="text-align:left;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:14px;margin-bottom:16px;font-size:0.86rem;">
                ${o.items.map((it) => `<div style="display:flex;justify-content:space-between;margin-bottom:5px;"><span>${esc(it.name)} × ${it.qty}</span><strong class="tabular">${esc(formatSum(it.price * it.qty))}</strong></div>`).join('')}
                <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--line);font-weight:800;font-size:1rem;">
                  <span>Jami</span><span class="tabular" style="color:var(--brand);">${esc(formatSum(o.total))}</span>
                </div>
              </div>
              <button class="btn btn-primary btn-block" data-action="close-modal">Tushunarli</button>
            </div>
          </div>
        </div>
      `;
    }

    // Add / Edit Product Modal (Seller & Admin)
    if (type === 'product-form') {
      const p = data && data.id ? db.products.find((x) => x.id === data.id) : null;
      const cu = currentUser();
      const previewImg = ui.draftProductImg || (p ? p.image || p.fallback : window.BARAKA_PRESET_IMAGES[0].fallback);
      const todayIso = new Date().toISOString().slice(0, 10);
      const defaultExp = offsetDate(14);

      return `
        <div class="overlay" data-action="close-modal-bg">
          <div class="modal wide">
            <div class="modal-head">
              <h2 class="modal-title">${p ? 'Mahsulotni tahrirlash' : "Yangi mahsulot qo'shish"}</h2>
              <button class="close-btn" data-action="close-modal">${I.x}</button>
            </div>
            <div class="modal-body">
              <form id="product-form" data-id="${p ? esc(p.id) : ''}">
                <div class="field">
                  <label class="label">Mahsulot rasmi (fayldan joylang yoki namunani tanlang)</label>
                  <div class="upload-box">
                    <img src="${esc(previewImg)}" class="upload-preview" alt="Rasm" />
                    <div style="flex:1;min-width:200px;">
                      <label class="btn btn-sm btn-primary" style="cursor:pointer;">
                        ${I.upload} Kompyuterdan rasm joylash
                        <input type="file" accept="image/*" id="product-img-input" hidden />
                      </label>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
                        ${window.BARAKA_PRESET_IMAGES.map(
                          (img, idx) => `<button type="button" class="chip" data-action="pick-preset-img" data-idx="${idx}">${esc(img.label)}</button>`
                        ).join('')}
                      </div>
                    </div>
                  </div>
                </div>

                <div class="field-row">
                  <div class="field">
                    <label class="label">Mahsulot nomi</label>
                    <input class="input" name="name" required value="${p ? esc(p.name) : ''}" placeholder="Masalan: Shirin uzum" />
                  </div>
                  <div class="field">
                    <label class="label">Kategoriya</label>
                    <select class="select" name="category">
                      <option value="sabzavot" ${p && p.category === 'sabzavot' ? 'selected' : ''}>Sabzavotlar</option>
                      <option value="meva" ${p && p.category === 'meva' ? 'selected' : ''}>Mevalar</option>
                      <option value="ichimlik" ${p && p.category === 'ichimlik' ? 'selected' : ''}>Ichimliklar</option>
                      <option value="kiyim" ${p && p.category === 'kiyim' ? 'selected' : ''}>Kiyim-kechaklar</option>
                    </select>
                  </div>
                </div>

                <div class="field-row">
                  <div class="field">
                    <label class="label">Narxi (so'm)</label>
                    <input class="input" name="price" type="number" min="500" required value="${p ? p.price : ''}" placeholder="15000" />
                  </div>
                  <div class="field">
                    <label class="label">Eski narx (chegirma bo'lsa)</label>
                    <input class="input" name="oldPrice" type="number" min="0" value="${p && p.oldPrice ? p.oldPrice : 0}" />
                  </div>
                </div>

                <div class="field-row">
                  <div class="field">
                    <label class="label">O'lchov birligi</label>
                    <select class="select" name="unit">
                      <option value="kg" ${p && p.unit === 'kg' ? 'selected' : ''}>kg</option>
                      <option value="dona" ${p && p.unit === 'dona' ? 'selected' : ''}>dona</option>
                      <option value="litr" ${p && p.unit === 'litr' ? 'selected' : ''}>litr</option>
                      <option value="qadoq" ${p && p.unit === 'qadoq' ? 'selected' : ''}>qadoq</option>
                      <option value="bog'lam" ${p && p.unit === "bog'lam" ? 'selected' : ''}>bog'lam</option>
                    </select>
                  </div>
                  <div class="field">
                    <label class="label">Zaxira miqdori</label>
                    <input class="input" name="stock" type="number" min="0" required value="${p ? p.stock : 20}" />
                  </div>
                </div>

                <div class="field-row">
                  <div class="field">
                    <label class="label">Ishlab chiqarilgan sana</label>
                    <input class="input" name="producedAt" type="date" required value="${p ? esc(p.producedAt) : todayIso}" />
                  </div>
                  <div class="field">
                    <label class="label">Yaroqlilik muddati (gacha)</label>
                    <input class="input" name="expiresAt" type="date" required value="${p ? esc(p.expiresAt) : defaultExp}" />
                  </div>
                </div>

                <div class="field">
                  <label class="label">Kelib chiqishi</label>
                  <input class="input" name="origin" value="${p ? esc(p.origin) : "O'zbekiston"}" />
                </div>

                <div class="field">
                  <label class="label">Qisqa tavsif</label>
                  <textarea class="textarea" style="min-height:68px;" name="description" required placeholder="Mahsulot haqida qisqa ma'lumot...">${p ? esc(p.description) : ''}</textarea>
                </div>

                <div class="field-row">
                  <div class="field">
                    <label class="label">Yo'riqnoma: Saqlash sharoiti</label>
                    <input class="input" name="storage" required value="${p ? esc(p.guide?.storage || '') : ''}" placeholder="+2…+6°C muzlatkichda saqlang" />
                  </div>
                  <div class="field">
                    <label class="label">Yo'riqnoma: Foydalanish</label>
                    <input class="input" name="usage" value="${p ? esc(p.guide?.usage || '') : ''}" placeholder="Iste'moldan oldin yuving" />
                  </div>
                </div>
                <div class="field-row">
                  <div class="field">
                    <label class="label">Tarkibi / Materiali</label>
                    <input class="input" name="composition" value="${p ? esc(p.guide?.composition || '') : ''}" placeholder="100% tabiiy" />
                  </div>
                  <div class="field">
                    <label class="label">Xavfsizlik eslatmasi</label>
                    <input class="input" name="safety" value="${p ? esc(p.guide?.safety || '') : ''}" placeholder="Muddati o'tsa iste'mol qilmang" />
                  </div>
                </div>

                ${
                  cu && cu.role === 'admin'
                    ? `
                      <div class="field">
                        <label class="label">Sotuvchini tanlang</label>
                        <select class="select" name="sellerId">
                          ${db.users
                            .filter((u) => u.role === 'seller')
                            .map((s) => `<option value="${esc(s.id)}" ${p && p.sellerId === s.id ? 'selected' : ''}>${esc(s.name)} (${esc(s.shopName || '')})</option>`)
                            .join('')}
                        </select>
                      </div>
                    `
                    : ''
                }

                <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:8px;">
                  <button type="button" class="btn btn-secondary" data-action="close-modal">Bekor qilish</button>
                  <button type="submit" class="btn btn-primary">${I.check} Saqlash</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      `;
    }

    // Block Buyer Modal (Admin)
    if (type === 'block-buyer') {
      const target = getUser(data.id);
      if (!target) return '';
      return `
        <div class="overlay" data-action="close-modal-bg">
          <div class="modal narrow">
            <div class="modal-head">
              <h2 class="modal-title">${I.ban} Xaridorni bloklash</h2>
              <button class="close-btn" data-action="close-modal">${I.x}</button>
            </div>
            <div class="modal-body">
              <p style="margin-top:0;color:var(--text-muted);font-size:0.9rem;">
                <strong>${esc(target.name)}</strong> (${esc(target.phone || target.email)}) bloklansa, saytdan buyurtma bera olmaydi va xabar yubora olmaydi.
              </p>
              <form id="block-buyer-form" data-id="${esc(target.id)}">
                <div class="field">
                  <label class="label">Bloklash sababi</label>
                  <textarea class="textarea" name="reason" required placeholder="Sababni kiriting...">Asossiz bekor qilingan buyurtmalar va qoidabuzarlik.</textarea>
                </div>
                <div style="display:flex;gap:8px;justify-content:flex-end;">
                  <button type="button" class="btn btn-secondary" data-action="close-modal">Bekor qilish</button>
                  <button type="submit" class="btn btn-danger">${I.ban} Bloklashni tasdiqlash</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      `;
    }

    // Admin Manual Create Order Modal
    if (type === 'admin-order') {
      const freshProducts = db.products.filter((p) => getExpiryInfo(p).status !== 'expired');
      const buyers = db.users.filter((u) => u.role === 'buyer' && !u.blocked);
      return `
        <div class="overlay" data-action="close-modal-bg">
          <div class="modal narrow">
            <div class="modal-head">
              <h2 class="modal-title">${I.plus} Admin nomidan buyurtma qilish</h2>
              <button class="close-btn" data-action="close-modal">${I.x}</button>
            </div>
            <div class="modal-body">
              <form id="admin-order-form">
                <div class="field">
                  <label class="label">Faol xaridor</label>
                  <select class="select" name="buyerId">
                    ${buyers.map((b) => `<option value="${esc(b.id)}">${esc(b.name)} (${esc(b.phone)})</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label class="label">Mahsulot (faqat muddati o'tmagan)</label>
                  <select class="select" name="productId">
                    ${freshProducts.map((p) => `<option value="${esc(p.id)}">${esc(p.name)} — ${esc(formatSum(p.price))}</option>`).join('')}
                  </select>
                </div>
                <div class="field-row">
                  <div class="field">
                    <label class="label">Miqdori</label>
                    <input class="input" name="qty" type="number" min="1" max="50" value="1" required />
                  </div>
                  <div class="field">
                    <label class="label">To'lov turi</label>
                    <select class="select" name="paymentMethod">
                      <option value="Naqd pul">Naqd pul</option>
                      <option value="Payme / Click">Payme / Click</option>
                      <option value="Bank kartasi">Bank kartasi</option>
                    </select>
                  </div>
                </div>
                <div class="field">
                  <label class="label">Manzil</label>
                  <input class="input" name="address" required value="${esc(db.store.address)}" />
                </div>
                <button type="submit" class="btn btn-primary btn-block">${I.check} Buyurtmani yaratish</button>
              </form>
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }

  // ---------------- Full-Screen Email & Password Login Gate ----------------
  function renderAuthGate() {
    return `
      <div class="auth-gate">
        <div class="auth-gate-visual">
          <div style="display:flex;align-items:center;gap:12px;font-weight:800;font-size:1.25rem;">
            <span class="brand-mark" style="background:rgba(255,255,255,0.16);box-shadow:none;">${I.leaf}</span>
            <span>${esc(db.store.name)}</span>
          </div>

          <div>
            <h1 class="auth-gate-hero-title">Yangi oziq-ovqat va sifatli kiyim-kechak do'koni</h1>
            <p class="auth-gate-hero-desc">
              Saytga kirish uchun email va parolingizni kiriting. Tizim sizni avtomatik ravishda
              Xaridor, Sotuvchi yoki Admin kabinetiga yo'naltiradi.
            </p>
            <div class="auth-feature-list">
              <div class="auth-feature-item">${I.shield} Mahsulot narxi, muddati va batafsil yo'riqnoma</div>
              <div class="auth-feature-item">${I.pin} Do'kon joylashgan manzil va interaktiv xarita</div>
              <div class="auth-feature-item">${I.mail} Xabarlar, buyurtmalar va profil boshqaruvi</div>
            </div>
          </div>

          <div style="font-size:0.82rem;color:rgba(255,255,255,0.7);">
            ${esc(db.store.address)} • ${esc(db.store.hours)}
          </div>
        </div>

        <div class="auth-gate-panel">
          <div class="auth-gate-card">
            <div style="margin-bottom:18px;">
              <h2 style="margin:0 0 4px;font-size:1.45rem;font-weight:800;">
                ${ui.authTab === 'login' ? 'Tizimga kirish' : "Ro'yxatdan o'tish"}
              </h2>
              <p style="margin:0;font-size:0.88rem;color:var(--text-muted);">
                ${
                  ui.authTab === 'login'
                    ? "Davom etish uchun email va parolingizni tering."
                    : "Yangi xaridor hisobini yarating."
                }
              </p>
            </div>

            <div class="chip-group" style="margin-bottom:18px;">
              <button type="button" class="chip ${ui.authTab === 'login' ? 'active' : ''}" data-action="auth-tab" data-val="login">Kirish</button>
              <button type="button" class="chip ${ui.authTab === 'register' ? 'active' : ''}" data-action="auth-tab" data-val="register">Ro'yxatdan o'tish</button>
            </div>

            ${
              ui.authTab === 'login'
                ? `
                  <form id="login-form">
                    <div class="field">
                      <label class="label">Email manzil</label>
                      <input class="input" name="email" type="email" required autocomplete="username" placeholder="email@manzil.uz" />
                    </div>
                    <div class="field">
                      <label class="label">Parol</label>
                      <div class="password-wrap">
                        <input class="input" id="login-password-input" name="password" type="${ui.showPass ? 'text' : 'password'}" required autocomplete="current-password" placeholder="Parolingizni kiriting" />
                        <button type="button" class="password-toggle" data-action="toggle-pass" title="Parolni ko'rsatish">${I.eye}</button>
                      </div>
                    </div>
                    <button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:6px;">
                      ${I.lock} Kirish
                    </button>
                  </form>
                  <div class="auth-note-box">
                    <strong>Kirish eslatmasi:</strong><br/>
                    • Yangi xaridor bo'lsangiz — yuqoridagi <strong>Ro'yxatdan o'tish</strong> bo'limidan hisob oching.<br/>
                    • Sotuvchi yoki Admin hisobiga berilgan email va parol orqali kiring.
                  </div>
                `
                : `
                  <form id="register-form">
                    <div class="field">
                      <label class="label">Ism-familiya</label>
                      <input class="input" name="name" required placeholder="Aziza Karimova" />
                    </div>
                    <div class="field">
                      <label class="label">Telefon raqam</label>
                      <input class="input" name="phone" required placeholder="+998 90 123 45 67" />
                    </div>
                    <div class="field">
                      <label class="label">Email manzil</label>
                      <input class="input" name="email" type="email" required placeholder="aziza@mail.uz" />
                    </div>
                    <div class="field">
                      <label class="label">Parol</label>
                      <div class="password-wrap">
                        <input class="input" name="password" type="${ui.showPass ? 'text' : 'password'}" required minlength="4" placeholder="Kamida 4 belgi" />
                        <button type="button" class="password-toggle" data-action="toggle-pass" title="Parolni ko'rsatish">${I.eye}</button>
                      </div>
                    </div>
                    <button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:6px;">
                      ${I.check} Ro'yxatdan o'tib kirish
                    </button>
                  </form>
                `
            }
          </div>
        </div>
      </div>
    `;
  }

  // ---------------- Master Render ----------------
  function render() {
    const app = document.getElementById('app');
    const modalRoot = document.getElementById('modal-root');
    const drawerRoot = document.getElementById('drawer-root');

    // Preserve focus if typing in search input
    const activeId = document.activeElement?.id;
    const selStart = document.activeElement?.selectionStart;

    if (!currentUser()) {
      app.innerHTML = renderAuthGate();
      modalRoot.innerHTML = '';
      drawerRoot.innerHTML = '';
      return;
    }

    let content = '';
    if (ui.view === 'store') content = renderStorefront();
    else if (ui.view === 'seller') content = renderSellerDashboard();
    else if (ui.view === 'admin') content = renderAdminDashboard();

    app.innerHTML = renderTopbar() + content;
    modalRoot.innerHTML = renderModal();
    drawerRoot.innerHTML = renderCartDrawer();

    if (activeId) {
      const next = document.getElementById(activeId);
      if (next && typeof next.focus === 'function') {
        next.focus();
        if (typeof selStart === 'number' && next.setSelectionRange) {
          try {
            next.setSelectionRange(selStart, selStart);
          } catch {}
        }
      }
    }
  }

  // ---------------- Role Helper ----------------
  function switchRoleQuick(role) {
    if (role === 'buyer') {
      ui.currentUserId = 'u-buyer-1';
      ui.view = 'store';
      ui.modal = null;
      showToast('Xaridor rejimidasiz (Ali Valiyev)');
    } else if (role === 'seller') {
      ui.currentUserId = 'u-seller-1';
      ui.view = 'seller';
      ui.draftAvatarImg = '';
      ui.modal = null;
      showToast('Sotuvchi paneli ochildi (Dilshod Rahimov)');
    } else if (role === 'admin') {
      ui.currentUserId = 'u-admin';
      ui.view = 'admin';
      ui.modal = null;
      showToast('Admin paneli ochildi (Sherzod Karimov)');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
  }

  // ---------------- Global Event Delegation ----------------
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'close-modal-bg' && e.target !== el) return;
    if (action === 'close-cart-bg' && e.target !== el) return;

    switch (action) {
      case 'go-store':
        ui.view = 'store';
        ui.modal = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
        break;
      case 'scroll-to': {
        ui.view = 'store';
        render();
        setTimeout(() => {
          document.getElementById(el.dataset.target)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
        break;
      }
      case 'switch-view':
        ui.view = el.dataset.view;
        ui.modal = null;
        render();
        break;
      case 'quick-role':
        ui.currentUserId = null;
        ui.authTab = 'login';
        ui.modal = null;
        showToast("Kirish uchun email va parolingizni kiriting.");
        render();
        break;
      case 'set-category':
        ui.category = el.dataset.cat;
        ui.view = 'store';
        render();
        setTimeout(() => {
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        }, 20);
        break;
      case 'set-expiry':
        ui.expiryFilter = el.dataset.exp;
        render();
        break;
      case 'reset-filters':
        ui.search = '';
        ui.category = 'all';
        ui.expiryFilter = 'all';
        ui.sort = 'featured';
        render();
        break;
      case 'open-product':
        ui.detailQty = 1;
        ui.modal = { type: 'product', data: { id: el.dataset.id } };
        render();
        break;
      case 'detail-inc':
        ui.detailQty = Math.min(50, ui.detailQty + 1);
        render();
        break;
      case 'detail-dec':
        ui.detailQty = Math.max(1, ui.detailQty - 1);
        render();
        break;
      case 'add-cart':
        addToCart(el.dataset.id, 1);
        break;
      case 'add-cart-detail':
        addToCart(el.dataset.id, ui.detailQty);
        ui.modal = null;
        render();
        break;
      case 'open-cart':
        ui.cartOpen = true;
        render();
        break;
      case 'close-cart':
      case 'close-cart-bg':
        ui.cartOpen = false;
        render();
        break;
      case 'cart-inc': {
        const it = ui.cart.find((c) => c.productId === el.dataset.id);
        const p = db.products.find((x) => x.id === el.dataset.id);
        if (it && p) it.qty = Math.min(p.stock || 99, it.qty + 1);
        render();
        break;
      }
      case 'cart-dec': {
        const it = ui.cart.find((c) => c.productId === el.dataset.id);
        if (it) {
          it.qty -= 1;
          if (it.qty <= 0) ui.cart = ui.cart.filter((c) => c.productId !== el.dataset.id);
        }
        render();
        break;
      }
      case 'cart-remove':
        ui.cart = ui.cart.filter((c) => c.productId !== el.dataset.id);
        render();
        break;
      case 'set-delivery':
        ui.deliveryType = el.dataset.val;
        render();
        break;
      case 'open-auth':
        ui.authTab = 'login';
        ui.modal = { type: 'auth' };
        render();
        break;
      case 'auth-tab':
        ui.authTab = el.dataset.val;
        render();
        break;
      case 'open-account':
        ui.modal = { type: 'account' };
        render();
        break;
      case 'open-buyer-hub':
        ui.modal = { type: 'buyer-hub' };
        render();
        break;
      case 'logout':
        ui.currentUserId = null;
        ui.view = 'store';
        ui.modal = null;
        ui.cartOpen = false;
        ui.authTab = 'login';
        ui.showPass = false;
        showToast("Hisobdan chiqdingiz. Qayta kirish uchun email va parolni kiriting.");
        render();
        break;
      case 'toggle-pass': {
        ui.showPass = !ui.showPass;
        const passInputs = document.querySelectorAll('.password-wrap input');
        passInputs.forEach((inp) => {
          inp.type = ui.showPass ? 'text' : 'password';
        });
        break;
      }
      case 'close-modal':
      case 'close-modal-bg':
        ui.modal = null;
        ui.draftProductImg = '';
        render();
        break;
      case 'copy-address':
        if (navigator.clipboard) {
          navigator.clipboard.writeText(db.store.address).then(() => showToast('Manzil nusxalandi!'));
        } else {
          showToast(db.store.address);
        }
        break;
      case 'seller-tab':
        ui.sellerTab = el.dataset.tab;
        ui.draftAvatarImg = '';
        render();
        break;
      case 'seller-tab-goto':
        ui.view = 'seller';
        ui.sellerTab = el.dataset.tab;
        ui.modal = null;
        render();
        break;
      case 'admin-tab':
        ui.adminTab = el.dataset.tab;
        render();
        break;
      case 'open-product-form':
        ui.draftProductImg = '';
        ui.modal = { type: 'product-form', data: { id: el.dataset.id || null } };
        render();
        break;
      case 'pick-preset-img': {
        const preset = window.BARAKA_PRESET_IMAGES[Number(el.dataset.idx)];
        if (preset) {
          ui.draftProductImg = preset.url;
          const prev = document.querySelector('.upload-preview');
          if (prev) prev.src = preset.url;
          showToast(`Tanlandi: ${preset.label}`);
        }
        break;
      }
      case 'delete-product': {
        const p = db.products.find((x) => x.id === el.dataset.id);
        if (!p) break;
        if (confirm(`"${p.name}" mahsulotini o'chirishni xohlaysizmi?`)) {
          db.products = db.products.filter((x) => x.id !== p.id);
          ui.cart = ui.cart.filter((c) => c.productId !== p.id);
          saveState();
          showToast("Mahsulot o'chirildi");
          render();
        }
        break;
      }
      case 'remove-avatar': {
        const cu = currentUser();
        if (cu) {
          cu.avatar = '';
          ui.draftAvatarImg = '';
          saveState();
          showToast("Profil rasmi o'chirildi");
          render();
        }
        break;
      }
      case 'buyer-filter':
        ui.buyerFilter = el.dataset.val;
        render();
        break;
      case 'open-block-modal':
        ui.modal = { type: 'block-buyer', data: { id: el.dataset.id } };
        render();
        break;
      case 'unblock-buyer': {
        const u = getUser(el.dataset.id);
        if (u) {
          u.blocked = false;
          u.blockReason = '';
          saveState();
          showToast(`${u.name} blokdan chiqarildi`);
          render();
        }
        break;
      }
      case 'msg-filter':
        ui.msgFilter = el.dataset.val;
        render();
        break;
      case 'select-msg':
      case 'open-admin-msg': {
        const m = db.messages.find((x) => x.id === el.dataset.id);
        if (m) {
          m.read = true;
          ui.selectedMsgId = m.id;
          ui.adminTab = 'messages';
          saveState();
          render();
        }
        break;
      }
      case 'toggle-msg-read': {
        const m = db.messages.find((x) => x.id === el.dataset.id);
        if (m) {
          m.read = !m.read;
          saveState();
          render();
        }
        break;
      }
      case 'delete-msg': {
        db.messages = db.messages.filter((x) => x.id !== el.dataset.id);
        if (ui.selectedMsgId === el.dataset.id) ui.selectedMsgId = null;
        saveState();
        showToast("Xabar o'chirildi");
        render();
        break;
      }
      case 'order-filter':
        ui.orderFilter = el.dataset.val;
        render();
        break;
      case 'admin-prod-filter':
        ui.adminProductFilter = el.dataset.val;
        render();
        break;
      case 'open-admin-order':
        ui.modal = { type: 'admin-order' };
        render();
        break;
      case 'reset-demo':
        if (confirm("Barcha demo ma'lumotlarni dastlabki holatga qaytarasizmi?")) {
          localStorage.removeItem(STORAGE_KEY);
          db = window.createInitialBarakaState();
          ui.cart = [];
          ui.currentUserId = null;
          ui.view = 'store';
          showToast("Demo ma'lumotlar tiklandi");
          render();
        }
        break;
    }
  });

  // Search / Sort / File inputs
  document.addEventListener('input', (e) => {
    if (e.target.id === 'catalog-search') {
      ui.search = e.target.value;
      render();
    } else if (e.target.id === 'buyer-search') {
      ui.buyerSearch = e.target.value;
      render();
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'catalog-sort') {
      ui.sort = e.target.value;
      render();
    } else if (e.target.dataset.orderStatus) {
      const o = db.orders.find((x) => x.id === e.target.dataset.orderStatus);
      if (o) {
        o.status = e.target.value;
        saveState();
        showToast(`#${o.id} holati yangilandi`);
        render();
      }
    } else if (e.target.id === 'product-img-input' && e.target.files?.[0]) {
      compressImageFile(e.target.files[0], 640, 0.78, (dataUrl) => {
        ui.draftProductImg = dataUrl;
        const prev = document.querySelector('.upload-preview');
        if (prev) prev.src = dataUrl;
        showToast('Mahsulot rasmi yuklandi!');
      });
    } else if (e.target.id === 'seller-avatar-input' && e.target.files?.[0]) {
      compressImageFile(e.target.files[0], 320, 0.82, (dataUrl) => {
        ui.draftAvatarImg = dataUrl;
        const cu = currentUser();
        if (cu) {
          cu.avatar = dataUrl;
          saveState();
        }
        showToast('Profil rasmi saqlandi!');
        render();
      });
    }
  });

  // Forms
  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);

    // Contact Form -> Admin Inbox
    if (form.id === 'contact-form') {
      const name = String(fd.get('name') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const blocked = isBlockedActor(email, phone);
      if (blocked) {
        showToast(`Bloklangansiz! Sabab: ${blocked.blockReason || 'Qoidabuzarlik'}`, 'error');
        return;
      }
      const cu = currentUser();
      db.messages.unshift({
        id: 'm-' + Date.now(),
        senderId: cu ? cu.id : null,
        senderName: name,
        senderEmail: email,
        senderPhone: phone,
        subject: String(fd.get('subject') || '').trim(),
        body: String(fd.get('body') || '').trim(),
        createdAt: new Date().toISOString(),
        read: false,
        reply: '',
        repliedAt: '',
      });
      saveState();
      form.reset();
      showToast("Xabaringiz adminga yuborildi!");
      render();
      return;
    }

    // Checkout Form
    if (form.id === 'checkout-form') {
      if (!ui.cart.length) return;
      const name = String(fd.get('name') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const cu = currentUser();
      const blocked = isBlockedActor(cu ? cu.email : '', phone);
      if (blocked) {
        showToast(`Buyurtma bloklandi! Sabab: ${blocked.blockReason || 'Hisob bloklangan'}`, 'error');
        return;
      }
      const items = ui.cart
        .map((c) => {
          const p = db.products.find((x) => x.id === c.productId);
          return p && getExpiryInfo(p).status !== 'expired'
            ? { productId: p.id, name: p.name, price: p.price, qty: c.qty, unit: p.unit, sellerId: p.sellerId }
            : null;
        })
        .filter(Boolean);
      if (!items.length) {
        showToast("Savatda muddati o'tmagan mahsulot qolmadi.", 'error');
        return;
      }
      const sub = items.reduce((s, it) => s + it.price * it.qty, 0);
      const fee = ui.deliveryType === 'delivery' && sub < db.store.freeDeliveryFrom ? db.store.deliveryFee : 0;
      const order = {
        id: genOrderId(),
        createdAt: new Date().toISOString(),
        buyerId: cu ? cu.id : null,
        buyerName: name,
        buyerPhone: phone,
        address: ui.deliveryType === 'pickup' ? "Do'kondan olib ketish" : String(fd.get('address') || '').trim(),
        deliveryType: ui.deliveryType,
        paymentMethod: String(fd.get('paymentMethod') || 'Naqd pul'),
        note: String(fd.get('note') || '').trim(),
        status: 'yangi',
        deliveryFee: fee,
        items,
        total: sub + fee,
      };
      db.orders.unshift(order);
      ui.cart = [];
      ui.cartOpen = false;
      ui.modal = { type: 'receipt', data: { orderId: order.id } };
      saveState();
      render();
      return;
    }

    // Login Form
    if (form.id === 'login-form') {
      const email = String(fd.get('email') || '').trim().toLowerCase();
      const pass = String(fd.get('password') || '');
      const u = db.users.find((x) => x.email.toLowerCase() === email && x.password === pass);
      if (!u) {
        showToast("Email yoki parol noto'g'ri!", 'error');
        return;
      }
      ui.currentUserId = u.id;
      ui.modal = null;
      ui.showPass = false;
      ui.view = u.role === 'admin' ? 'admin' : u.role === 'seller' ? 'seller' : 'store';
      showToast(`Xush kelibsiz, ${u.name}!`);
      render();
      return;
    }

    // Change Password Form (Admin & Seller)
    if (form.id === 'change-password-form') {
      const cu = currentUser();
      if (!cu) return;
      const curPass = String(fd.get('currentPassword') || '');
      const newPass = String(fd.get('newPassword') || '');
      const confirmPass = String(fd.get('confirmPassword') || '');
      if (curPass !== cu.password) {
        showToast("Joriy parol noto'g'ri kiritildi!", 'error');
        return;
      }
      if (newPass.length < 4) {
        showToast("Yangi parol kamida 4 belgidan iborat bo'lsin.", 'error');
        return;
      }
      if (newPass !== confirmPass) {
        showToast("Yangi parol va tasdiqlash paroli mos kelmadi!", 'error');
        return;
      }
      cu.password = newPass;
      saveState();
      form.reset();
      showToast("Parol muvaffaqiyatli o'zgartirildi!");
      return;
    }

    // Register Buyer Form
    if (form.id === 'register-form') {
      const email = String(fd.get('email') || '').trim().toLowerCase();
      if (db.users.some((u) => u.email.toLowerCase() === email)) {
        showToast("Bu email allaqachon ro'yxatdan o'tgan", 'error');
        return;
      }
      const newUser = {
        id: 'u-' + Date.now(),
        role: 'buyer',
        name: String(fd.get('name') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        email,
        password: String(fd.get('password') || ''),
        address: '',
        bio: '',
        avatar: '',
        blocked: false,
        blockReason: '',
        createdAt: new Date().toISOString(),
      };
      db.users.push(newUser);
      ui.currentUserId = newUser.id;
      ui.modal = null;
      ui.view = 'store';
      saveState();
      showToast("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
      render();
      return;
    }

    // Seller Profile Form
    if (form.id === 'seller-profile-form') {
      const cu = currentUser();
      if (!cu) return;
      cu.name = String(fd.get('name') || '').trim();
      cu.shopName = String(fd.get('shopName') || '').trim();
      cu.phone = String(fd.get('phone') || '').trim();
      cu.hours = String(fd.get('hours') || '').trim();
      cu.address = String(fd.get('address') || '').trim();
      cu.bio = String(fd.get('bio') || '').trim();
      if (ui.draftAvatarImg) cu.avatar = ui.draftAvatarImg;
      saveState();
      showToast('Profil muvaffaqiyatli yangilandi!');
      render();
      return;
    }

    // Product Add / Edit Form
    if (form.id === 'product-form') {
      const editId = form.dataset.id;
      const cu = currentUser();
      const cat = String(fd.get('category') || 'sabzavot');
      const preset = window.BARAKA_PRESET_IMAGES.find((_, idx) => ['sabzavot', 'meva', 'ichimlik', 'kiyim'][idx] === cat) || window.BARAKA_PRESET_IMAGES[0];
      const existing = editId ? db.products.find((x) => x.id === editId) : null;

      const payload = {
        id: existing ? existing.id : 'p-' + Date.now(),
        name: String(fd.get('name') || '').trim(),
        category: cat,
        price: Number(fd.get('price')) || 0,
        oldPrice: Number(fd.get('oldPrice')) || 0,
        unit: String(fd.get('unit') || 'kg'),
        stock: Number(fd.get('stock')) || 0,
        producedAt: String(fd.get('producedAt') || ''),
        expiresAt: String(fd.get('expiresAt') || ''),
        origin: String(fd.get('origin') || "O'zbekiston").trim(),
        sellerId: fd.get('sellerId') ? String(fd.get('sellerId')) : existing ? existing.sellerId : cu ? cu.id : 'u-seller-1',
        image: ui.draftProductImg || (existing ? existing.image : preset.url),
        fallback: existing ? existing.fallback : preset.fallback,
        description: String(fd.get('description') || '').trim(),
        guide: {
          storage: String(fd.get('storage') || '').trim(),
          usage: String(fd.get('usage') || '').trim() || "Iste'moldan oldin tekshiring.",
          composition: String(fd.get('composition') || '').trim() || 'Tabiiy mahsulot',
          safety: String(fd.get('safety') || '').trim() || "Muddati o'tsa iste'mol qilmang.",
        },
      };

      if (existing) {
        const idx = db.products.findIndex((x) => x.id === existing.id);
        db.products[idx] = payload;
        showToast('Mahsulot yangilandi!');
      } else {
        db.products.unshift(payload);
        showToast("Yangi mahsulot qo'shildi!");
      }
      ui.draftProductImg = '';
      ui.modal = null;
      saveState();
      render();
      return;
    }

    // Block Buyer Form
    if (form.id === 'block-buyer-form') {
      const target = getUser(form.dataset.id);
      if (target) {
        target.blocked = true;
        target.blockReason = String(fd.get('reason') || 'Qoidabuzarlik').trim();
        saveState();
        ui.modal = null;
        showToast(`${target.name} bloklandi`, 'warn');
        render();
      }
      return;
    }

    // Admin Reply Form
    if (form.id === 'admin-reply-form') {
      const m = db.messages.find((x) => x.id === form.dataset.msgId);
      if (m) {
        m.reply = String(fd.get('reply') || '').trim();
        m.repliedAt = new Date().toISOString();
        m.read = true;
        saveState();
        showToast("Javob xaridorga yuborildi!");
        render();
      }
      return;
    }

    // Admin Manual Order Form
    if (form.id === 'admin-order-form') {
      const buyer = getUser(String(fd.get('buyerId')));
      const p = db.products.find((x) => x.id === String(fd.get('productId')));
      const qty = Math.max(1, Number(fd.get('qty')) || 1);
      if (!buyer || !p) return;
      const order = {
        id: genOrderId(),
        createdAt: new Date().toISOString(),
        buyerId: buyer.id,
        buyerName: buyer.name,
        buyerPhone: buyer.phone,
        address: String(fd.get('address') || db.store.address).trim(),
        deliveryType: 'delivery',
        paymentMethod: String(fd.get('paymentMethod') || 'Naqd pul'),
        note: 'Administrator tomonidan yaratilgan buyurtma.',
        status: 'tasdiqlandi',
        deliveryFee: 0,
        items: [{ productId: p.id, name: p.name, price: p.price, qty, unit: p.unit, sellerId: p.sellerId }],
        total: p.price * qty,
      };
      db.orders.unshift(order);
      ui.modal = null;
      saveState();
      showToast(`Buyurtma #${order.id} yaratildi!`);
      render();
      return;
    }

    // Store Location & Settings Form
    if (form.id === 'store-settings-form') {
      db.store.name = String(fd.get('name') || db.store.name).trim();
      db.store.tagline = String(fd.get('tagline') || '').trim();
      db.store.address = String(fd.get('address') || '').trim();
      db.store.landmark = String(fd.get('landmark') || '').trim();
      db.store.phone = String(fd.get('phone') || '').trim();
      db.store.hours = String(fd.get('hours') || '').trim();
      db.store.deliveryFee = Number(fd.get('deliveryFee')) || 0;
      db.store.freeDeliveryFrom = Number(fd.get('freeDeliveryFrom')) || 0;
      saveState();
      showToast("Do'kon manzili va sozlamalari saqlandi!");
      render();
    }
  });

  // Keyboard Escape closes modal/drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (ui.modal) {
        ui.modal = null;
        render();
      } else if (ui.cartOpen) {
        ui.cartOpen = false;
        render();
      }
    }
  });

  // Initial render
  render();
})();
