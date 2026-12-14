// Baduy Forest Honey — Complete Storefront & PWA App (v9.1)
const WHATSAPP_NUMBER = '6281321615334';
const GOOGLE_CLIENT_ID = '281180371848-b8q4n9if4es3dq7ot4tigpoautle8kfo.apps.googleusercontent.com';

const PROMO_CODES = {
  BADUYFH10: { code: 'BADUYFH10', tierId: 'rimba', label: 'Rimba Starter', discount: 10, freeShipping: false },
  REDBLACK15: { code: 'REDBLACK15', tierId: 'guardian', label: 'Forest Guardian', discount: 15, freeShipping: true },
  FORESTRED15: { code: 'FORESTRED15', tierId: 'guardian', label: 'Forest Guardian', discount: 15, freeShipping: true },
  RUBFH20: { code: 'RUBFH20', tierId: 'royal', label: 'Royal Patron VIP', discount: 20, freeShipping: true }
};

const SKU_DATA = [
  ['r140', 'Red Honey 140g', 'Red', 'Glass', '140g', 'Wild Duku & Durian Nectar', 40000, 'Travel-sized 140g raw wild-harvested Red Honey in a burlap-topped glass jar.'],
  ['b140', 'Black Honey 140g', 'Black', 'Glass', '140g', 'Kiara & Mahogany Nectar', 45000, 'Travel-sized 140g rich, bittersweet dark forest honey in a burlap-topped glass jar.'],
  ['r280', 'Red Honey 280g', 'Red', 'Glass', '280g', 'Wild Duku & Durian Nectar', 75000, 'Signature 280g burlap-topped glass jar of raw Baduy Red Honey with delicate blossom notes.'],
  ['b280', 'Black Honey 280g', 'Black', 'Glass', '280g', 'Kiara & Mahogany Nectar', 85000, 'Signature 280g burlap-topped glass jar of raw Baduy Black Honey, bold and antioxidant-rich.'],
  ['r460', 'Red Honey 460g', 'Red', 'Glass', '460g', 'Wild Duku & Durian Nectar', 100000, 'Medium 460g tall glass bottle wrapped in hand-knotted jute netting. Raw, unfiltered Red Honey.'],
  ['b460', 'Black Honey 460g', 'Black', 'Glass', '460g', 'Kiara & Mahogany Nectar', 125000, 'Medium 460g tall glass bottle wrapped in hand-knotted jute netting. Full-bodied Black Honey.'],
  ['r600', 'Red Honey 600g', 'Red', 'PET', '600g', 'Wild Duku & Durian Nectar', 120000, 'Family-friendly 600g food-grade PET bottle of pure raw Red Honey. Lightweight and shatter-resistant.'],
  ['b600', 'Black Honey 600g', 'Black', 'PET', '600g', 'Kiara & Mahogany Nectar', 145000, 'Family-friendly 600g food-grade PET bottle of pure raw Black Honey for daily wellness.'],
  ['r900', 'Red Honey 900g', 'Red', 'Glass', '900g', 'Wild Duku & Durian Nectar', 180000, 'Large 900g collector glass bottle in hand-woven jute netting. Generous reserve of Red Honey.'],
  ['b900', 'Black Honey 900g', 'Black', 'Glass', '900g', 'Kiara & Mahogany Nectar', 220000, 'Large 900g collector glass bottle in hand-woven jute netting. Pure unheated Black Honey.'],
  ['r1300', 'Red Honey 1300g', 'Red', 'PET', '1300g', 'Wild Duku & Durian Nectar', 260000, 'Extra-large 1300g family reserve PET bottle of raw Red Honey. Best value per gram.'],
  ['b1300', 'Black Honey 1300g', 'Black', 'PET', '1300g', 'Kiara & Mahogany Nectar', 315000, 'Extra-large 1300g family reserve PET bottle of raw Black Honey for regular households.']
];

const PRODUCTS = SKU_DATA.map(([id, name, flavor, packaging, weight, nectar, price, desc]) => ({
  id, name, flavor, packaging, weight, nectar, price, image: `${id}.jpg`, desc
}));

const HAMPERS = [
  { id: 'h-red', name: 'Single Red Honey Box', badge: 'Gift Ready', price: 145000, images: ['h-red.jpg'], desc: '1× Red Small 280g glass jar with a natural wooden honey dipper in a kraft-lined rigid gift box.' },
  { id: 'h-black', name: 'Single Black Honey Box', badge: 'Gift Ready', price: 175000, images: ['h-black.jpg'], desc: '1× Black Small 280g glass jar with a natural wooden honey dipper in a kraft-lined rigid gift box.' },
  { id: 'h-duo-classic', name: 'Matte Black Duo Box', badge: 'Best Seller', price: 225000, images: ['h-duo-classic.jpg'], desc: '1× Red 280g + 1× Black 280g glass jars, wooden dipper, and greeting card in a matte black rigid box with gold satin ribbon.' },
  { id: 'h-ivory', name: 'Ivory Ribbon Duo Box', badge: 'Signature Ribbon', price: 250000, images: ['h-ivory-1.jpg', 'h-ivory-2.jpg'], desc: '1× Red 280g + 1× Black 280g glass jars and wooden dipper in an embossed ivory hardbox with gold Baduy Forest Honey ribbon.' },
  { id: 'h-duo', name: 'Duo Beehive Ceramic Set', badge: 'Artisan Edition', price: 350000, images: ['h-duo.jpg'], desc: '1× Red 280g + 1× Black 280g glass jars, glazed ceramic beehive pot, wooden spoon, and greeting card in a rigid box.' },
  { id: 'h-royal', name: 'The Grand Feast', badge: 'Family Sharing Edition', price: 2299000, images: ['h-royal.jpg', 'h-royal-1.jpg', 'h-royal-2.jpg'], desc: '3× Artisan Butter Cookies (Nastar, Almond, Kastengel), 2× Rare Wild Honey 280g, glass honey server jar with wooden dipper, and greeting card.' },
  { id: 'h-imperial', name: 'The Legacy Edition', badge: "Limited Collector's Series", price: 3199000, images: ['h-imperial.jpg', 'h-imperial-1.jpg'], desc: '2× Premium Smoked Glassware cups & saucers, 2× Rare Wild Honey 280g, 2× Artisan Butter Cookies, glass honey server jar & dipper.' }
];

const CLUB_TIERS = [
  { id: 'rimba', tier: 'TIER 1 • INVITE CODE', name: 'Rimba Starter', discount: 10, freeShipping: false, desc: '10% off all honey & hampers for welcome members.' },
  { id: 'guardian', tier: 'TIER 2 • INVITE CODE', name: 'Forest Guardian', discount: 15, freeShipping: true, popular: true, desc: '15% off storewide + Free Delivery on all couriers.' },
  { id: 'royal', tier: 'TIER 3 • VIP CODE', name: 'Royal Patron', discount: 20, freeShipping: true, desc: '20% off everything, free delivery & priority harvest reservations.' }
];

const COURIERS = [
  { id: 'jnt', name: 'J&T Express', fee: 14000 },
  { id: 'jne', name: 'JNE Reguler', fee: 15000 },
  { id: 'gosend', name: 'GoSend Instant', fee: 22000 },
  { id: 'shopee', name: 'Shopee Express', fee: 12000 }
];

const PAYMENTS = ['Bank Transfer (BCA / Mandiri)', 'QRIS (All Banks & E-Wallets)', 'GoPay', 'DANA', 'OVO', 'ShopeePay'];

const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const formatRp = n => 'Rp ' + (Number.isFinite(Number(n)) ? Math.round(Number(n)) : 0).toLocaleString('id-ID');

function loadJson(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}

localStorage.removeItem('bf_club');
const savedPromo = (localStorage.getItem('bf_promo') || '').trim().toUpperCase();

let state = {
  tab: 'shop',
  filter: 'all',
  search: '',
  bag: loadJson('bf_bag', []),
  promoCode: PROMO_CODES[savedPromo] ? savedPromo : null,
  user: loadJson('bf_user', null),
  orders: loadJson('bf_orders', []).filter(o => o && typeof o.total === 'number' && !Number.isNaN(o.total)),
  shipping: Object.assign({ name: '', phone: '', address: '' }, loadJson('bf_shipping', {})),
  courier: 'jnt',
  payment: PAYMENTS[0],
  customBox: { style: 'black', jar1: 'Red Honey 280g', jar2: 'Black Honey 280g', note: '' }
};

function saveState() {
  localStorage.setItem('bf_bag', JSON.stringify(state.bag));
  state.promoCode ? localStorage.setItem('bf_promo', state.promoCode) : localStorage.removeItem('bf_promo');
  state.user ? localStorage.setItem('bf_user', JSON.stringify(state.user)) : localStorage.removeItem('bf_user');
  localStorage.setItem('bf_orders', JSON.stringify(state.orders));
  localStorage.setItem('bf_shipping', JSON.stringify(state.shipping));
}

// Official Google Identity Services (GIS)
function loadGoogleScript() {
  if (document.getElementById('google-gis')) return;
  const s = document.createElement('script');
  s.id = 'google-gis';
  s.src = 'https://accounts.google.com/gsi/client';
  s.async = true;
  s.defer = true;
  s.onload = () => { if (state.tab === 'account') renderGoogleButton(); };
  document.head.appendChild(s);
}

function decodeJwt(token) {
  const b64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  const json = decodeURIComponent(atob(b64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
  return JSON.parse(json);
}

function handleGoogleCredential(res) {
  try {
    const p = decodeJwt(res.credential);
    state.user = { name: p.name || 'Google Member', email: p.email || '', picture: p.picture || '', provider: 'google' };
    if (!state.shipping.name && p.name) state.shipping.name = p.name;
    saveState();
    renderAccount();
    showToast(`Signed in as ${state.user.name}`);
  } catch {
    showToast('Google sign-in failed. Please try again.');
  }
}

function renderGoogleButton() {
  const wrap = document.getElementById('google-btn-wrap');
  if (!wrap || !GOOGLE_CLIENT_ID || !window.google?.accounts?.id) return;
  wrap.innerHTML = '';
  google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: handleGoogleCredential });
  google.accounts.id.renderButton(wrap, { theme: 'outline', size: 'large', shape: 'pill', width: 280 });
}

function signOutUser() {
  if (window.google?.accounts?.id) google.accounts.id.disableAutoSelect();
  state.user = null;
  saveState();
  renderAccount();
  showToast('Signed out of Google account');
}

const getActivePromo = () => (state.promoCode ? PROMO_CODES[state.promoCode] || null : null);

function applyPromoCode(raw, src = 'club') {
  const promo = PROMO_CODES[String(raw || '').trim().toUpperCase()];
  if (!promo) return showToast('Invalid or expired promo code');
  state.promoCode = promo.code;
  saveState();
  if (src === 'bag') renderBagModal();
  if (state.tab === 'club') renderClub();
  showToast(`Code ${promo.code} applied (${promo.discount}% OFF)!`);
}

function removePromoCode(src = 'club') {
  state.promoCode = null;
  saveState();
  if (src === 'bag') renderBagModal();
  if (state.tab === 'club') renderClub();
  showToast('Promo code removed');
}

function updateBagBadge() {
  const el = document.getElementById('bag-count');
  if (el) el.textContent = state.bag.reduce((s, i) => s + i.qty, 0);
}

function buildWhatsAppUrl(o) {
  const lines = [
    'Hello Baduy Forest Honey! I would like to confirm my order:', '',
    `*Order ID:* ${o.id}`,
    o.recipientName ? `*Recipient:* ${o.recipientName}${o.recipientPhone ? ` (${o.recipientPhone})` : ''}` : null,
    o.customerEmail ? `*Account:* ${o.customerEmail}` : null,
    o.address ? `*Delivery Address:* ${o.address}` : null,
    `*Items:* ${o.items}`,
    o.promoCode ? `*Promo Code:* ${o.promoCode} (${o.discountText})` : null,
    `*Courier:* ${o.courier} (${o.shippingText})`,
    `*Payment Method:* ${o.payment}`,
    `*Total:* *${formatRp(o.total)}*`, '',
    'Please share your official payment details to complete this order. Thank you!'
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function switchTab(tab) {
  state.tab = tab;
  ['shop', 'hampers', 'club', 'account'].forEach(t => document.getElementById(`view-${t}`)?.classList.toggle('hidden', t !== tab));
  document.querySelectorAll('.nav-btn').forEach(b => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('text-forest', on);
    b.classList.toggle('font-semibold', on);
    b.classList.toggle('text-stone-400', !on);
  });
  if (tab === 'shop') renderShop();
  if (tab === 'hampers') renderHampers();
  if (tab === 'club') renderClub();
  if (tab === 'account') renderAccount();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderShop() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  const q = state.search.trim().toLowerCase();
  const list = PRODUCTS.filter(p => {
    const okFilter = state.filter === 'all' || (state.filter === 'black' && p.flavor === 'Black') || (state.filter === 'red' && p.flavor === 'Red') || (state.filter === 'glass' && p.packaging === 'Glass');
    const okSearch = !q || p.name.toLowerCase().includes(q) || p.nectar.toLowerCase().includes(q) || p.weight.toLowerCase().includes(q);
    return okFilter && okSearch;
  });
  grid.innerHTML = list.length ? list.map(p => `
    <div class="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden flex flex-col justify-between">
      <div onclick="openProductModal('${p.id}')" class="cursor-pointer">
        <div class="relative aspect-[4/5] w-full bg-stone-900 overflow-hidden">
          <img src="${p.image}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover object-top" />
          <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white ${p.flavor === 'Red' ? 'bg-amber-800/90' : 'bg-forest/90'}">${p.flavor}</span>
          <span class="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium text-white bg-stone-900/75">${p.packaging}</span>
        </div>
        <div class="p-3 pb-2">
          <h3 class="font-serif text-[16px] font-semibold text-stone-900 leading-snug">${p.name}</h3>
          <p class="text-[11px] text-stone-500 mt-0.5 line-clamp-1">${p.nectar}</p>
        </div>
      </div>
      <div class="px-3 pb-3 pt-1 flex items-center justify-between">
        <span class="font-semibold text-[14px] text-stone-900">${formatRp(p.price)}</span>
        <button onclick="addToBag('${p.id}','product')" class="w-9 h-9 rounded-full bg-forest text-white flex items-center justify-center shadow-sm active:scale-90 transition">+</button>
      </div>
    </div>`).join('') : `<div class="col-span-2 text-center py-12 text-stone-400 text-sm">No honey matched "${esc(state.search)}".</div>`;
}

function getCustomBoxPrice() {
  let base = state.customBox.style === 'ivory' ? 250000 : 225000;
  const blackCount = [state.customBox.jar1, state.customBox.jar2].filter(j => j.includes('Black')).length;
  if (blackCount === 0) base -= 10000;
  if (blackCount === 2) base += 10000;
  return base;
}

function renderHampers() {
  const el = document.getElementById('hampers-list');
  if (!el) return;
  const isIvory = state.customBox.style === 'ivory';
  const customPrice = getCustomBoxPrice();
  el.innerHTML = HAMPERS.map(h => `
    <div class="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
      <div onclick="openHamperModal('${h.id}',0)" class="cursor-pointer">
        <div class="relative aspect-[4/3] w-full bg-stone-900 overflow-hidden">
          <img src="${h.images[0]}" alt="${h.name}" loading="lazy" class="w-full h-full object-cover" />
          <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-forest shadow-sm">${h.badge}</span>
          ${h.images.length > 1 ? `<span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-stone-900/80 text-white">${h.images.length} photos • Tap to view</span>` : ''}
        </div>
        <div class="p-4 pb-2">
          <h3 class="font-serif text-xl font-semibold text-stone-900">${h.name}</h3>
          <p class="text-xs text-stone-500 mt-1.5 leading-relaxed">${h.desc}</p>
        </div>
      </div>
      <div class="px-4 pb-4 pt-2 flex items-center justify-between">
        <span class="font-bold text-base text-stone-900">${formatRp(h.price)}</span>
        <button onclick="addToBag('${h.id}','hamper')" class="px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold active:scale-95 transition">Add to Bag</button>
      </div>
    </div>`).join('') + `
    <div class="bg-white rounded-2xl border-2 border-forest/25 shadow-sm overflow-hidden mt-2">
      <div class="relative aspect-[16/10] w-full bg-stone-900 overflow-hidden">
        <img src="${isIvory ? 'h-ivory-1.jpg' : 'h-duo-classic.jpg'}" alt="Custom Duo Box" class="w-full h-full object-cover" />
        <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-forest text-white">Custom Gift Builder</span>
      </div>
      <div class="p-4 space-y-3">
        <div>
          <h3 class="font-serif text-xl font-semibold text-stone-900">Build Your Custom Duo Box</h3>
          <p class="text-xs text-stone-500 mt-0.5">Select your rigid box finish, two 280g glass jars, and a greeting card note.</p>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="state.customBox.style='black';renderHampers()" class="p-2.5 rounded-xl border text-left ${!isIvory ? 'border-forest bg-forest/5 text-forest font-semibold' : 'border-stone-200 text-stone-600'}"><div class="text-xs">Matte Black Ribbon</div><div class="text-[11px]">From Rp 215.000</div></button>
          <button type="button" onclick="state.customBox.style='ivory';renderHampers()" class="p-2.5 rounded-xl border text-left ${isIvory ? 'border-forest bg-forest/5 text-forest font-semibold' : 'border-stone-200 text-stone-600'}"><div class="text-xs">Embossed Ivory Ribbon</div><div class="text-[11px]">From Rp 240.000</div></button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <select onchange="state.customBox.jar1=this.value;renderHampers()" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs">
            <option ${state.customBox.jar1 === 'Red Honey 280g' ? 'selected' : ''}>Red Honey 280g</option>
            <option ${state.customBox.jar1 === 'Black Honey 280g' ? 'selected' : ''}>Black Honey 280g</option>
          </select>
          <select onchange="state.customBox.jar2=this.value;renderHampers()" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs">
            <option ${state.customBox.jar2 === 'Black Honey 280g' ? 'selected' : ''}>Black Honey 280g</option>
            <option ${state.customBox.jar2 === 'Red Honey 280g' ? 'selected' : ''}>Red Honey 280g</option>
          </select>
        </div>
        <input type="text" maxlength="120" value="${esc(state.customBox.note)}" oninput="state.customBox.note=this.value" placeholder="Greeting card note (max 120 chars, optional)..." class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" />
        <div class="rounded-xl bg-stone-50 border border-stone-200/80 p-3 text-[11px] text-stone-600 space-y-1 leading-relaxed">
          <div class="font-bold text-stone-800 uppercase tracking-wider text-[10px]">Custom Box Terms & Conditions</div>
          <p>• <strong>Pricing:</strong> Base Duo (1 Red + 1 Black) is Rp 225.000 (Black Box) / Rp 250.000 (Ivory Box); 2× Red is −Rp 10.000 and 2× Black is +Rp 10.000.</p>
          <p>• <strong>Preparation:</strong> Custom hampers require 1–2 business days to assemble before courier dispatch.</p>
          <p>• <strong>Greeting Card & Returns:</strong> Notes are printed exactly as typed; custom-assembled gift boxes are final sale once packed.</p>
        </div>
        <div class="flex items-center justify-between pt-1">
          <span class="font-bold text-base">${formatRp(customPrice)}</span>
          <button onclick="addCustomBoxToBag()" class="px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold active:scale-95 transition">Add Custom Box</button>
        </div>
      </div>
    </div>`;
}

function addCustomBoxToBag() {
  const isIvory = state.customBox.style === 'ivory';
  const note = state.customBox.note.trim();
  const id = `custom-${state.customBox.style}-${state.customBox.jar1}-${state.customBox.jar2}-${note}`;
  const found = state.bag.find(i => i.id === id);
  if (found) found.qty += 1;
  else state.bag.push({ id, name: `${isIvory ? 'Embossed Ivory Duo Box' : 'Matte Black Duo Box'} (${state.customBox.jar1} + ${state.customBox.jar2})${note ? ` • Note: "${note}"` : ''}`, price: getCustomBoxPrice(), image: isIvory ? 'h-ivory-1.jpg' : 'h-duo-classic.jpg', qty: 1 });
  saveState(); updateBagBadge(); showToast('Custom Duo Box added to bag');
}

function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  document.getElementById('detail-modal-body').innerHTML = `
    <div class="relative aspect-[4/5] max-h-80 w-full bg-stone-900 rounded-2xl overflow-hidden">
      <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover object-top" />
      <button onclick="closeDetailModal()" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-stone-800 flex items-center justify-center shadow">✕</button>
    </div>
    <div class="pt-4">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${p.flavor === 'Red' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-forest'}">${p.flavor} • ${p.packaging} • ${p.weight}</span>
      <h2 class="font-serif text-2xl font-semibold text-stone-900 mt-2">${p.name}</h2>
      <p class="text-xs font-medium text-stone-600 mt-0.5">${p.nectar}</p>
      <p class="text-sm text-stone-500 mt-2 leading-relaxed">${p.desc}</p>
      <div class="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between">
        <span class="text-xl font-bold">${formatRp(p.price)}</span>
        <button onclick="addToBag('${p.id}','product');closeDetailModal()" class="px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold">Add to Bag</button>
      </div>
    </div>`;
  document.getElementById('detail-modal').classList.remove('hidden');
}

function openHamperModal(id, idx = 0) {
  const h = HAMPERS.find(x => x.id === id);
  if (!h) return;
  const thumbs = h.images.length > 1 ? `<div class="flex gap-2 mt-3">${h.images.map((s, i) => `<button onclick="openHamperModal('${h.id}',${i})" class="w-16 h-16 rounded-xl overflow-hidden border-2 ${i === idx ? 'border-forest' : 'border-transparent opacity-60'}"><img src="${s}" class="w-full h-full object-cover" /></button>`).join('')}</div>` : '';
  document.getElementById('detail-modal-body').innerHTML = `
    <div class="relative aspect-[4/3] w-full bg-stone-900 rounded-2xl overflow-hidden">
      <img src="${h.images[idx] || h.images[0]}" alt="${h.name}" class="w-full h-full object-cover" />
      <button onclick="closeDetailModal()" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-stone-800 flex items-center justify-center shadow">✕</button>
    </div>${thumbs}
    <div class="pt-4">
      <span class="px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-forest">${h.badge}</span>
      <h2 class="font-serif text-2xl font-semibold text-stone-900 mt-2">${h.name}</h2>
      <p class="text-sm text-stone-500 mt-2 leading-relaxed">${h.desc}</p>
      <div class="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between">
        <span class="text-xl font-bold">${formatRp(h.price)}</span>
        <button onclick="addToBag('${h.id}','hamper');closeDetailModal()" class="px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold">Add to Bag</button>
      </div>
    </div>`;
  document.getElementById('detail-modal').classList.remove('hidden');
}

function openInfoModal(title, htmlBody) {
  document.getElementById('detail-modal-body').innerHTML = `
    <div class="flex items-center justify-between pb-3 border-b border-stone-100">
      <h2 class="font-serif text-xl font-semibold text-stone-900">${title}</h2>
      <button onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 flex items-center justify-center text-xs font-bold">✕</button>
    </div>
    <div class="pt-3 text-xs text-stone-600 space-y-2.5 leading-relaxed">${htmlBody}</div>`;
  document.getElementById('detail-modal').classList.remove('hidden');
}

const closeDetailModal = () => document.getElementById('detail-modal')?.classList.add('hidden');
const closeBagModal = () => document.getElementById('bag-modal')?.classList.add('hidden');

function addToBag(id, type) {
  const item = (type === 'hamper' ? HAMPERS : PRODUCTS).find(i => i.id === id);
  if (!item) return;
  const found = state.bag.find(i => i.id === id);
  if (found) found.qty += 1;
  else state.bag.push({ id: item.id, name: item.name, price: item.price, image: item.images ? item.images[0] : item.image, qty: 1 });
  saveState(); updateBagBadge(); showToast(`${item.name} added to bag`);
}

function updateQty(idx, delta) {
  if (!state.bag[idx]) return;
  state.bag[idx].qty += delta;
  if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
  saveState(); updateBagBadge(); renderBagModal();
}

function openBagModal() {
  if (!state.shipping.name && state.user?.name) state.shipping.name = state.user.name;
  if (!state.shipping.phone && state.user?.phone) state.shipping.phone = state.user.phone;
  renderBagModal();
  document.getElementById('bag-modal')?.classList.remove('hidden');
}

function renderBagModal() {
  const body = document.getElementById('bag-modal-body');
  if (!body) return;
  if (!state.bag.length) {
    body.innerHTML = `<div class="text-center py-12"><p class="font-serif text-lg text-stone-700">Your bag is empty</p><button onclick="closeBagModal()" class="mt-4 px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold">Browse Catalog</button></div>`;
    return;
  }
  const subtotal = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
  const promo = getActivePromo();
  const discount = promo ? Math.round(subtotal * (promo.discount / 100)) : 0;
  const courier = COURIERS.find(c => c.id === state.courier) || COURIERS[0];
  const shipping = promo?.freeShipping ? 0 : courier.fee;
  const total = subtotal - discount + shipping;

  body.innerHTML = `
    <div class="space-y-2.5 max-h-40 overflow-y-auto pr-1">
      ${state.bag.map((item, idx) => `
        <div class="flex items-center gap-3 bg-stone-50 p-2 rounded-xl border border-stone-200/70">
          <img src="${item.image}" class="w-12 h-12 rounded-lg object-cover bg-stone-900 shrink-0" />
          <div class="flex-1 min-w-0">
            <h4 class="text-xs font-semibold text-stone-900 line-clamp-2">${esc(item.name)}</h4>
            <p class="text-xs text-forest font-semibold">${formatRp(item.price)}</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="updateQty(${idx},-1)" class="w-7 h-7 rounded-full bg-white border text-xs font-bold">−</button>
            <span class="text-xs font-semibold w-5 text-center">${item.qty}</span>
            <button onclick="updateQty(${idx},1)" class="w-7 h-7 rounded-full bg-forest text-white text-xs font-bold">+</button>
          </div>
        </div>`).join('')}
    </div>
    <div class="mt-3 pt-3 border-t border-stone-200 space-y-2.5">
      <div class="bg-stone-50 rounded-xl p-3 border border-stone-200/80 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-forest">Recipient & Delivery Address</div>
        <div class="grid grid-cols-2 gap-2">
          <input id="checkout-name" type="text" value="${esc(state.shipping.name)}" oninput="state.shipping.name=this.value;saveState()" placeholder="Recipient Name *" class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
          <input id="checkout-phone" type="tel" value="${esc(state.shipping.phone)}" oninput="state.shipping.phone=this.value;saveState()" placeholder="WhatsApp / Phone" class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
        </div>
        <textarea id="checkout-address" rows="2" oninput="state.shipping.address=this.value;saveState()" placeholder="Full Address (Street, District, City, Postal Code) *" class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs resize-none">${esc(state.shipping.address)}</textarea>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <select onchange="state.courier=this.value;renderBagModal()" class="rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs">
          ${COURIERS.map(c => `<option value="${c.id}" ${state.courier === c.id ? 'selected' : ''}>${c.name} (${promo?.freeShipping ? 'FREE' : formatRp(c.fee)})</option>`).join('')}
        </select>
        <select onchange="state.payment=this.value" class="rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs">
          ${PAYMENTS.map(p => `<option ${state.payment === p ? 'selected' : ''}>${p}</option>`).join('')}
        </select>
      </div>
      ${promo ? `
        <div class="flex items-center justify-between bg-emerald-50 border border-forest/25 rounded-xl px-3 py-2 text-xs">
          <span><strong class="text-forest">${promo.code}</strong> (${promo.discount}% OFF${promo.freeShipping ? ' + Free Delivery' : ''})</span>
          <button type="button" onclick="removePromoCode('bag')" class="font-bold text-stone-500">✕</button>
        </div>` : `
        <div class="flex gap-2">
          <input id="bag-promo-input" type="text" placeholder="Have a promo code?" class="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs uppercase" />
          <button type="button" onclick="applyPromoCode(document.getElementById('bag-promo-input').value,'bag')" class="px-4 py-2 rounded-xl bg-stone-800 text-white text-xs font-semibold">Apply</button>
        </div>`}
      <div class="bg-stone-50 rounded-xl p-3 space-y-1 text-xs">
        <div class="flex justify-between text-stone-600"><span>Subtotal</span><span>${formatRp(subtotal)}</span></div>
        ${promo ? `<div class="flex justify-between text-forest font-medium"><span>Promo (${promo.code})</span><span>−${formatRp(discount)}</span></div>` : ''}
        <div class="flex justify-between text-stone-600"><span>Delivery (${courier.name})</span><span>${shipping === 0 ? 'FREE' : formatRp(shipping)}</span></div>
        <div class="flex justify-between font-bold text-sm text-stone-900 pt-1 border-t border-stone-200"><span>Total</span><span>${formatRp(total)}</span></div>
      </div>
      <div class="rounded-xl bg-amber-50/70 border border-amber-200/80 p-2.5 text-[11px] text-stone-600 leading-relaxed">
        <strong>Safe Payment & Privacy:</strong> No card or PIN details are entered here. Your order opens in official WhatsApp (<strong>0813-2161-5334</strong>) to confirm transfer/QRIS details, and your address stays private on your device.
      </div>
      <button onclick="placeOrder()" class="w-full py-3.5 rounded-full bg-forest text-white text-sm font-semibold shadow-md active:scale-95 transition">
        Place Order via WhatsApp • ${formatRp(total)}
      </button>
    </div>`;
}

function placeOrder() {
  if (!state.bag.length) return;
  const recipientName = state.shipping.name.trim();
  const address = state.shipping.address.trim();
  if (!recipientName) return showToast('Please enter recipient name');
  if (!address) return showToast('Please enter full delivery address');

  const subtotal = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
  const promo = getActivePromo();
  const discount = promo ? Math.round(subtotal * (promo.discount / 100)) : 0;
  const courier = COURIERS.find(c => c.id === state.courier) || COURIERS[0];
  const shipping = promo?.freeShipping ? 0 : courier.fee;
  const total = subtotal - discount + shipping;

  const order = {
    id: 'BF-' + Math.floor(100000 + Math.random() * 900000),
    recipientName,
    recipientPhone: state.shipping.phone.trim(),
    customerEmail: state.user?.email || '',
    address,
    items: state.bag.map(i => `${i.name} ×${i.qty}`).join(', '),
    promoCode: promo ? promo.code : '',
    discountText: promo ? `−${formatRp(discount)} (${promo.discount}% OFF)` : '',
    shippingText: shipping === 0 ? 'FREE' : formatRp(shipping),
    courier: courier.name,
    payment: state.payment,
    total
  };

state.orders.unshift(order);
  state.bag = [];
  saveState(); updateBagBadge(); closeBagModal(); switchTab('account');
  showToast(`Order ${order.id} created — opening WhatsApp...`);
  window.open(buildWhatsAppUrl(order), '_blank');
}

function renderClub() {
  const el = document.getElementById('club-tiers');
  if (!el) return;
  const promo = getActivePromo();
  el.innerHTML = (promo ? `
    <div class="bg-forest text-white rounded-2xl p-4 flex items-center justify-between shadow-sm">
      <div>
        <span class="text-[10px] uppercase tracking-widest text-emerald-200/80 font-bold">ACTIVE MEMBER CODE</span>
        <h3 class="font-serif text-2xl font-semibold">${promo.code} (${promo.discount}% OFF)</h3>
        <p class="text-xs text-emerald-100/85">${promo.label}${promo.freeShipping ? ' • Free Courier Delivery' : ''}</p>
      </div>
      <button onclick="removePromoCode('club')" class="px-3.5 py-1.5 rounded-full bg-white/15 text-xs font-semibold">Remove</button>
    </div>` : `
    <div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3 shadow-sm">
      <div>
        <span class="text-[10px] font-bold uppercase tracking-widest text-forest">MEMBER PROMO CODE</span>
        <h3 class="font-serif text-xl font-semibold text-stone-900 mt-0.5">Unlock Your Apiary Club Tier</h3>
        <p class="text-xs text-stone-500 mt-1">Enter your invite or campaign code below to apply savings at checkout.</p>
      </div>
      <div class="flex gap-2">
        <input id="club-code-input" type="text" placeholder="Enter promo code..." class="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs uppercase font-semibold" />
        <button onclick="applyPromoCode(document.getElementById('club-code-input').value,'club')" class="px-5 py-2.5 rounded-xl bg-forest text-white text-xs font-semibold">Unlock</button>
      </div>
      <button onclick="window.open('https://wa.me/${WHATSAPP_NUMBER}?text='+encodeURIComponent('Hello Baduy Forest Honey! I would like to ask how to get a member promo code.'),'_blank')"
        class="w-full py-2 rounded-xl bg-stone-50 border border-stone-200 text-[11px] font-semibold text-forest">
        Don't have a code? Request an invite on WhatsApp →
      </button>
    </div>`) + CLUB_TIERS.map(t => {
    const unlocked = promo?.tierId === t.id;
    return `
      <div class="bg-white rounded-2xl p-4 relative ${unlocked ? 'border-2 border-forest shadow-sm' : 'border border-stone-200'}">
        ${t.popular ? '<span class="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-forest text-white text-[10px] font-bold">POPULAR</span>' : ''}
        <div class="flex items-start justify-between">
          <div><span class="text-[11px] font-semibold text-stone-400">${t.tier}</span><h3 class="font-serif text-xl font-semibold">${t.name}</h3></div>
          <span class="text-lg font-bold text-forest">${t.discount}% OFF</span>
        </div>
        <p class="text-xs text-stone-500 mt-1">${t.desc}</p>
        <div class="mt-3 pt-2 border-t border-stone-100 text-[11px] font-semibold ${unlocked ? 'text-forest' : 'text-stone-400'}">
          ${unlocked ? `✓ Unlocked with ${promo.code}` : '🔒 Unlocked via Member Promo Code'}
        </div>
      </div>`;
  }).join('');
}

function openAddressModal() {
  openInfoModal('Saved Delivery Address', `
    <input id="modal-ship-name" type="text" value="${esc(state.shipping.name)}" placeholder="Recipient Full Name" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-xs" />
    <input id="modal-ship-phone" type="tel" value="${esc(state.shipping.phone)}" placeholder="WhatsApp Number (+62...)" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-xs" />
    <textarea id="modal-ship-addr" rows="3" placeholder="Full Street Address, District, City, Postal Code" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-xs">${esc(state.shipping.address)}</textarea>
    <button onclick="state.shipping={name:document.getElementById('modal-ship-name').value.trim(),phone:document.getElementById('modal-ship-phone').value.trim(),address:document.getElementById('modal-ship-addr').value.trim()};saveState();closeDetailModal();renderAccount();showToast('Address saved!')"
      class="w-full py-3 rounded-xl bg-forest text-white text-xs font-semibold">Save Address</button>`);
}

function renderAccount() {
  const el = document.getElementById('account-content');
  if (!el) return;
  const promo = getActivePromo();

  const profileHeader = state.user ? `
    <div class="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
      <div class="p-4 flex items-center gap-3.5">
        ${state.user.picture ? `<img src="${esc(state.user.picture)}" class="w-12 h-12 rounded-full object-cover border border-stone-200" />` : `<div class="w-12 h-12 rounded-full bg-forest text-white font-serif text-xl font-bold flex items-center justify-center">${esc((state.user.name || 'B')[0].toUpperCase())}</div>`}
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1.5">
            <h3 class="font-serif text-lg font-semibold text-stone-900 truncate">${esc(state.user.name)}</h3>
            <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-forest text-[10px] font-bold">Google Verified</span>
          </div>
          <p class="text-xs text-stone-500 truncate">${esc(state.user.email || state.user.phone || '')}</p>
        </div>
        <button onclick="signOutUser()" class="px-3 py-1.5 rounded-full border border-stone-200 text-[11px] font-semibold text-stone-600">Sign Out</button>
      </div>
      <div onclick="switchTab('club')" class="bg-amber-100/80 border-t border-amber-200/80 px-4 py-2.5 flex items-center justify-between cursor-pointer">
        <span class="text-xs font-semibold text-amber-950">★ ${promo ? `Apiary Club Active: ${promo.code} (${promo.discount}% OFF)` : 'Join Apiary Club • Unlock up to 20% OFF'}</span>
        <span class="text-xs font-bold text-amber-900">→</span>
      </div>
    </div>` : `
    <div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3 shadow-sm">
      <div class="flex items-center justify-between">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-widest text-forest">GOOGLE ACCOUNT</span>
          <h3 class="font-serif text-lg font-semibold text-stone-900">Sign in to Baduy Forest</h3>
        </div>
        <button onclick="window.open('https://wa.me/${WHATSAPP_NUMBER}?text='+encodeURIComponent('Hello Baduy Forest Honey Help Center!'),'_blank')" class="px-3 py-1.5 rounded-full bg-stone-100 text-[11px] font-semibold text-stone-700">? Help Center</button>
      </div>
      <div id="google-btn-wrap" class="flex justify-center py-1">
        <button onclick="if(window.google?.accounts?.id){renderGoogleButton();}else{showToast('Loading Google Sign-In, tap again in a second...');}"
          class="w-full py-2.5 px-4 rounded-full border border-stone-300 bg-white flex items-center justify-center gap-2.5 text-xs font-semibold text-stone-800 shadow-sm active:scale-95 transition">
          <span class="font-bold text-blue-600">G</span> Continue with Google
        </button>
      </div>
      <p class="text-[11px] text-stone-400 text-center">Official Google OAuth • We never see or store your password.</p>
    </div>`;

  const menuCard = `
    <div class="bg-white rounded-2xl border border-stone-200 divide-y divide-stone-100 shadow-sm overflow-hidden">
      <button onclick="openAddressModal()" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50">
        <div><div class="text-xs font-semibold text-stone-900">Saved Addresses</div><div class="text-[11px] text-stone-400 line-clamp-1">${state.shipping.address ? esc(state.shipping.address) : 'Add your default delivery address'}</div></div>
        <span class="text-stone-400 text-sm">›</span>
      </button>
      <button onclick="switchTab('club')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50">
        <div><div class="text-xs font-semibold text-stone-900">Promos & Vouchers</div><div class="text-[11px] text-stone-400">${promo ? `Active: ${promo.code} (${promo.discount}% OFF)` : 'Enter a member promo code'}</div></div>
        <span class="text-stone-400 text-sm">›</span>
      </button>
      <button onclick="openInfoModal('Terms of Service', '<p><strong>1. Authentic Harvest:</strong> All Baduy Forest Honey is raw, unheated, and wild-harvested from Banten, West Java.</p><p><strong>2. Orders & Payment:</strong> Orders placed via our catalog are confirmed via our official WhatsApp (0813-2161-5334) prior to dispatch.</p><p><strong>3. Custom Hampers:</strong> Custom Duo Boxes require 1–2 business days assembly and are final sale once packed.</p>')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50">
        <div class="text-xs font-semibold text-stone-900">Terms of Service</div>
        <span class="text-stone-400 text-sm">›</span>
      </button>
      <button onclick="openInfoModal('Privacy Policy & Safety', '<p><strong>Zero Server Exposure:</strong> Your saved address and order history stay locally on your device.</p><p><strong>Safe Payments:</strong> We never ask for credit card numbers, PINs, or OTPs inside this app. All payments are verified directly through official WhatsApp (0813-2161-5334).</p>')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50">
        <div class="text-xs font-semibold text-stone-900">Privacy Policy & Account Safety</div>
        <span class="text-stone-400 text-sm">›</span>
      </button>
      <button onclick="window.open('https://wa.me/${WHATSAPP_NUMBER}?text='+encodeURIComponent('Hello Baduy Forest Honey! I need help with an order.'),'_blank')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50">
        <div class="text-xs font-semibold text-stone-900">Help & Reports (WhatsApp)</div>
        <span class="text-stone-400 text-sm">›</span>
      </button>
    </div>`;

  const orders = state.orders.length ? state.orders.map(o => `
    <div class="bg-stone-50 rounded-xl p-3 border border-stone-200/70 space-y-1.5">
      <div class="flex justify-between text-xs font-bold"><span>${esc(o.id)}</span><span>${formatRp(o.total)}</span></div>
      <p class="text-[11px] text-stone-600">${esc(o.items)}</p>
      ${o.promoCode ? `<span class="inline-block px-2 py-0.5 rounded bg-emerald-100 text-forest text-[10px] font-bold">Code: ${esc(o.promoCode)}</span>` : ''}
      ${o.address ? `<p class="text-[11px] text-stone-500">📍 ${esc(o.recipientName)} — ${esc(o.address)}</p>` : ''}
      <div class="flex justify-between pt-1 text-[11px]">
        <span class="text-stone-400">${esc(o.courier)} • ${esc(o.payment)}</span>
        <button onclick="window.open(buildWhatsAppUrl(state.orders.find(x=>x.id==='${esc(o.id)}')),'_blank')" class="text-forest font-semibold">Send via WhatsApp →</button>
      </div>
    </div>`).join('') : '<p class="text-xs text-stone-400 py-4 text-center">No orders placed yet.</p>';

  el.innerHTML = `${profileHeader}${menuCard}
    <div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3 shadow-sm">
      <div class="text-[11px] font-bold uppercase text-stone-700">Recent Activities & Orders</div>
      ${orders}
    </div>
    <p class="text-center text-[11px] text-stone-400 pt-1">Baduy Forest Honey • App Version 2.0</p>`;

  if (!state.user) renderGoogleButton();
}

function showToast(msg) {
  let t = document.getElementById('bf-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'bf-toast';
    t.className = 'fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-medium shadow-lg transition-opacity pointer-events-none text-center max-w-xs';
    document.body.appendChild(t);
  }
  t.textContent = msg; t.style.opacity = '1';
  clearTimeout(window._bfT); window._bfT = setTimeout(() => { t.style.opacity = '0'; }, 2400);
}

function initApp() {
  loadGoogleScript();
  document.getElementById('search-input')?.addEventListener('input', e => { state.search = e.target.value; renderShop(); });
  document.querySelectorAll('.filter-pill').forEach(btn => btn.addEventListener('click', () => {
    state.filter = btn.dataset.filter;
    document.querySelectorAll('.filter-pill').forEach(b => {
      const on = b.dataset.filter === state.filter;
      b.classList.toggle('bg-forest', on); b.classList.toggle('text-white', on);
      b.classList.toggle('bg-white', !on); b.classList.toggle('text-stone-700', !on);
    });
    renderShop();
  }));
  updateBagBadge();
  renderShop();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
else initApp();
// END OF FILE
