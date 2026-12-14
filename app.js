// Baduy Forest Honey — Storefront & PWA App (v8)

const WHATSAPP_NUMBER = '6281321615334';

const PROMO_CODES = {
  BADUYFH10: {
    code: 'BADUYFH10',
    tierId: 'rimba',
    label: 'Rimba Starter',
    discount: 10,
    freeShipping: false
  },
  REDBLACK15: {
    code: 'REDBLACK15',
    tierId: 'guardian',
    label: 'Forest Guardian',
    discount: 15,
    freeShipping: true
  },
  FORESTRED15: {
    code: 'FORESTRED15',
    tierId: 'guardian',
    label: 'Forest Guardian',
    discount: 15,
    freeShipping: true
  },
  RUBFH20: {
    code: 'RUBFH20',
    tierId: 'royal',
    label: 'Royal Patron VIP',
    discount: 20,
    freeShipping: true
  }
};

const PRODUCTS = [
  {
    id: 'r140',
    name: 'Red Honey 140g',
    flavor: 'Red',
    packaging: 'Glass',
    weight: '140g',
    nectar: 'Wild Duku & Durian Nectar',
    price: 40000,
    image: 'r140.jpg',
    desc: 'Travel-sized 140g raw wild-harvested Red Honey in a burlap-topped glass jar. Sweet, floral, and smooth for daily wellness.'
  },
  {
    id: 'b140',
    name: 'Black Honey 140g',
    flavor: 'Black',
    packaging: 'Glass',
    weight: '140g',
    nectar: 'Kiara & Mahogany Nectar',
    price: 45000,
    image: 'b140.jpg',
    desc: 'Travel-sized 140g rich, bittersweet dark forest honey in a rustic burlap-topped glass jar. Ideal for daily immunity.'
  },
  {
    id: 'r280',
    name: 'Red Honey 280g',
    flavor: 'Red',
    packaging: 'Glass',
    weight: '280g',
    nectar: 'Wild Duku & Durian Nectar',
    price: 75000,
    image: 'r280.jpg',
    desc: 'Our signature 280g burlap-topped glass jar of raw Baduy Red Honey. Light amber hue with delicate forest blossom notes.'
  },
  {
    id: 'b280',
    name: 'Black Honey 280g',
    flavor: 'Black',
    packaging: 'Glass',
    weight: '280g',
    nectar: 'Kiara & Mahogany Nectar',
    price: 85000,
    image: 'b280.jpg',
    desc: 'Our signature 280g burlap-topped glass jar of raw Baduy Black Honey. Deep, bold, and rich in natural antioxidants.'
  },
  {
    id: 'r460',
    name: 'Red Honey 460g',
    flavor: 'Red',
    packaging: 'Glass',
    weight: '460g',
    nectar: 'Wild Duku & Durian Nectar',
    price: 100000,
    image: 'r460.jpg',
    desc: 'Medium 460g tall glass bottle wrapped in hand-knotted jute netting. Raw, unfiltered Red Honey harvested from the Baduy forest.'
  },
  {
    id: 'b460',
    name: 'Black Honey 460g',
    flavor: 'Black',
    packaging: 'Glass',
    weight: '460g',
    nectar: 'Kiara & Mahogany Nectar',
    price: 125000,
    image: 'b460.jpg',
    desc: 'Medium 460g tall glass bottle wrapped in hand-knotted jute netting. Full-bodied bittersweet Baduy Black Honey.'
  },
  {
    id: 'r600',
    name: 'Red Honey 600g',
    flavor: 'Red',
    packaging: 'PET',
    weight: '600g',
    nectar: 'Wild Duku & Durian Nectar',
    price: 120000,
    image: 'r600.jpg',
    desc: 'Family-friendly 600g food-grade PET bottle of pure raw Red Honey. Lightweight and shatter-resistant for everyday kitchen use.'
  },
  {
    id: 'b600',
    name: 'Black Honey 600g',
    flavor: 'Black',
    packaging: 'PET',
    weight: '600g',
    nectar: 'Kiara & Mahogany Nectar',
    price: 145000,
    image: 'b600.jpg',
    desc: 'Family-friendly 600g food-grade PET bottle of pure raw Black Honey. Shatter-resistant packaging for convenient daily pours.'
  },
  {
    id: 'r900',
    name: 'Red Honey 900g',
    flavor: 'Red',
    packaging: 'Glass',
    weight: '900g',
    nectar: 'Wild Duku & Durian Nectar',
    price: 180000,
    image: 'r900.jpg',
    desc: 'Large 900g collector glass bottle in hand-woven jute netting. Generous reserve of raw, wild-harvested Baduy Red Honey.'
  },
  {
    id: 'b900',
    name: 'Black Honey 900g',
    flavor: 'Black',
    packaging: 'Glass',
    weight: '900g',
    nectar: 'Kiara & Mahogany Nectar',
    price: 220000,
    image: 'b900.jpg',
    desc: 'Large 900g collector glass bottle in hand-woven jute netting. Pure, unheated Baduy Black Honey from deep forest canopies.'
  },
  {
    id: 'r1300',
    name: 'Red Honey 1300g',
    flavor: 'Red',
    packaging: 'PET',
    weight: '1300g',
    nectar: 'Wild Duku & Durian Nectar',
    price: 260000,
    image: 'r1300.jpg',
    desc: 'Extra-large 1300g family reserve PET bottle of raw Red Honey. Best value per gram for regular honey households.'
  },
  {
    id: 'b1300',
    name: 'Black Honey 1300g',
    flavor: 'Black',
    packaging: 'PET',
    weight: '1300g',
    nectar: 'Kiara & Mahogany Nectar',
    price: 315000,
    image: 'b1300.jpg',
    desc: 'Extra-large 1300g family reserve PET bottle of raw Black Honey. Maximum value for daily wellness routines.'
  }
];

const HAMPERS = [
  {
    id: 'h-red',
    name: 'Single Red Honey Box',
    badge: 'Gift Ready',
    price: 110000,
    images: ['h-red.jpg'],
    desc: '1× Red Small 280g glass jar paired with a natural wooden honey dipper in a custom-fitted kraft-lined rigid gift box.'
  },
  {
    id: 'h-black',
    name: 'Single Black Honey Box',
    badge: 'Gift Ready',
    price: 125000,
    images: ['h-black.jpg'],
    desc: '1× Black Small 280g glass jar paired with a natural wooden honey dipper in a custom-fitted kraft-lined rigid gift box.'
  },
  {
    id: 'h-duo-classic',
    name: 'Matte Black Duo Box',
    badge: 'Best Seller',
    price: 170000,
    images: ['h-duo-classic.jpg'],
    desc: '1× Red 280g + 1× Black 280g glass jars, wooden honey dipper, and greeting card in a matte black rigid box with gold Baduy Forest Honey satin ribbon.'
  },
  {
    id: 'h-ivory',
    name: 'Ivory Ribbon Duo Box',
    badge: 'Signature Ribbon',
    price: 199000,
    images: ['h-ivory-1.jpg', 'h-ivory-2.jpg'],
    desc: '1× Red 280g + 1× Black 280g glass jars and wooden honey dipper in an embossed ivory hardbox finished with a gold Baduy Forest Honey satin ribbon.'
  },
  {
    id: 'h-duo',
    name: 'Duo Beehive Ceramic Set',
    badge: 'Artisan Edition',
    price: 300000,
    images: ['h-duo.jpg'],
    desc: '1× Red 280g + 1× Black 280g glass jars, glazed ceramic beehive honey pot, wooden spoon, and greeting card in a rigid gift box.'
  },
  {
    id: 'h-royal',
    name: 'The Grand Feast',
    badge: 'Family Sharing Edition',
    price: 2999000,
    images: ['h-royal.jpg', 'h-royal-1.jpg', 'h-royal-2.jpg'],
    desc: '3× Artisan Butter Cookies (Nastar, Almond, Kastengel), 2× Rare Wild Honey 280g (Black & Red Harvest), glass honey server jar with wooden dipper, and greeting card in a signature rigid box.'
  },
  {
    id: 'h-imperial',
    name: 'The Legacy Edition',
    badge: "Limited Collector's Series",
    price: 3999000,
    images: ['h-imperial.jpg', 'h-imperial-1.jpg'],
    desc: '2× Premium Smoked Glassware cups & saucers, 2× Rare Wild Honey 280g (Black & Red), 2× Artisan Butter Cookies (Kastengel & Nastar), glass honey server jar with wooden dipper, and signature rigid box.'
  }
];

const CLUB_TIERS = [
  {
    id: 'rimba',
    tier: 'TIER 1 • INVITE CODE',
    name: 'Rimba Starter',
    discount: 10,
    freeShipping: false,
    desc: '10% off all honey & hampers for registered welcome members.'
  },
  {
    id: 'guardian',
    tier: 'TIER 2 • INVITE CODE',
    name: 'Forest Guardian',
    discount: 15,
    freeShipping: true,
    popular: true,
    desc: '15% off storewide + Free Delivery on all couriers for repeat customers.'
  },
  {
    id: 'royal',
    tier: 'TIER 3 • VIP CODE',
    name: 'Royal Patron',
    discount: 20,
    freeShipping: true,
    desc: '20% off everything, free delivery & priority harvest reservations.'
  }
];

const COURIERS = [
  { id: 'jnt', name: 'J&T Express', eta: '1–2 Days', fee: 14000 },
  { id: 'jne', name: 'JNE Reguler', eta: '2–3 Days', fee: 15000 },
  { id: 'gosend', name: 'GoSend Instant', eta: 'Same Day (Bandung)', fee: 22000 },
  { id: 'shopee', name: 'Shopee Express', eta: '1–3 Days', fee: 12000 }
];

const PAYMENTS = [
  { id: 'bank', name: 'Bank Transfer (BCA / Mandiri)' },
  { id: 'qris', name: 'QRIS (All Banks & E-Wallets)' },
  { id: 'gopay', name: 'GoPay' },
  { id: 'dana', name: 'DANA' },
  { id: 'ovo', name: 'OVO' },
  { id: 'shopeepay', name: 'ShopeePay' }
];

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadCleanOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem('bf_orders') || '[]');
    if (!Array.isArray(saved)) return [];
    const valid = saved.filter(o => o && typeof o.total === 'number' && !Number.isNaN(o.total));
    if (valid.length !== saved.length) {
      localStorage.setItem('bf_orders', JSON.stringify(valid));
    }
    return valid;
  } catch {
    return [];
  }
}

function loadShipping() {
  try {
    const saved = JSON.parse(localStorage.getItem('bf_shipping') || 'null');
    if (saved && typeof saved === 'object') {
      return {
        name: saved.name || '',
        phone: saved.phone || '',
        address: saved.address || ''
      };
    }
  } catch {}
  return { name: '', phone: '', address: '' };
}

function loadSavedPromo() {
  // Remove legacy unverified discount key so visitors cannot get free 20% off
  localStorage.removeItem('bf_club');
  const saved = (localStorage.getItem('bf_promo') || '').trim().toUpperCase();
  return PROMO_CODES[saved] ? saved : null;
}

// State
let state = {
  tab: 'shop',
  filter: 'all',
  search: '',
  bag: JSON.parse(localStorage.getItem('bf_bag') || '[]'),
  promoCode: loadSavedPromo(),
  user: JSON.parse(localStorage.getItem('bf_user') || 'null'),
  orders: loadCleanOrders(),
  shipping: loadShipping(),
  courier: 'jnt',
  payment: 'bank',
  customBox: {
    style: 'black',
    jar1: 'Red Honey 280g',
    jar2: 'Black Honey 280g',
    note: ''
  }
};

function formatRp(num) {
  const safe = Number(num);
  return 'Rp ' + (Number.isFinite(safe) ? Math.round(safe) : 0).toLocaleString('id-ID');
}

function saveState() {
  localStorage.setItem('bf_bag', JSON.stringify(state.bag));
  if (state.promoCode && PROMO_CODES[state.promoCode]) {
    localStorage.setItem('bf_promo', state.promoCode);
  } else {
    localStorage.removeItem('bf_promo');
  }
  if (state.user) localStorage.setItem('bf_user', JSON.stringify(state.user));
  else localStorage.removeItem('bf_user');
  localStorage.setItem('bf_orders', JSON.stringify(state.orders));
  localStorage.setItem('bf_shipping', JSON.stringify(state.shipping));
}

function updateShipping(field, value) {
  state.shipping[field] = value;
  localStorage.setItem('bf_shipping', JSON.stringify(state.shipping));
}

function getActivePromo() {
  return state.promoCode ? PROMO_CODES[state.promoCode] || null : null;
}

function applyPromoCode(rawCode, source = 'club') {
  const clean = String(rawCode || '').trim().toUpperCase();
  if (!clean) {
    showToast('Please enter a promo code');
    return;
  }
  const promo = PROMO_CODES[clean];
  if (!promo) {
    showToast('Invalid or expired promo code');
    return;
  }
  state.promoCode = promo.code;
  saveState();
  if (source === 'bag') renderBagModal();
  if (state.tab === 'club') renderClub();
  showToast(`Code ${promo.code} applied (${promo.discount}% OFF)!`);
}

function removePromoCode(source = 'club') {
  state.promoCode = null;
  saveState();
  if (source === 'bag') renderBagModal();
  if (state.tab === 'club') renderClub();
  showToast('Promo code removed');
}

function requestMemberCodeWhatsApp() {
  const msg = 'Hello Baduy Forest Honey! I would like to ask how to get a member promo code for Apiary Club.';
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

function updateBagBadge() {
  const count = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById('bag-count');
  if (el) el.textContent = count;
}

// Build WhatsApp Order URL
function buildWhatsAppUrl(order) {
  const recipientLine = order.recipientName
    ? `*Recipient:* ${order.recipientName}${order.recipientPhone ? ` (${order.recipientPhone})` : ''}`
    : order.customer
    ? `*Customer:* ${order.customer}`
    : null;

  const lines = [
    'Hello Baduy Forest Honey! I would like to confirm my order:',
    '',
    `*Order ID:* ${order.id}`,
    recipientLine,
    order.address ? `*Delivery Address:* ${order.address}` : null,
    `*Items:* ${order.items}`,
    order.promoCode ? `*Promo Code:* ${order.promoCode}` : null,
    order.discountText ? `*Discount:* ${order.discountText}` : null,
    `*Courier:* ${order.courier} (${order.shippingText || 'Standard'})`,
    `*Payment Method:* ${order.payment}`,
    `*Total:* *${formatRp(order.total)}*`,
    '',
    'Please share your official payment details to complete this order. Thank you!'
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function sendOrderWhatsApp(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  window.open(buildWhatsAppUrl(order), '_blank');
}

// Navigation
function switchTab(tab) {
  state.tab = tab;
  ['shop', 'hampers', 'club', 'account'].forEach(t => {
    const view = document.getElementById(`view-${t}`);
    if (view) view.classList.toggle('hidden', t !== tab);
  });
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle('text-forest', active);
    btn.classList.toggle('font-semibold', active);
    btn.classList.toggle('text-stone-400', !active);
  });
  if (tab === 'shop') renderShop();
  if (tab === 'hampers') renderHampers();
  if (tab === 'club') renderClub();
  if (tab === 'account') renderAccount();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Shop Rendering
function renderShop() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  const q = state.search.trim().toLowerCase();
  const filtered = PRODUCTS.filter(p => {
    const matchFilter =
      state.filter === 'all' ||
      (state.filter === 'black' && p.flavor === 'Black') ||
      (state.filter === 'red' && p.flavor === 'Red') ||
      (state.filter === 'glass' && p.packaging === 'Glass');
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.nectar.toLowerCase().includes(q) ||
      p.weight.toLowerCase().includes(q) ||
      p.packaging.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="col-span-2 text-center py-12 text-stone-400 text-sm">
        No honey matched "${escapeHtml(state.search)}". Try searching "Red", "Black", or "280g".
      </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      p => `
    <div class="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden flex flex-col justify-between transition active:scale-[0.99]">
      <div onclick="openProductModal('${p.id}')" class="cursor-pointer">
        <div class="relative aspect-[4/5] w-full bg-stone-900 overflow-hidden">
          <img src="${p.image}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover object-top" />
          <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white ${
            p.flavor === 'Red' ? 'bg-amber-800/90' : 'bg-forest/90'
          } backdrop-blur-sm">${p.flavor}</span>
          <span class="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium text-white bg-stone-900/75 backdrop-blur-sm">${p.packaging}</span>
        </div>
        <div class="p-3 pb-2">
          <h3 class="font-serif text-[16px] font-semibold text-stone-900 leading-snug">${p.name}</h3>
          <p class="text-[11px] text-stone-500 mt-0.5 line-clamp-1">${p.nectar}</p>
        </div>
      </div>
      <div class="px-3 pb-3 pt-1 flex items-center justify-between">
        <span class="font-semibold text-[14px] text-stone-900">${formatRp(p.price)}</span>
        <button onclick="addToBag('${p.id}', 'product')" aria-label="Add ${p.name}"
          class="w-9 h-9 rounded-full bg-forest text-white flex items-center justify-center shadow-sm active:scale-90 transition">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 5v14m-7-7h14"/>
          </svg>
        </button>
      </div>
    </div>`
    )
    .join('');
}

// Hampers Rendering
function renderHampers() {
  const container = document.getElementById('hampers-list');
  if (!container) return;

  const customPrice = state.customBox.style === 'ivory' ? 199000 : 170000;
  const customImg = state.customBox.style === 'ivory' ? 'h-ivory-1.jpg' : 'h-duo-classic.jpg';

  container.innerHTML =
    HAMPERS.map(
      h => `
    <div class="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
      <div onclick="openHamperModal('${h.id}', 0)" class="cursor-pointer">
        <div class="relative aspect-[4/3] w-full bg-stone-900 overflow-hidden">
          <img src="${h.images[0]}" alt="${h.name}" loading="lazy" class="w-full h-full object-cover" />
          <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-forest shadow-sm">
            ${h.badge}
          </span>
          ${
            h.images.length > 1
              ? `<span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-stone-900/80 text-white backdrop-blur-sm">
                  ${h.images.length} photos • Tap to view
                </span>`
              : ''
          }
        </div>
        <div class="p-4 pb-2">
          <h3 class="font-serif text-xl font-semibold text-stone-900">${h.name}</h3>
          <p class="text-xs text-stone-500 mt-1.5 leading-relaxed">${h.desc}</p>
        </div>
      </div>
      <div class="px-4 pb-4 pt-2 flex items-center justify-between">
        <span class="font-bold text-base text-stone-900">${formatRp(h.price)}</span>
        <button onclick="addToBag('${h.id}', 'hamper')"
          class="px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold tracking-wide active:scale-95 transition">
          Add to Bag
        </button>
      </div>
    </div>`
    ).join('') +
    `
    <!-- Custom Duo Box Builder -->
    <div class="bg-white rounded-2xl border-2 border-forest/25 shadow-sm overflow-hidden mt-2">
      <div class="relative aspect-[16/10] w-full bg-stone-900 overflow-hidden">
        <img src="${customImg}" alt="Custom Duo Box" class="w-full h-full object-cover" />
        <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-forest text-white shadow-sm">
          Custom Gift Builder
        </span>
      </div>
      <div class="p-4 space-y-3.5">
        <div>
          <h3 class="font-serif text-xl font-semibold text-stone-900">Build Your Custom Duo Box</h3>
          <p class="text-xs text-stone-500 mt-1">Choose your rigid gift box finish, two 280g glass jars, and a personal greeting card message.</p>
        </div>

        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1.5">1. Box Style</label>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="setCustomBox('style', 'black')"
              class="p-2.5 rounded-xl border text-left transition ${
                state.customBox.style === 'black'
                  ? 'border-forest bg-forest/5 text-forest font-semibold'
                  : 'border-stone-200 text-stone-600'
              }">
              <div class="text-xs">Matte Black Ribbon</div>
              <div class="text-[11px] opacity-80 mt-0.5">Rp 170.000</div>
            </button>
            <button type="button" onclick="setCustomBox('style', 'ivory')"
              class="p-2.5 rounded-xl border text-left transition ${
                state.customBox.style === 'ivory'
                  ? 'border-forest bg-forest/5 text-forest font-semibold'
                  : 'border-stone-200 text-stone-600'
              }">
              <div class="text-xs">Embossed Ivory Ribbon</div>
              <div class="text-[11px] opacity-80 mt-0.5">Rp 199.000</div>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">2. Left Jar (280g)</label>
            <select onchange="setCustomBox('jar1', this.value)"
              class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-800">
              <option value="Red Honey 280g" ${state.customBox.jar1 === 'Red Honey 280g' ? 'selected' : ''}>Red Honey 280g</option>
              <option value="Black Honey 280g" ${state.customBox.jar1 === 'Black Honey 280g' ? 'selected' : ''}>Black Honey 280g</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">3. Right Jar (280g)</label>
            <select onchange="setCustomBox('jar2', this.value)"
              class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-800">
              <option value="Black Honey 280g" ${state.customBox.jar2 === 'Black Honey 280g' ? 'selected' : ''}>Black Honey 280g</option>
              <option value="Red Honey 280g" ${state.customBox.jar2 === 'Red Honey 280g' ? 'selected' : ''}>Red Honey 280g</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">4. Greeting Card Note (Optional)</label>
          <input type="text" value="${escapeHtml(state.customBox.note)}" oninput="state.customBox.note = this.value"
            placeholder="e.g., Warmest wishes for Eid / Corporate Gift..."
            class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-800" />
        </div>

      <div class="pt-1 flex items-center justify-between">
          <span class="font-bold text-base text-stone-900">${formatRp(customPrice)}</span>
          <button onclick="addCustomBoxToBag()"
            class="px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold tracking-wide active:scale-95 transition">
            Add Custom Box
          </button>
        </div>
      </div>
    </div>`;

  function setCustomBox(key, val) {
  state.customBox[key] = val;
  renderHampers();
}

function addCustomBoxToBag() {
  const isIvory = state.customBox.style === 'ivory';
  const price = isIvory ? 199000 : 170000;
  const boxLabel = isIvory ? 'Embossed Ivory Duo Box' : 'Matte Black Duo Box';
  const noteClean = state.customBox.note.trim();
  const noteSuffix = noteClean ? ` • Note: "${noteClean}"` : '';
  const customId = `custom-${state.customBox.style}-${state.customBox.jar1}-${state.customBox.jar2}-${noteClean}`;

  const existing = state.bag.find(i => i.id === customId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      id: customId,
      name: `${boxLabel} (${state.customBox.jar1} + ${state.customBox.jar2})${noteSuffix}`,
      price,
      image: isIvory ? 'h-ivory-1.jpg' : 'h-duo-classic.jpg',
      qty: 1
    });
  }
  saveState();
  updateBagBadge();
  showToast('Custom Duo Box added to bag');
}

// Modals (Product & Hamper with Multi-Angle Switcher)
function openProductModal(id) {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;

  const modal = document.getElementById('detail-modal');
  const body = document.getElementById('detail-modal-body');
  if (!modal || !body) return;

  body.innerHTML = `
    <div class="relative aspect-[4/5] max-h-80 w-full bg-stone-900 rounded-2xl overflow-hidden">
      <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover object-top" />
      <button onclick="closeDetailModal()" aria-label="Close"
        class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-stone-800 flex items-center justify-center shadow">
        ✕
      </button>
    </div>
    <div class="pt-4">
      <div class="flex items-center gap-2 text-xs">
        <span class="px-2.5 py-0.5 rounded-full font-semibold ${
          p.flavor === 'Red' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-forest'
        }">${p.flavor} Honey</span>
        <span class="text-stone-500">${p.packaging} • ${p.weight}</span>
      </div>
      <h2 class="font-serif text-2xl font-semibold text-stone-900 mt-2">${p.name}</h2>
      <p class="text-xs font-medium text-stone-600 mt-0.5">${p.nectar}</p>
      <p class="text-sm text-stone-500 mt-2.5 leading-relaxed">${p.desc}</p>
      <div class="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between">
        <span class="text-xl font-bold text-stone-900">${formatRp(p.price)}</span>
        <button onclick="addToBag('${p.id}', 'product'); closeDetailModal();"
          class="px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold active:scale-95 transition">
          Add to Bag
        </button>
      </div>
    </div>`;
  modal.classList.remove('hidden');
}

function openHamperModal(id, imgIndex = 0) {
  const h = HAMPERS.find(item => item.id === id);
  if (!h) return;

  const modal = document.getElementById('detail-modal');
  const body = document.getElementById('detail-modal-body');
  if (!modal || !body) return;

  const currentImg = h.images[imgIndex] || h.images[0];
  const thumbsHtml =
    h.images.length > 1
      ? `<div class="flex gap-2 mt-3">
          ${h.images
            .map(
              (src, idx) => `
            <button onclick="openHamperModal('${h.id}', ${idx})"
              class="w-16 h-16 rounded-xl overflow-hidden border-2 transition ${
                idx === imgIndex ? 'border-forest scale-105' : 'border-transparent opacity-65'
              }">
              <img src="${src}" alt="Angle ${idx + 1}" class="w-full h-full object-cover" />
            </button>`
            )
            .join('')}
        </div>`
      : '';

body.innerHTML = `
    <div class="relative aspect-[4/3] w-full bg-stone-900 rounded-2xl overflow-hidden">
      <img src="${currentImg}" alt="${h.name}" class="w-full h-full object-cover" />
      <button onclick="closeDetailModal()" aria-label="Close"
        class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-stone-800 flex items-center justify-center shadow">
        ✕
      </button>
    </div>
    ${thumbsHtml}
    <div class="pt-4">
      <span class="inline-block px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-forest">
        ${h.badge}
      </span>
      <h2 class="font-serif text-2xl font-semibold text-stone-900 mt-2">${h.name}</h2>
      <p class="text-sm text-stone-500 mt-2 leading-relaxed">${h.desc}</p>
      <div class="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between">
        <span class="text-xl font-bold text-stone-900">${formatRp(h.price)}</span>
        <button onclick="addToBag('${h.id}', 'hamper'); closeDetailModal();"
          class="px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold active:scale-95 transition">
          Add to Bag
        </button>
      </div>
    </div>`;
  modal.classList.remove('hidden');
}

function closeDetailModal() {
  const modal = document.getElementById('detail-modal');
  if (modal) modal.classList.add('hidden');
}

// Bag & Checkout
function addToBag(id, type) {
  const source = type === 'hamper' ? HAMPERS : PRODUCTS;
  const item = source.find(i => i.id === id);
  if (!item) return;

  const existing = state.bag.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.images ? item.images[0] : item.image,
      qty: 1
    });
  }
  saveState();
  updateBagBadge();
  showToast(`${item.name} added to bag`);
}

function updateQty(idx, delta) {
  if (idx < 0 || idx >= state.bag.length) return;
  state.bag[idx].qty += delta;
  if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
  saveState();
  updateBagBadge();
  renderBagModal();
}

function openBagModal() {
  if (!state.shipping.name && state.user && state.user.name && state.user.name !== 'Baduy Forest Customer') {
    state.shipping.name = state.user.name;
  }
  if (!state.shipping.phone && state.user && state.user.contact && state.user.contact.startsWith('+62')) {
    state.shipping.phone = state.user.contact;
  }
  renderBagModal();
  const modal = document.getElementById('bag-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeBagModal() {
  const modal = document.getElementById('bag-modal');
  if (modal) modal.classList.add('hidden');
}

function renderBagModal() {
  const body = document.getElementById('bag-modal-body');
  if (!body) return;

  if (!state.bag.length) {
    body.innerHTML = `
      <div class="text-center py-12">
        <p class="font-serif text-lg text-stone-700">Your bag is empty</p>
        <p class="text-xs text-stone-400 mt-1">Explore raw Baduy forest honey jars or satin-ribbon hampers.</p>
        <button onclick="closeBagModal()" class="mt-4 px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold">
          Browse Catalog
        </button>
      </div>`;
    return;
  }

  const subtotal = state.bag.reduce((sum, i) => sum + i.price * i.qty, 0);
  const promo = getActivePromo();
  const discount = promo ? Math.round(subtotal * (promo.discount / 100)) : 0;
  const courierObj = COURIERS.find(c => c.id === state.courier) || COURIERS[0];
  const shipping = promo && promo.freeShipping ? 0 : courierObj.fee;
  const total = subtotal - discount + shipping;

  const promoBoxHtml = promo
    ? `<div class="flex items-center justify-between bg-emerald-50 border border-forest/25 rounded-xl px-3 py-2">
        <div>
          <span class="text-[11px] font-bold text-forest">${promo.code} APPLIED</span>
          <span class="text-[11px] text-stone-600 ml-1.5">(${promo.discount}% OFF${promo.freeShipping ? ' + Free Delivery' : ''})</span>
        </div>
        <button type="button" onclick="removePromoCode('bag')" class="text-xs font-bold text-stone-500 px-1.5">✕</button>
      </div>`
    : `<div class="flex gap-2">
        <input id="bag-promo-input" type="text" placeholder="Have a promo code?"
          class="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs uppercase text-stone-800 focus:outline-none focus:border-forest" />
        <button type="button" onclick="applyPromoCode(document.getElementById('bag-promo-input').value, 'bag')"
          class="px-4 py-2 rounded-xl bg-stone-800 text-white text-xs font-semibold active:scale-95 transition">
          Apply
        </button>
      </div>`;

  body.innerHTML = `
    <div class="space-y-3 max-h-44 overflow-y-auto pr-1">
      ${state.bag
        .map(
          (item, idx) => `
        <div class="flex items-center gap-3 bg-stone-50 p-2.5 rounded-xl border border-stone-200/70">
          <img src="${item.image}" alt="${item.name}" class="w-14 h-14 rounded-lg object-cover bg-stone-900 shrink-0" />
          <div class="flex-1 min-w-0">
            <h4 class="text-xs font-semibold text-stone-900 leading-snug line-clamp-2">${item.name}</h4>
            <p class="text-xs text-forest font-semibold mt-0.5">${formatRp(item.price)}</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="updateQty(${idx}, -1)" class="w-7 h-7 rounded-full bg-white border border-stone-200 text-xs font-bold">−</button>
            <span class="text-xs font-semibold w-5 text-center">${item.qty}</span>
            <button onclick="updateQty(${idx}, 1)" class="w-7 h-7 rounded-full bg-forest text-white text-xs font-bold">+</button>
          </div>
        </div>`
        )
        .join('')}
    </div>

    <div class="mt-3.5 pt-3 border-t border-stone-200 space-y-3">
      <!-- Recipient & Shipping Address -->
      <div class="bg-stone-50 rounded-xl p-3 border border-stone-200/80 space-y-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-forest">Recipient & Delivery Address</div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 mb-1">Recipient Name *</label>
            <input id="checkout-name" type="text" value="${escapeHtml(state.shipping.name)}"
              oninput="updateShipping('name', this.value)"
              placeholder="Full name"
              class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-stone-800 focus:outline-none focus:border-forest" />
          </div>
          <div>
            <label class="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 mb-1">WhatsApp / Phone</label>
            <input id="checkout-phone" type="tel" value="${escapeHtml(state.shipping.phone)}"
              oninput="updateShipping('phone', this.value)"
              placeholder="0812..."
              class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-stone-800 focus:outline-none focus:border-forest" />
          </div>
        </div>
        <div>
          <label class="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 mb-1">Full Address (Street, District, City, Postal Code) *</label>
          <textarea id="checkout-address" rows="2"
            oninput="updateShipping('address', this.value)"
            placeholder="e.g., Jl. Dago Asri No. 12, Coblong, Kota Bandung 40135"
            class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-stone-800 focus:outline-none focus:border-forest resize-none">${escapeHtml(state.shipping.address)}</textarea>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">Courier</label>
          <select onchange="state.courier = this.value; renderBagModal();"
            class="w-full rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs text-stone-800">
            ${COURIERS.map(
              c => `<option value="${c.id}" ${state.courier === c.id ? 'selected' : ''}>
                ${c.name} (${promo && promo.freeShipping ? 'FREE' : formatRp(c.fee)})
              </option>`
            ).join('')}
          </select>
        </div>

        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">Preferred Payment</label>
          <select onchange="state.payment = this.value"
            class="w-full rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs text-stone-800">
            ${PAYMENTS.map(
              p => `<option value="${p.id}" ${state.payment === p.id ? 'selected' : ''}>${p.name}</option>`
            ).join('')}
          </select>
        </div>
      </div>

      ${promoBoxHtml}

      <div class="bg-stone-50 rounded-xl p-3 space-y-1.5 text-xs">
        <div class="flex justify-between text-stone-600">
          <span>Subtotal</span>
          <span>${formatRp(subtotal)}</span>
        </div>
        ${
          promo
            ? `<div class="flex justify-between text-forest font-medium">
                <span>Promo (${promo.code} -${promo.discount}%)</span>
                <span>−${formatRp(discount)}</span>
              </div>`
            : ''
        }
        <div class="flex justify-between text-stone-600">
          <span>Delivery (${courierObj.name})</span>
          <span>${shipping === 0 ? 'FREE' : formatRp(shipping)}</span>
        </div>
        <div class="flex justify-between font-bold text-sm text-stone-900 pt-1.5 border-t border-stone-200">
          <span>Total</span>
          <span>${formatRp(total)}</span>
        </div>
      </div>

<!-- Privacy & Payment Assurance -->
      <div class="rounded-xl bg-amber-50/70 border border-amber-200/80 p-2.5 text-[11px] text-stone-600 leading-relaxed space-y-1">
        <p><strong class="text-stone-800">Safe Payment:</strong> No card or PIN details are entered here. After tapping below, your order opens in our official WhatsApp (<span class="font-medium">0813-2161-5334</span>) to confirm transfer/QRIS details.</p>
        <p><strong class="text-stone-800">Privacy Protected:</strong> Your address stays on your device and is shared only via encrypted WhatsApp for shipping.</p>
      </div>

      <button onclick="placeOrder()"
        class="w-full py-3.5 rounded-full bg-forest text-white text-sm font-semibold shadow-md active:scale-95 transition">
        Place Order via WhatsApp • ${formatRp(total)}
      </button>
    </div>`;
}

  function placeOrder() {
  if (!state.bag.length) return;

  const recipientName = (state.shipping.name || '').trim();
  const recipientPhone = (state.shipping.phone || '').trim();
  const address = (state.shipping.address || '').trim();

  if (!recipientName) {
    showToast('Please enter recipient name');
    document.getElementById('checkout-name')?.focus();
    return;
  }
  if (!address) {
    showToast('Please enter full delivery address');
    document.getElementById('checkout-address')?.focus();
    return;
  }

  const subtotal = state.bag.reduce((sum, i) => sum + i.price * i.qty, 0);
  const promo = getActivePromo();
  const discount = promo ? Math.round(subtotal * (promo.discount / 100)) : 0;
  const courierObj = COURIERS.find(c => c.id === state.courier) || COURIERS[0];
  const paymentObj = PAYMENTS.find(p => p.id === state.payment) || PAYMENTS[0];
  const shipping = promo && promo.freeShipping ? 0 : courierObj.fee;
  const total = subtotal - discount + shipping;

  const order = {
    id: 'BF-' + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
    recipientName,
    recipientPhone,
    address,
    customer: state.user ? `${state.user.name} (${state.user.contact})` : '',
    items: state.bag.map(i => `${i.name} ×${i.qty}`).join(', '),
    promoCode: promo ? promo.code : '',
    discountText: promo ? `−${formatRp(discount)} (${promo.discount}% OFF)` : '',
    shippingText: shipping === 0 ? 'FREE' : formatRp(shipping),
    courier: courierObj.name,
    payment: paymentObj.name,
    total,
    status: 'Awaiting Confirmation'
  };

  state.orders.unshift(order);
  state.bag = [];
  saveState();
  updateBagBadge();
  closeBagModal();
  switchTab('account');
  showToast(`Order ${order.id} created — opening WhatsApp...`);
  window.open(buildWhatsAppUrl(order), '_blank');
}

// Apiary Club Rendering (Promo Code Locked)
function renderClub() {
  const container = document.getElementById('club-tiers');
  if (!container) return;

  const promo = getActivePromo();

  const codeCard = promo
    ? `<div class="bg-forest text-white rounded-2xl p-4 space-y-2.5 shadow-sm">
        <div class="flex items-center justify-between">
          <div>
            <span class="text-[10px] uppercase tracking-widest text-emerald-200/80 font-bold">ACTIVE MEMBER CODE</span>
            <h3 class="font-serif text-2xl font-semibold">${promo.code} (${promo.discount}% OFF)</h3>
            <p class="text-xs text-emerald-100/85 mt-0.5">${promo.label}${promo.freeShipping ? ' • Free Courier Delivery' : ''}</p>
          </div>
          <button onclick="removePromoCode('club')" class="px-3.5 py-1.5 rounded-full bg-white/15 text-xs font-semibold">
            Remove
          </button>
        </div>
      </div>`
    : `<div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3 shadow-sm">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-widest text-forest">MEMBER PROMO CODE</span>
          <h3 class="font-serif text-xl font-semibold text-stone-900 mt-0.5">Unlock Your Apiary Club Tier</h3>
          <p class="text-xs text-stone-500 mt-1 leading-relaxed">Enter your personal member or campaign code below to apply storewide savings at checkout.</p>
        </div>
        <div class="flex gap-2">
          <input id="club-code-input" type="text" placeholder="Enter promo code..."
            class="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs uppercase font-semibold tracking-wider text-stone-900 focus:outline-none focus:border-forest" />
          <button onclick="applyPromoCode(document.getElementById('club-code-input').value, 'club')"
            class="px-5 py-2.5 rounded-xl bg-forest text-white text-xs font-semibold active:scale-95 transition">
            Unlock
          </button>
        </div>
        <button onclick="requestMemberCodeWhatsApp()"
          class="w-full py-2 rounded-xl bg-stone-50 border border-stone-200/80 text-[11px] font-semibold text-forest">
          Don't have a code? Request an invite on WhatsApp →
        </button>
      </div>`;

  container.innerHTML =
    codeCard +
    CLUB_TIERS.map(t => {
      const isUnlocked = promo && promo.tierId === t.id;
      return `
      <div class="bg-white rounded-2xl p-4 relative transition ${
        isUnlocked
          ? 'border-2 border-forest shadow-sm'
          : t.popular
          ? 'border border-forest/40'
          : 'border border-stone-200'
      }">
        ${
          t.popular
            ? `<span class="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-forest text-white text-[10px] font-bold tracking-wider">MOST POPULAR</span>`
            : ''
        }
        <div class="flex items-start justify-between">
          <div>
            <span class="text-[11px] font-semibold tracking-wider text-stone-400">${t.tier}</span>
            <h3 class="font-serif text-xl font-semibold text-stone-900 mt-0.5">${t.name}</h3>
          </div>
          <span class="text-lg font-bold text-forest">${t.discount}% OFF</span>
        </div>
        <p class="text-xs text-stone-500 mt-1.5">${t.desc}</p>
        <div class="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between text-[11px]">
          <span class="${isUnlocked ? 'text-forest font-bold' : 'text-stone-400 font-medium'}">
            ${isUnlocked ? `✓ Unlocked with ${promo.code}` : '🔒 Unlocked via Member Promo Code'}
          </span>
          ${t.freeShipping ? '<span class="text-forest font-semibold">+ Free Delivery</span>' : ''}
        </div>
      </div>`;
    }).join('');
}

  // Account Rendering
function renderAccount() {
  const container = document.getElementById('account-content');
  if (!container) return;

  const authCard = state.user
    ? `<div class="bg-white rounded-2xl border border-stone-200 p-4 flex items-center justify-between">
        <div>
          <span class="text-[11px] uppercase tracking-wider text-forest font-semibold">Saved Profile</span>
          <h3 class="font-serif text-lg font-semibold text-stone-900">${escapeHtml(state.user.name)}</h3>
          <p class="text-xs text-stone-500">${escapeHtml(state.user.contact)}</p>
        </div>
        <button onclick="signOutUser()" class="px-3.5 py-2 rounded-full border border-stone-200 text-xs font-medium text-stone-600">
          Clear
        </button>
      </div>`
    : `<div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-widest text-forest">FAST CHECKOUT PROFILE</span>
          <p class="text-xs text-stone-500 mt-0.5">Save your name & WhatsApp number on this device for quicker orders.</p>
        </div>
        <input id="login-name" type="text" placeholder="Full Name"
          class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs" />
        <div class="flex gap-2">
          <span class="px-3 py-2.5 rounded-xl bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-700">+62</span>
          <input id="login-phone" type="tel" placeholder="81234567890"
            class="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs" />
        </div>
        <button onclick="signInPhone()"
          class="w-full py-3 rounded-xl bg-forest text-white text-xs font-semibold active:scale-95 transition">
          Save Details
        </button>
      </div>`;

  const ordersHtml = state.orders.length
    ? state.orders
        .map(
          o => `
        <div class="bg-stone-50 rounded-xl p-3 border border-stone-200/70 space-y-1.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-stone-900">${escapeHtml(o.id)}</span>
            <span class="text-xs font-bold text-stone-900">${formatRp(o.total)}</span>
          </div>
          <p class="text-[11px] text-stone-600 leading-relaxed">${escapeHtml(o.items)}</p>
          ${
            o.promoCode
              ? `<span class="inline-block px-2 py-0.5 rounded bg-emerald-100 text-forest text-[10px] font-bold">Code: ${escapeHtml(o.promoCode)}</span>`
              : ''
          }
          ${
            o.address
              ? `<p class="text-[11px] text-stone-500 leading-snug">📍 ${escapeHtml(o.recipientName || '')}${
                  o.recipientPhone ? ` (${escapeHtml(o.recipientPhone)})` : ''
                } — ${escapeHtml(o.address)}</p>`
              : ''
          }
          <div class="flex items-center justify-between pt-1 text-[11px]">
            <span class="text-stone-400">${escapeHtml(o.courier)} • ${escapeHtml(o.payment)}</span>
            <button onclick="sendOrderWhatsApp('${escapeHtml(o.id)}')" class="text-forest font-semibold">
              Send via WhatsApp →
            </button>
          </div>
        </div>`
        )
        .join('')
    : `<p class="text-xs text-stone-400 py-4 text-center">No orders placed yet.</p>`;

  container.innerHTML = `
    ${authCard}
    <div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-[11px] font-bold uppercase tracking-wider text-stone-700">My Orders</span>
        <span class="text-[11px] text-stone-400">Tap to send via WhatsApp</span>
      </div>
      ${ordersHtml}
    </div>`;
}

  function signInPhone() {
  const name = (document.getElementById('login-name')?.value || '').trim();
  const phone = (document.getElementById('login-phone')?.value || '').trim();
  if (!name || !phone) {
    showToast('Please enter both your name and +62 number');
    return;
  }
  state.user = { name, contact: `+62 ${phone}` };
  if (!state.shipping.name) state.shipping.name = name;
  if (!state.shipping.phone) state.shipping.phone = `+62 ${phone}`;
  saveState();
  renderAccount();
  showToast('Details saved for fast checkout!');
}

function signOutUser() {
  state.user = null;
  saveState();
  renderAccount();
}

function showToast(msg) {
  let toast = document.getElementById('bf-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'bf-toast';
    toast.className =
      'fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-medium shadow-lg transition-opacity duration-200 pointer-events-none';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(window._bfToastTimer);
  window._bfToastTimer = setTimeout(() => {
    toast.style.opacity = '0';
  }, 2200);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      state.search = e.target.value;
      renderShop();
    });
  }

  document.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      document.querySelectorAll('.filter-pill').forEach(b => {
        const active = b.dataset.filter === state.filter;
        b.classList.toggle('bg-forest', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('bg-white', !active);
        b.classList.toggle('text-stone-700', !active);
      });
      renderShop();
    });
  });

  updateBagBadge();
  renderShop();
});
      
