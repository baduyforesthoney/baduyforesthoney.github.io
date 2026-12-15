// Baduy Forest Honey — Storefront, Pure-Code Card, Direct WhatsApp & Google Sheets Sync (v13.1)
const WHATSAPP_NUMBER = '6281321615334';
const GOOGLE_CLIENT_ID = '281180371848-b8q4n9if4es3dq7ot4tigpoautle8kfo.apps.googleusercontent.com';
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyTlsLBclfoD4OxAqa9_WS78mvDr9QH8hEt0hcPkGfz1EMw6JWblfe8V9MOiI0xnucU/exec';

const PROMO_CODES = {
  BADUYFH10: { code: 'BADUYFH10', tierId: 'rimba', label: 'Rimba Starter', discount: 10, freeShipping: false },
  REDBLACK15: { code: 'REDBLACK15', tierId: 'guardian', label: 'Forest Guardian', discount: 15, freeShipping: true },
  FORESTRED15: { code: 'FORESTRED15', tierId: 'guardian', label: 'Forest Guardian', discount: 15, freeShipping: true },
  RUBFH20: { code: 'RUBFH20', tierId: 'royal', label: 'Royal Patron VIP', discount: 20, freeShipping: true }
};

const PRODUCTS = [
  ['r140','Red Honey 140g','Red','Glass','140g','Wild Duku & Durian Nectar',40000,'Travel-sized 140g raw wild-harvested Red Honey in a burlap-topped glass jar.'],
  ['b140','Black Honey 140g','Black','Glass','140g','Kiara & Mahogany Nectar',45000,'Travel-sized 140g rich, bittersweet dark forest honey in a burlap-topped glass jar.'],
  ['r280','Red Honey 280g','Red','Glass','280g','Wild Duku & Durian Nectar',75000,'Signature 280g burlap-topped glass jar of raw Baduy Red Honey with delicate blossom notes.'],
  ['b280','Black Honey 280g','Black','Glass','280g','Kiara & Mahogany Nectar',85000,'Signature 280g burlap-topped glass jar of raw Baduy Black Honey, bold and antioxidant-rich.'],
  ['r460','Red Honey 460g','Red','Glass','460g','Wild Duku & Durian Nectar',100000,'Medium 460g tall glass bottle wrapped in hand-knotted jute netting. Raw, unfiltered Red Honey.'],
  ['b460','Black Honey 460g','Black','Glass','460g','Kiara & Mahogany Nectar',125000,'Medium 460g tall glass bottle wrapped in hand-knotted jute netting. Full-bodied Black Honey.'],
  ['r600','Red Honey 600g','Red','PET','600g','Wild Duku & Durian Nectar',120000,'Family-friendly 600g food-grade PET bottle of pure raw Red Honey. Lightweight and shatter-resistant.'],
  ['b600','Black Honey 600g','Black','PET','600g','Kiara & Mahogany Nectar',145000,'Family-friendly 600g food-grade PET bottle of pure raw Black Honey for daily wellness.'],
  ['r900','Red Honey 900g','Red','Glass','900g','Wild Duku & Durian Nectar',180000,'Large 900g collector glass bottle in hand-woven jute netting. Generous reserve of Red Honey.'],
  ['b900','Black Honey 900g','Black','Glass','900g','Kiara & Mahogany Nectar',220000,'Large 900g collector glass bottle in hand-woven jute netting. Pure unheated Black Honey.'],
  ['r1300','Red Honey 1300g','Red','PET','1300g','Wild Duku & Durian Nectar',260000,'Extra-large 1300g family reserve PET bottle of raw Red Honey. Best value per gram.'],
  ['b1300','Black Honey 1300g','Black','PET','1300g','Kiara & Mahogany Nectar',315000,'Extra-large 1300g family reserve PET bottle of raw Black Honey for regular households.']
].map(([id,name,flavor,packaging,weight,nectar,price,desc]) => ({id,name,flavor,packaging,weight,nectar,price,image:`${id}.jpg`,desc}));

const HAMPERS = [
  {id:'h-red',name:'Single Red Honey Box',badge:'Gift Ready',price:145000,images:['h-red.jpg'],desc:'1× Red Small 280g glass jar with a natural wooden honey dipper in a kraft-lined rigid gift box.'},
  {id:'h-black',name:'Single Black Honey Box',badge:'Gift Ready',price:175000,images:['h-black.jpg'],desc:'1× Black Small 280g glass jar with a natural wooden honey dipper in a kraft-lined rigid gift box.'},
  {id:'h-duo-classic',name:'Matte Black Duo Box',badge:'Best Seller',price:225000,images:['h-duo-classic.jpg'],desc:'1× Red 280g + 1× Black 280g glass jars, wooden dipper, and greeting card in a matte black rigid box with gold satin ribbon.'},
  {id:'h-ivory',name:'Ivory Ribbon Duo Box',badge:'Signature Ribbon',price:250000,images:['h-ivory-1.jpg','h-ivory-2.jpg'],desc:'1× Red 280g + 1× Black 280g glass jars and wooden dipper in an embossed ivory hardbox with gold Baduy Forest Honey ribbon.'},
  {id:'h-duo',name:'Duo Beehive Ceramic Set',badge:'Artisan Edition',price:350000,images:['h-duo.jpg'],desc:'1× Red 280g + 1× Black 280g glass jars, glazed ceramic beehive pot, wooden spoon, and greeting card in a rigid box.'},
  {id:'h-royal',name:'The Grand Feast',badge:'Family Sharing Edition',price:2299000,images:['h-royal.jpg','h-royal-1.jpg','h-royal-2.jpg'],desc:'3× Artisan Butter Cookies (Nastar, Almond, Kastengel), 2× Rare Wild Honey 280g, glass honey server jar with wooden dipper, and greeting card.'},
  {id:'h-imperial',name:'The Legacy Edition',badge:"Limited Collector's Series",price:3199000,images:['h-imperial.jpg','h-imperial-1.jpg'],desc:'2× Premium Smoked Glassware cups & saucers, 2× Rare Wild Honey 280g, 2× Artisan Butter Cookies, glass honey server jar & dipper.'}
];

const CLUB_TIERS = [
  {id:'rimba',tier:'TIER 1 • MEMBER WELCOME',name:'Rimba Starter',discount:10,freeShipping:false,desc:'10% off all honey & hampers unlocked when you join Apiary Club.'},
  {id:'guardian',tier:'TIER 2 • INVITE CODE',name:'Forest Guardian',discount:15,freeShipping:true,popular:true,desc:'15% off storewide + Free Delivery on all couriers.'},
  {id:'royal',tier:'TIER 3 • VIP CODE',name:'Royal Patron',discount:20,freeShipping:true,desc:'20% off everything, free delivery & priority harvest reservations.'}
];

const COURIERS = [
  {id:'jnt',name:'J&T Express',fee:14000},{id:'jne',name:'JNE Reguler',fee:15000},
  {id:'gosend',name:'GoSend Instant',fee:22000},{id:'shopee',name:'Shopee Express',fee:12000}
];
const PAYMENTS = ['Bank Transfer (BCA / Mandiri)','QRIS (All Banks & E-Wallets)','GoPay','DANA','OVO','ShopeePay'];

const esc = s => String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const formatRp = n => 'Rp ' + (Number.isFinite(Number(n)) ? Math.round(Number(n)) : 0).toLocaleString('id-ID');
const loadJson = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)||'null') ?? fb; } catch { return fb; } };
const isCloudEnabled = () => Boolean(APPS_SCRIPT_URL && /^https:\/\//i.test(APPS_SCRIPT_URL.trim()));

function normalizePhone(p) {
  let d = String(p || '').replace(/\D/g, '');
  if (d.startsWith('0')) d = '62' + d.slice(1);
  else if (d.startsWith('8')) d = '62' + d;
  return d;
}

function openOfficialWhatsApp(msg) {
  window.location.href = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`;
}

localStorage.removeItem('bf_club');
const savedPromo = (localStorage.getItem('bf_promo')||'').trim().toUpperCase();
const legacyUser = loadJson('bf_user', null);
const legacyShip = loadJson('bf_shipping', {});

let state = {
  tab:'shop', filter:'all', search:'', syncing: false, lastSyncedAt: localStorage.getItem('bf_last_sync') || '',
  bag: loadJson('bf_bag', []),
  promoCode: PROMO_CODES[savedPromo] ? savedPromo : null,
  profile: Object.assign({
    firstName: legacyUser?.name ? legacyUser.name.split(' ')[0] : '',
    lastName: legacyUser?.name ? legacyUser.name.split(' ').slice(1).join(' ') : '',
    email: legacyUser?.email || '', phone: legacyShip?.phone || '', address: legacyShip?.address || '',
    avatar: legacyUser?.picture || '', googleVerified: Boolean(legacyUser?.email)
  }, loadJson('bf_profile', {})),
  member: loadJson('bf_member', null),
  orders: loadJson('bf_orders', []).filter(o => o && typeof o.total === 'number' && !Number.isNaN(o.total)),
  courier:'jnt', payment: PAYMENTS[0],
  customBox: {style:'black',jar1:'Red Honey 280g',jar2:'Black Honey 280g',note:''},
  recycle: {g900:0,g460:0,g280:0,pet:0,reward:'Red Honey 140g',photos:[],files:[]}
};

const getFullName = () => `${state.profile.firstName||''} ${state.profile.lastName||''}`.trim() || 'Baduy Forest Member';
const generateMemberNo = () => `BFH-${Math.floor(1000+Math.random()*9000)}-${Math.floor(1000+Math.random()*9000)}`;
const getActivePromo = () => (state.promoCode ? PROMO_CODES[state.promoCode] || null : null);

function saveState() {
  localStorage.setItem('bf_bag', JSON.stringify(state.bag));
  state.promoCode ? localStorage.setItem('bf_promo', state.promoCode) : localStorage.removeItem('bf_promo');
  localStorage.setItem('bf_profile', JSON.stringify(state.profile));
  state.member ? localStorage.setItem('bf_member', JSON.stringify(state.member)) : localStorage.removeItem('bf_member');
  localStorage.setItem('bf_orders', JSON.stringify(state.orders));
}

// --- Google Sheets Cloud Sync Engine ---
async function pushToCloud(payload) {
  if (!isCloudEnabled()) return false;
  try {
    const res = await fetch(APPS_SCRIPT_URL.trim(), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data?.ok) {
      state.lastSyncedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      localStorage.setItem('bf_last_sync', state.lastSyncedAt);
      return true;
    }
  } catch (e) { console.warn('Cloud push error:', e); }
  return false;
}

function syncProfileToCloud() {
  if (!isCloudEnabled()) return;
  if (!state.profile.email && !state.profile.phone && !state.member?.cardNo) return;
  pushToCloud({
    action: 'upsertMember',
    profile: state.profile,
    member: state.member,
    promoCode: state.promoCode || ''
  });
}

async function syncFromCloud({ manual = false, lookupKey = '' } = {}) {
  if (!isCloudEnabled()) {
    if (manual) showToast('Add your Google Apps Script URL in app.js first');
    return;
  }
  const cleanLookup = String(lookupKey || '').trim();
  let email = state.profile.email || '';
  let phone = state.profile.phone || '';
  let cardNo = state.member?.cardNo || '';

  if (cleanLookup) {
    if (cleanLookup.includes('@')) email = cleanLookup.toLowerCase();
    else if (cleanLookup.toUpperCase().startsWith('BFH-')) cardNo = cleanLookup.toUpperCase();
    else phone = cleanLookup;
  }

  if (!email && !phone && !cardNo) {
    if (manual) showToast('Sign in with Google or enter WhatsApp / Card No. to sync');
    return;
  }

  state.syncing = true;
  if (state.tab === 'account') renderAccount();

  try {
    const qs = new URLSearchParams({ action: 'sync', email, phone: normalizePhone(phone), cardNo });
    const res = await fetch(`${APPS_SCRIPT_URL.trim()}?${qs.toString()}`);
    const data = await res.json();

    if (data?.ok) {
      let restoredSomething = false;

      if (data.member) {
        const m = data.member;
        if (!state.profile.firstName && m.firstName) state.profile.firstName = m.firstName;
        if (!state.profile.lastName && m.lastName) state.profile.lastName = m.lastName;
        if (!state.profile.email && m.email) state.profile.email = m.email;
        if (!state.profile.phone && m.phone) state.profile.phone = m.phone;
        if (!state.profile.address && m.address) state.profile.address = m.address;
        if (!state.profile.avatar && m.avatar) state.profile.avatar = m.avatar;
        if (!state.member && m.cardNo) {
          state.member = { cardNo: m.cardNo, joinedDate: m.joinedDate || 'Member' };
        }
        if (!state.promoCode && m.promoCode && PROMO_CODES[m.promoCode]) {
          state.promoCode = m.promoCode;
        }
        restoredSomething = true;
      }

      if (Array.isArray(data.orders) && data.orders.length) {
        const localMap = new Map(state.orders.map(o => [o.id, o]));
        data.orders.forEach(co => {
          const ex = localMap.get(co.id);
          if (ex) {
            if (co.status === 'otw' || co.resi) {
              ex.status = co.status || ex.status;
              if (co.resi) ex.resi = co.resi;
            }
          } else {
            localMap.set(co.id, co);
            restoredSomething = true;
          }
        });
        state.orders = Array.from(localMap.values());
      }

      saveState();
      syncProfileToCloud();
      state.lastSyncedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      localStorage.setItem('bf_last_sync', state.lastSyncedAt);

      if (manual) {
        showToast(restoredSomething || data.member ? 'Synced with Google Sheets!' : 'Account connected & backed up to Google Sheets');
      }
    } else if (manual) {
      showToast('Could not reach Google Sheets. Check Web App deployment.');
    }
  } catch (err) {
    if (manual) showToast('Sync failed — check internet or Apps Script URL');
  } finally {
    state.syncing = false;
    if (state.tab === 'club') renderClub();
    if (state.tab === 'account') renderAccount();
  }
}

function loadGoogleScript() {
  if (document.getElementById('google-gis')) return;
  const s = document.createElement('script');
  s.id = 'google-gis'; s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.defer = true;
  s.onload = () => { if (state.tab === 'account') renderGoogleButton(); };
  document.head.appendChild(s);
}

function handleGoogleCredential(res) {
  try {
    const b64 = res.credential.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
    const p = JSON.parse(decodeURIComponent(atob(b64).split('').map(c => '%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join('')));
    const parts = (p.name||'').trim().split(' ');
    if (!state.profile.firstName) state.profile.firstName = parts[0] || 'Member';
    if (!state.profile.lastName) state.profile.lastName = parts.slice(1).join(' ');
    state.profile.email = p.email || state.profile.email;
    if (!state.profile.avatar && p.picture) state.profile.avatar = p.picture;
    state.profile.googleVerified = true;
    saveState(); renderAccount();
    showToast(`Signed in as ${getFullName()} — syncing...`);
    syncFromCloud({ manual: true });
  } catch { showToast('Google sign-in failed. Please try again.'); }
}

function renderGoogleButton() {
  const wrap = document.getElementById('google-btn-wrap');
  if (!wrap || !GOOGLE_CLIENT_ID || !window.google?.accounts?.id) return;
  wrap.innerHTML = '';
  google.accounts.id.initialize({client_id: GOOGLE_CLIENT_ID, callback: handleGoogleCredential});
  google.accounts.id.renderButton(wrap, {theme:'outline',size:'large',shape:'pill',width:280});
}

function signOutGoogle() {
  if (window.google?.accounts?.id) google.accounts.id.disableAutoSelect();
  state.profile.googleVerified = false; state.profile.email = '';
  saveState(); renderAccount(); showToast('Signed out of Google account');
}

function handleAvatarUpload(input) {
  const file = input.files?.[0]; if (!file) return;
  const r = new FileReader();
  r.onload = e => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = 160; c.height = 160;
      const min = Math.min(img.width, img.height);
      c.getContext('2d').drawImage(img,(img.width-min)/2,(img.height-min)/2,min,min,0,0,160,160);
      state.profile.avatar = c.toDataURL('image/jpeg',0.78);
      saveState(); syncProfileToCloud();
      const prev = document.getElementById('edit-avatar-preview'); if (prev) prev.src = state.profile.avatar;
      showToast('Profile photo updated & synced');
    };
    img.src = e.target.result;
  };
  r.readAsDataURL(file);
}

function applyPromoCode(raw, src='club') {
  const promo = PROMO_CODES[String(raw||'').trim().toUpperCase()];
  if (!promo) return showToast('Invalid or expired promo code');
  state.promoCode = promo.code; saveState(); syncProfileToCloud();
  if (src === 'bag') renderBagModal();
  if (state.tab === 'club') renderClub();
  showToast(`Code ${promo.code} applied (${promo.discount}% OFF)!`);
}

function removePromoCode(src='club') {
  state.promoCode = null; saveState(); syncProfileToCloud();
  if (src === 'bag') renderBagModal();
  if (state.tab === 'club') renderClub();
  showToast('Promo code removed');
}

function updateBagBadge() {
  const el = document.getElementById('bag-count');
  if (el) el.textContent = state.bag.reduce((s,i) => s + i.qty, 0);
}

function buildOrderMessage(o) {
  return [
    'Hello Baduy Forest Honey! I would like to confirm my order:','',
    `*Order ID:* ${o.id}`,
    o.memberNo ? `*Member Card:* ${o.memberNo}` : null,
    o.recipientName ? `*Recipient:* ${o.recipientName}${o.recipientPhone ? ` (${o.recipientPhone})` : ''}` : null,
    o.customerEmail ? `*Email:* ${o.customerEmail}` : null,
    o.address ? `*Delivery Address:* ${o.address}` : null,
    `*Items:* ${o.items}`,
    o.promoCode ? `*Promo Code:* ${o.promoCode} (${o.discountText})` : null,
    `*Courier:* ${o.courier} (${o.shippingText})`,
    `*Payment Method:* ${o.payment}`,
    `*Total:* *${formatRp(o.total)}*`,'',
    'Please share your official payment details to complete this order. Thank you!'
  ].filter(Boolean).join('\n');
}

function switchTab(tab) {
  state.tab = tab;
  ['shop','hampers','club','account'].forEach(t => document.getElementById(`view-${t}`)?.classList.toggle('hidden', t !== tab));
  document.querySelectorAll('.nav-btn').forEach(b => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('text-forest', on); b.classList.toggle('font-semibold', on); b.classList.toggle('text-stone-400', !on);
  });
  if (tab === 'shop') renderShop();
  if (tab === 'hampers') renderHampers();
  if (tab === 'club') renderClub();
  if (tab === 'account') renderAccount();
  window.scrollTo({top:0,behavior:'smooth'});
}

function renderShop() {
  const grid = document.getElementById('product-grid'); if (!grid) return;
  const q = state.search.trim().toLowerCase();
  const list = PRODUCTS.filter(p => (state.filter === 'all' || (state.filter === 'black' && p.flavor === 'Black') || (state.filter === 'red' && p.flavor === 'Red') || (state.filter === 'glass' && p.packaging === 'Glass')) && (!q || p.name.toLowerCase().includes(q) || p.nectar.toLowerCase().includes(q) || p.weight.toLowerCase().includes(q)));
  grid.innerHTML = list.length ? list.map(p => `
    <div class="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden flex flex-col justify-between">
      <div onclick="openProductModal('${p.id}')" class="cursor-pointer">
        <div class="relative aspect-[4/5] w-full bg-stone-900 overflow-hidden">
          <img src="${p.image}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover object-top" />
          <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white ${p.flavor==='Red'?'bg-amber-800/90':'bg-forest/90'}">${p.flavor}</span>
          <span class="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium text-white bg-stone-900/75">${p.packaging}</span>
        </div>
        <div class="p-3 pb-2"><h3 class="font-serif text-[16px] font-semibold text-stone-900 leading-snug">${p.name}</h3><p class="text-[11px] text-stone-500 mt-0.5 line-clamp-1">${p.nectar}</p></div>
      </div>
      <div class="px-3 pb-3 pt-1 flex items-center justify-between">
        <span class="font-semibold text-[14px] text-stone-900">${formatRp(p.price)}</span>
        <button onclick="addToBag('${p.id}','product')" class="w-9 h-9 rounded-full bg-forest text-white flex items-center justify-center shadow-sm active:scale-90 transition">+</button>
      </div>
    </div>`).join('') : `<div class="col-span-2 text-center py-12 text-stone-400 text-sm">No honey matched "${esc(state.search)}".</div>`;
}

function getCustomBoxPrice() {
  let base = state.customBox.style === 'ivory' ? 250000 : 225000;
  const bc = [state.customBox.jar1, state.customBox.jar2].filter(j => j.includes('Black')).length;
  return base + (bc === 0 ? -10000 : bc === 2 ? 10000 : 0);
}

function renderHampers() {
  const el = document.getElementById('hampers-list'); if (!el) return;
  const isIvory = state.customBox.style === 'ivory';
  el.innerHTML = HAMPERS.map(h => `
    <div class="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
      <div onclick="openHamperModal('${h.id}',0)" class="cursor-pointer">
        <div class="relative aspect-[4/3] w-full bg-stone-900 overflow-hidden">
          <img src="${h.images[0]}" alt="${h.name}" loading="lazy" class="w-full h-full object-cover" />
          <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-forest shadow-sm">${h.badge}</span>
          ${h.images.length > 1 ? `<span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-stone-900/80 text-white">${h.images.length} photos • Tap to view</span>` : ''}
        </div>
        <div class="p-4 pb-2"><h3 class="font-serif text-xl font-semibold text-stone-900">${h.name}</h3><p class="text-xs text-stone-500 mt-1.5 leading-relaxed">${h.desc}</p></div>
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
        <h3 class="font-serif text-xl font-semibold text-stone-900">Build Your Custom Duo Box</h3>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="state.customBox.style='black';renderHampers()" class="p-2.5 rounded-xl border text-left ${!isIvory?'border-forest bg-forest/5 text-forest font-semibold':'border-stone-200 text-stone-600'}"><div class="text-xs">Matte Black Ribbon</div><div class="text-[11px]">From Rp 215.000</div></button>
          <button type="button" onclick="state.customBox.style='ivory';renderHampers()" class="p-2.5 rounded-xl border text-left ${isIvory?'border-forest bg-forest/5 text-forest font-semibold':'border-stone-200 text-stone-600'}"><div class="text-xs">Embossed Ivory Ribbon</div><div class="text-[11px]">From Rp 240.000</div></button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <select onchange="state.customBox.jar1=this.value;renderHampers()" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs">
            <option ${state.customBox.jar1==='Red Honey 280g'?'selected':''}>Red Honey 280g</option><option ${state.customBox.jar1==='Black Honey 280g'?'selected':''}>Black Honey 280g</option>
          </select>
          <select onchange="state.customBox.jar2=this.value;renderHampers()" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs">
            <option ${state.customBox.jar2==='Black Honey 280g'?'selected':''}>Black Honey 280g</option><option ${state.customBox.jar2==='Red Honey 280g'?'selected':''}>Red Honey 280g</option>
          </select>
        </div>
        <input type="text" maxlength="120" value="${esc(state.customBox.note)}" oninput="state.customBox.note=this.value" placeholder="Greeting card note (max 120 chars, optional)..." class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" />
        <div class="rounded-xl bg-stone-50 border border-stone-200/80 p-3 text-[11px] text-stone-600 space-y-1 leading-relaxed">
          <div class="font-bold text-stone-800 uppercase tracking-wider text-[10px]">Custom Box Terms & Conditions</div>
          <p>• <strong>Pricing:</strong> Base Duo (1 Red + 1 Black) is Rp 225.000 (Black) / Rp 250.000 (Ivory); 2× Red is −Rp 10.000 and 2× Black is +Rp 10.000.</p>
          <p>• <strong>Preparation:</strong> Custom hampers require 1–2 business days before dispatch and are final sale once packed.</p>
        </div>
        <div class="flex items-center justify-between pt-1">
          <span class="font-bold text-base">${formatRp(getCustomBoxPrice())}</span>
          <button onclick="addCustomBoxToBag()" class="px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold">Add Custom Box</button>
        </div>
      </div>
    </div>`;
}

function addCustomBoxToBag() {
  const isIvory = state.customBox.style === 'ivory', note = state.customBox.note.trim();
  const id = `custom-${state.customBox.style}-${state.customBox.jar1}-${state.customBox.jar2}-${note}`;
  const found = state.bag.find(i => i.id === id);
  if (found) found.qty += 1;
  else state.bag.push({id, name:`${isIvory?'Embossed Ivory Duo Box':'Matte Black Duo Box'} (${state.customBox.jar1} + ${state.customBox.jar2})${note?` • Note: "${note}"`:''}`, price:getCustomBoxPrice(), image:isIvory?'h-ivory-1.jpg':'h-duo-classic.jpg', qty:1});
  saveState(); updateBagBadge(); showToast('Custom Duo Box added to bag');
}

function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  document.getElementById('detail-modal-body').innerHTML = `
    <div class="relative aspect-[4/5] max-h-80 w-full bg-stone-900 rounded-2xl overflow-hidden">
      <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover object-top" />
      <button onclick="closeDetailModal()" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-stone-800 flex items-center justify-center shadow">✕</button>
    </div>
    <div class="pt-4">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${p.flavor==='Red'?'bg-amber-100 text-amber-900':'bg-emerald-100 text-forest'}">${p.flavor} • ${p.packaging} • ${p.weight}</span>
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

function openHamperModal(id, idx=0) {
  const h = HAMPERS.find(x => x.id === id); if (!h) return;
  const thumbs = h.images.length > 1 ? `<div class="flex gap-2 mt-3">${h.images.map((s,i) => `<button onclick="openHamperModal('${h.id}',${i})" class="w-16 h-16 rounded-xl overflow-hidden border-2 ${i===idx?'border-forest':'border-transparent opacity-60'}"><img src="${s}" class="w-full h-full object-cover" /></button>`).join('')}</div>` : '';
  document.getElementById('detail-modal-body').innerHTML = `
    <div class="relative aspect-[4/3] w-full bg-stone-900 rounded-2xl overflow-hidden">
      <img src="${h.images[idx]||h.images[0]}" alt="${h.name}" class="w-full h-full object-cover" />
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
  const item = (type === 'hamper' ? HAMPERS : PRODUCTS).find(i => i.id === id); if (!item) return;
  const found = state.bag.find(i => i.id === id);
  if (found) found.qty += 1;
  else state.bag.push({id:item.id,name:item.name,price:item.price,image:item.images?item.images[0]:item.image,qty:1});
  saveState(); updateBagBadge(); showToast(`${item.name} added to bag`);
}

function updateQty(idx, delta) {
  if (!state.bag[idx]) return;
  state.bag[idx].qty += delta;
  if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
  saveState(); updateBagBadge(); renderBagModal();
                                   }
function openBagModal() { renderBagModal(); document.getElementById('bag-modal')?.classList.remove('hidden'); }

function renderBagModal() {
  const body = document.getElementById('bag-modal-body'); if (!body) return;
  if (!state.bag.length) {
    body.innerHTML = `<div class="text-center py-12"><p class="font-serif text-lg text-stone-700">Your bag is empty</p><button onclick="closeBagModal()" class="mt-4 px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold">Browse Catalog</button></div>`;
    return;
  }
  const subtotal = state.bag.reduce((s,i) => s + i.price * i.qty, 0);
  const promo = getActivePromo();
  const discount = promo ? Math.round(subtotal * (promo.discount / 100)) : 0;
  const courier = COURIERS.find(c => c.id === state.courier) || COURIERS[0];
  const shipping = promo?.freeShipping ? 0 : courier.fee;
  const total = subtotal - discount + shipping;
  const fullName = `${state.profile.firstName||''} ${state.profile.lastName||''}`.trim();

  body.innerHTML = `
    <div class="space-y-2.5 max-h-40 overflow-y-auto pr-1">
      ${state.bag.map((item,idx) => `
        <div class="flex items-center gap-3 bg-stone-50 p-2 rounded-xl border border-stone-200/70">
          <img src="${item.image}" class="w-12 h-12 rounded-lg object-cover bg-stone-900 shrink-0" />
          <div class="flex-1 min-w-0"><h4 class="text-xs font-semibold text-stone-900 line-clamp-2">${esc(item.name)}</h4><p class="text-xs text-forest font-semibold">${formatRp(item.price)}</p></div>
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
          <input id="checkout-name" type="text" value="${esc(fullName)}" placeholder="Recipient Name *" class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
          <input id="checkout-phone" type="tel" value="${esc(state.profile.phone)}" oninput="state.profile.phone=this.value;saveState()" placeholder="WhatsApp (+62...)" class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
        </div>
        <textarea id="checkout-address" rows="2" oninput="state.profile.address=this.value;saveState()" placeholder="Full Address (Street, District, City, Postal Code) *" class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs resize-none">${esc(state.profile.address)}</textarea>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <select onchange="state.courier=this.value;renderBagModal()" class="rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs">
          ${COURIERS.map(c => `<option value="${c.id}" ${state.courier===c.id?'selected':''}>${c.name} (${promo?.freeShipping?'FREE':formatRp(c.fee)})</option>`).join('')}
        </select>
        <select onchange="state.payment=this.value" class="rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs">
          ${PAYMENTS.map(p => `<option ${state.payment===p?'selected':''}>${p}</option>`).join('')}
        </select>
      </div>
      ${promo ? `<div class="flex items-center justify-between bg-emerald-50 border border-forest/25 rounded-xl px-3 py-2 text-xs"><span><strong class="text-forest">${promo.code}</strong> (${promo.discount}% OFF${promo.freeShipping?' + Free Delivery':''})</span><button type="button" onclick="removePromoCode('bag')" class="font-bold text-stone-500">✕</button></div>` : `<div class="flex gap-2"><input id="bag-promo-input" type="text" placeholder="Have a promo code?" class="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs uppercase" /><button type="button" onclick="applyPromoCode(document.getElementById('bag-promo-input').value,'bag')" class="px-4 py-2 rounded-xl bg-stone-800 text-white text-xs font-semibold">Apply</button></div>`}
      <div class="bg-stone-50 rounded-xl p-3 space-y-1 text-xs">
        <div class="flex justify-between text-stone-600"><span>Subtotal</span><span>${formatRp(subtotal)}</span></div>
        ${promo ? `<div class="flex justify-between text-forest font-medium"><span>Promo (${promo.code})</span><span>−${formatRp(discount)}</span></div>` : ''}
        <div class="flex justify-between text-stone-600"><span>Delivery (${courier.name})</span><span>${shipping===0?'FREE':formatRp(shipping)}</span></div>
        <div class="flex justify-between font-bold text-sm text-stone-900 pt-1 border-t border-stone-200"><span>Total</span><span>${formatRp(total)}</span></div>
      </div>
      <div class="rounded-xl bg-amber-50/70 border border-amber-200/80 p-2.5 text-[11px] text-stone-600 leading-relaxed">
        <strong>Safe Payment & Privacy:</strong> No card or PIN details are entered here. Your order logs to your synced account and opens directly in official <strong>Baduy Forest Honey</strong> WhatsApp (<strong>0813-2161-5334</strong>).
      </div>
      <button onclick="placeOrder()" class="w-full py-3.5 rounded-full bg-forest text-white text-sm font-semibold shadow-md active:scale-95 transition">Place Order via WhatsApp • ${formatRp(total)}</button>
    </div>`;
}

function placeOrder() {
  if (!state.bag.length) return;
  const recipientName = (document.getElementById('checkout-name')?.value||'').trim();
  const address = state.profile.address.trim();
  if (!recipientName) return showToast('Please enter recipient name');
  if (!address) return showToast('Please enter full delivery address');

  if (!state.profile.firstName) {
    const parts = recipientName.split(' ');
    state.profile.firstName = parts[0];
    state.profile.lastName = parts.slice(1).join(' ');
  }

  const subtotal = state.bag.reduce((s,i) => s + i.price * i.qty, 0);
  const promo = getActivePromo();
  const discount = promo ? Math.round(subtotal * (promo.discount / 100)) : 0;
  const courier = COURIERS.find(c => c.id === state.courier) || COURIERS[0];
  const shipping = promo?.freeShipping ? 0 : courier.fee;
  const total = subtotal - discount + shipping;

  const order = {
    id: 'BF-' + Math.floor(100000 + Math.random() * 900000),
    memberNo: state.member?.cardNo || '', recipientName, recipientPhone: state.profile.phone.trim(),
    customerEmail: state.profile.email || '', address,
    items: state.bag.map(i => `${i.name} ×${i.qty}`).join(', '),
    promoCode: promo ? promo.code : '', discountText: promo ? `−${formatRp(discount)} (${promo.discount}% OFF)` : '',
    shippingText: shipping === 0 ? 'FREE' : formatRp(shipping), courier: courier.name, payment: state.payment,
    status: 'preparing', resi: '', total
  };
  state.orders.unshift(order); state.bag = [];
  saveState(); updateBagBadge(); closeBagModal(); switchTab('account');
  syncProfileToCloud();
  pushToCloud({ action: 'logOrder', order });
  showToast(`Opening Baduy Forest Honey WhatsApp for ${order.id}...`);
  openOfficialWhatsApp(buildOrderMessage(order));
}

function shareMemberCard() {
  if (!state.member) return;
  openOfficialWhatsApp(`Hello Baduy Forest Honey! Confirming my Apiary Club Membership:\nName: ${getFullName()}\nCard No: ${state.member.cardNo}`);
}

function renderMemberCardHtml() {
  if (!state.member) return '';
  const promo = getActivePromo();
  const tierLabel = promo ? `${promo.label.toUpperCase()} • ${promo.discount}% OFF` : 'APIARY CLUB MEMBER';
  const logoSrc = document.querySelector('header img')?.getAttribute('src') || 'logo.png';
  const hexSvg = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="48.5" viewBox="0 0 28 48.5"><path d="M14 0L28 8.08V24.25L14 32.33L0 24.25V8.08L14 0ZM14 32.33L28 40.41V48.5H0V40.41L14 32.33Z" fill="none" stroke="#08140d" stroke-width="1.6"/></svg>`);
  return `
    <div class="w-full aspect-[1.58/1] rounded-2xl shadow-xl relative overflow-hidden select-none p-[3px]"
      style="background: linear-gradient(135deg, #e5c67b 0%, #9e7b36 45%, #dfc074 75%, #8a6828 100%);">
      <div class="w-full h-full rounded-[14px] relative overflow-hidden flex flex-col justify-between p-4 sm:p-5"
        style="background: radial-gradient(circle at 22% 28%, #1c3f2c 0%, #10261a 68%, #0b1b12 100%);">
        <div class="absolute inset-[6px] rounded-[10px] border border-[#c9a456]/45 pointer-events-none"></div>
        <div class="absolute inset-0 opacity-55 pointer-events-none"
          style="background-image: url('data:image/svg+xml,${hexSvg}'); background-size: 26px 45px; mask-image: linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.08) 38%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0.95) 100%); -webkit-mask-image: linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.08) 38%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0.95) 100%);"></div>

        <div class="relative z-10 flex items-center gap-3 sm:gap-4 pt-0.5">
          <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-full p-[2px] shrink-0 shadow-md"
            style="background: linear-gradient(135deg, #ebd089, #8e6c2a);">
            <img src="${esc(logoSrc)}" alt="Baduy Forest" class="w-full h-full rounded-full object-cover bg-[#132b1e]" />
          </div>
          <div class="font-serif text-lg sm:text-2xl font-semibold tracking-wide leading-tight drop-shadow"
            style="color: #d8b76e;">Baduy Forest Honey</div>
        </div>

        <div class="relative z-10 flex items-end justify-between gap-2 pt-2">
          <div class="min-w-0">
            <div class="text-[8px] sm:text-[9px] uppercase tracking-widest font-semibold" style="color: rgba(226,196,130,0.75);">Cardholder Name</div>
            <div class="font-serif text-base sm:text-xl font-bold tracking-wide text-white truncate drop-shadow">${esc(getFullName())}</div>
          </div>
          <span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider bg-black/40 border border-[#d4b26a]/45 shrink-0" style="color: #ebd089;">${tierLabel}</span>
        </div>

        <div class="relative z-10 pt-2 border-t border-[#c9a456]/60 flex items-center justify-between">
          <div>
            <div class="text-[8px] uppercase tracking-widest" style="color: rgba(226,196,130,0.7);">Membership No.</div>
            <div class="font-mono text-xs sm:text-sm font-bold tracking-widest drop-shadow" style="color: #ebd089;">${esc(state.member.cardNo)}</div>
          </div>
          <div class="text-right">
            <div class="text-[8px] uppercase tracking-widest" style="color: rgba(226,196,130,0.7);">Member Since</div>
            <div class="text-[11px] font-semibold text-emerald-50">${esc(state.member.joinedDate)}</div>
          </div>
        </div>
      </div>
    </div>`;
}

function joinApiaryClub() {
  const fn = (document.getElementById('join-fname')?.value||'').trim();
  const ln = (document.getElementById('join-lname')?.value||'').trim();
  const ph = (document.getElementById('join-phone')?.value||'').trim();
  if (!fn || !ph) return showToast('Please enter your first name and WhatsApp number');
  state.profile.firstName = fn; state.profile.lastName = ln; state.profile.phone = ph;
  if (!state.member) state.member = {cardNo: generateMemberNo(), joinedDate: new Date().toLocaleDateString('en-GB',{month:'short',year:'numeric'})};
  if (!state.promoCode) state.promoCode = 'BADUYFH10';
  saveState(); syncProfileToCloud(); renderClub();
  showToast(`Welcome ${fn}! Membership Card & 10% code unlocked.`);
}

const getRecyclePoints = () => (state.recycle.g900*10) + (state.recycle.g460*7) + (state.recycle.g280*5) + (state.recycle.pet*5);
function adjRecycle(k, d) { state.recycle[k] = Math.max(0, (state.recycle[k]||0) + d); renderClub(); }
function handleRecyclePhotos(input) {
  const files = Array.from(input.files||[]).slice(0,4); if (!files.length) return;
  state.recycle.files = files; state.recycle.photos = files.map(f => URL.createObjectURL(f)); renderClub();
}

function claimRecycleReward() {
  const pts = getRecyclePoints();
  if (pts < 100) return showToast(`Need ${100 - pts} more points (100 pts required)`);
  if (!state.recycle.files.length) return showToast('Please upload a photo of your clean empty bottles first');
  const r = state.recycle;
  const breakdown = [
    r.g900 ? `• 900g Glass Bottle: ${r.g900} pcs (${r.g900*10} pts)` : null,
    r.g460 ? `• 460g Glass Bottle: ${r.g460} pcs (${r.g460*7} pts)` : null,
    r.g280 ? `• 280g Glass Jar: ${r.g280} pcs (${r.g280*5} pts)` : null,
    r.pet ? `• PET Plastic Bottle: ${r.pet} pcs (${r.pet*5} pts)` : null
  ].filter(Boolean).join('\n');

  pushToCloud({
    action: 'logRecycle',
    claim: {
      memberName: getFullName(),
      cardNo: state.member?.cardNo || '',
      phone: state.profile.phone || '',
      email: state.profile.email || '',
      g900: r.g900, g460: r.g460, g280: r.g280, pet: r.pet,
      points: pts, reward: r.reward
    }
  });

  const msg = [
    'Hello Baduy Forest Honey! I would like to claim my Bottle Recycling Reward:','',
    `*Member Name:* ${getFullName()}`,
    state.member ? `*Membership Card:* ${state.member.cardNo}` : null,
    state.profile.phone ? `*WhatsApp:* ${state.profile.phone}` : null,
    `*Total Points:* ${pts} pts`,
    `*Chosen Free Reward:* 1× ${r.reward}`,'',
    '*Empty Containers Returned:*',
    breakdown,'',
    'I will attach the photo of my clean empty containers right below!'
  ].filter(Boolean).join('\n');
  showToast('Opening Baduy Forest Honey WhatsApp — attach your photo in chat!');
  openOfficialWhatsApp(msg);
  }

function renderClub() {
  const el = document.getElementById('club-tiers'); if (!el) return;
  const promo = getActivePromo(), pts = getRecyclePoints(), pct = Math.min(100, pts);
  const memberSection = state.member ? `${renderMemberCardHtml()}<button onclick="shareMemberCard()" class="w-full py-2.5 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-forest shadow-sm">Share Membership Card to Baduy Forest Honey WhatsApp →</button>` : `
    <div class="bg-white rounded-2xl border-2 border-forest/25 p-4 space-y-3 shadow-sm">
      <div><span class="text-[10px] font-bold uppercase tracking-widest text-forest">FREE DIGITAL MEMBERSHIP</span><h3 class="font-serif text-xl font-semibold text-stone-900 mt-0.5">Become an Apiary Club Member</h3><p class="text-xs text-stone-500 mt-1">Get your personal membership card number and unlock <strong>10% OFF (BADUYFH10)</strong> immediately.</p></div>
      <div class="grid grid-cols-2 gap-2"><input id="join-fname" type="text" value="${esc(state.profile.firstName)}" placeholder="First Name *" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" /><input id="join-lname" type="text" value="${esc(state.profile.lastName)}" placeholder="Last Name" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" /></div>
      <input id="join-phone" type="tel" value="${esc(state.profile.phone)}" placeholder="WhatsApp Number (+62812...) *" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" />
      <button onclick="joinApiaryClub()" class="w-full py-3 rounded-xl bg-forest text-white text-xs font-semibold shadow-sm active:scale-95 transition">Generate My Membership Card & Unlock 10% OFF</button>
    </div>`;

  const promoSection = promo ? `<div class="bg-forest text-white rounded-2xl p-4 flex items-center justify-between shadow-sm"><div><span class="text-[10px] uppercase tracking-widest text-emerald-200/80 font-bold">ACTIVE PROMO CODE</span><h3 class="font-serif text-2xl font-semibold">${promo.code} (${promo.discount}% OFF)</h3><p class="text-xs text-emerald-100/85">${promo.label}${promo.freeShipping?' • Free Courier Delivery':''}</p></div><button onclick="removePromoCode('club')" class="px-3.5 py-1.5 rounded-full bg-white/15 text-xs font-semibold">Remove</button></div>` : `<div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-2.5 shadow-sm"><div class="text-[10px] font-bold uppercase tracking-widest text-forest">HAVE AN INVITE OR VIP CODE?</div><div class="flex gap-2"><input id="club-code-input" type="text" placeholder="Enter promo code..." class="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs uppercase font-semibold" /><button onclick="applyPromoCode(document.getElementById('club-code-input').value,'club')" class="px-5 py-2.5 rounded-xl bg-stone-800 text-white text-xs font-semibold">Apply</button></div></div>`;

  const recycleSection = `
    <div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3 shadow-sm">
      <div class="flex items-start justify-between gap-2">
        <div><span class="text-[10px] font-bold uppercase tracking-widest text-forest">ECO REFILL & RECYCLING</span><h3 class="font-serif text-xl font-semibold text-stone-900 mt-0.5">Empty Bottle Reward (100 Pts)</h3><p class="text-xs text-stone-500 mt-0.5">Collect 100 points from clean Baduy containers to get a <strong>Free 140g Red or Black Honey</strong>.</p></div>
        <span class="px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${pts>=100?'bg-emerald-100 text-forest':'bg-stone-100 text-stone-700'}">${pts} / 100 pts</span>
      </div>
      <div class="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden"><div class="h-full bg-forest transition-all duration-300" style="width:${pct}%"></div></div>
      <div class="space-y-2 text-xs">
        ${[['g900','900g Glass Bottle (10 pts • 10 = 100 pts)'],['g460','460g Glass Bottle (7 pts • 15 = 105 pts)'],['g280','280g Glass Jar (5 pts • 20 = 100 pts)'],['pet','PET Plastic Bottle Any Size (5 pts • 20 = 100 pts)']].map(([k,l]) => `<div class="flex items-center justify-between bg-stone-50 px-3 py-2 rounded-xl border border-stone-200/70"><span class="text-stone-700 font-medium text-[11px] pr-2">${l}</span><div class="flex items-center gap-2 shrink-0"><button onclick="adjRecycle('${k}',-1)" class="w-6 h-6 rounded-full bg-white border text-xs font-bold">−</button><span class="w-5 text-center font-bold">${state.recycle[k]}</span><button onclick="adjRecycle('${k}',1)" class="w-6 h-6 rounded-full bg-forest text-white text-xs font-bold">+</button></div></div>`).join('')}
      </div>
      <div class="grid grid-cols-2 gap-2">
        <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">Free 140g Choice</label><select onchange="state.recycle.reward=this.value" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs"><option ${state.recycle.reward==='Red Honey 140g'?'selected':''}>Red Honey 140g</option><option ${state.recycle.reward==='Black Honey 140g'?'selected':''}>Black Honey 140g</option></select></div>
        <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">Photo Proof *</label><label class="w-full py-2 px-3 rounded-xl border border-dashed border-forest bg-emerald-50/50 text-forest text-xs font-semibold flex items-center justify-center cursor-pointer">📷 ${state.recycle.files.length?`${state.recycle.files.length} Photo(s)`:'Take / Upload Photo'}<input type="file" accept="image/*" multiple onchange="handleRecyclePhotos(this)" class="hidden" /></label></div>
      </div>
      ${state.recycle.photos.length ? `<div class="flex gap-2 overflow-x-auto py-1">${state.recycle.photos.map(src => `<img src="${src}" class="w-14 h-14 rounded-xl object-cover border border-stone-200 shrink-0" />`).join('')}</div>` : ''}
      <button onclick="claimRecycleReward()" class="w-full py-3 rounded-xl ${pts>=100?'bg-forest text-white shadow-sm':'bg-stone-200 text-stone-500'} text-xs font-semibold transition">${pts>=100?`Claim Free ${state.recycle.reward} via WhatsApp →`:`Add ${100-pts} More Points to Unlock Free 140g Jar`}</button>
      <p class="text-[10px] text-stone-400 leading-relaxed">Containers must be rinsed clean, dry & uncracked. Attach your bottle photo inside Baduy Forest Honey WhatsApp after tapping Claim.</p>
    </div>`;

  const tiersHtml = CLUB_TIERS.map(t => {
    const unlocked = promo?.tierId === t.id;
    return `<div class="bg-white rounded-2xl p-4 relative ${unlocked?'border-2 border-forest shadow-sm':'border border-stone-200'}">${t.popular?'<span class="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-forest text-white text-[10px] font-bold">POPULAR</span>':''}<div class="flex items-start justify-between"><div><span class="text-[11px] font-semibold text-stone-400">${t.tier}</span><h3 class="font-serif text-xl font-semibold">${t.name}</h3></div><span class="text-lg font-bold text-forest">${t.discount}% OFF</span></div><p class="text-xs text-stone-500 mt-1">${t.desc}</p><div class="mt-3 pt-2 border-t border-stone-100 text-[11px] font-semibold ${unlocked?'text-forest':'text-stone-400'}">${unlocked?`✓ Unlocked with ${promo.code}`:'🔒 Unlocked via Membership or Promo Code'}</div></div>`;
  }).join('');

  el.innerHTML = `${memberSection}${promoSection}${recycleSection}${tiersHtml}`;
}

function openEditProfileModal() {
  const p = state.profile;
  openInfoModal('Edit Customer Profile', `
    <div class="flex items-center gap-3 pb-1">
      <div class="w-14 h-14 rounded-full bg-forest text-white font-serif text-xl font-bold flex items-center justify-center overflow-hidden border border-stone-200 shrink-0">${p.avatar?`<img id="edit-avatar-preview" src="${esc(p.avatar)}" class="w-full h-full object-cover" />`:`<span>${esc(getFullName()[0].toUpperCase())}</span>`}</div>
      <label class="px-3.5 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs font-semibold text-stone-800 cursor-pointer">Change Profile Photo<input type="file" accept="image/*" onchange="handleAvatarUpload(this)" class="hidden" /></label>
    </div>
    <div class="grid grid-cols-2 gap-2">
      <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">First Name *</label><input id="prof-fname" type="text" value="${esc(p.firstName)}" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" /></div>
      <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">Last Name</label><input id="prof-lname" type="text" value="${esc(p.lastName)}" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" /></div>
    </div>
    <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">WhatsApp Contact Number *</label><input id="prof-phone" type="tel" value="${esc(p.phone)}" placeholder="+62 812 3456 7890" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" /></div>
    <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">Default Delivery Address</label><textarea id="prof-addr" rows="2" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs resize-none">${esc(p.address)}</textarea></div>
    <button onclick="saveProfileEdits()" class="w-full py-3 rounded-xl bg-forest text-white text-xs font-semibold">Save Profile & Sync Across Devices</button>`);
}

function saveProfileEdits() {
  const fn = (document.getElementById('prof-fname')?.value||'').trim();
  if (!fn) return showToast('Please enter your first name');
  state.profile.firstName = fn;
  state.profile.lastName = (document.getElementById('prof-lname')?.value||'').trim();
  state.profile.phone = (document.getElementById('prof-phone')?.value||'').trim();
  state.profile.address = (document.getElementById('prof-addr')?.value||'').trim();
  saveState(); closeDetailModal(); renderAccount();
  syncProfileToCloud();
  showToast('Profile & Membership Card saved & synced!');
}

function openRestoreAccountModal() {
  openInfoModal('Restore Account on This Device', `
    <p>Already joined Apiary Club or placed an order on another phone or laptop? Enter your <strong>WhatsApp Number</strong>, <strong>Email</strong>, or <strong>Membership Card No. (BFH-...)</strong> to restore your profile, card, and orders from Google Sheets.</p>
    <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">WhatsApp, Email, or Card Number *</label><input id="restore-lookup-input" type="text" placeholder="e.g. +628123456789 or BFH-4742-2057" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-xs" /></div>
    <button onclick="runManualRestore()" class="w-full py-3 rounded-xl bg-forest text-white text-xs font-semibold">Restore My Card & Orders →</button>`);
}

function runManualRestore() {
  const val = (document.getElementById('restore-lookup-input')?.value || '').trim();
  if (!val) return showToast('Enter your WhatsApp number, email, or card number');
  closeDetailModal();
  syncFromCloud({ manual: true, lookupKey: val });
}

function openSellerOtwModal() {
  const defaultOrder = state.orders[0]?.id || 'BF-';
  openInfoModal('Seller OTW Dispatch Generator', `
    <p>Enter the customer's <strong>Order ID</strong> and <strong>Nomor Resi / GoSend Link</strong> to update Google Sheets and send a 1-tap OTW update on WhatsApp.</p>
    <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">Order ID *</label><input id="otw-order-id" type="text" value="${esc(defaultOrder)}" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs uppercase font-mono" /></div>
    <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">Nomor Resi or Live GoSend URL</label><input id="otw-resi" type="text" placeholder="e.g. JP1234567890" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" /></div>
    <button onclick="sendOtwDispatch()" class="w-full py-3 rounded-xl bg-forest text-white text-xs font-semibold">Update Sheet & Send OTW on WhatsApp →</button>`);
}

function sendOtwDispatch() {
  const oid = (document.getElementById('otw-order-id')?.value||'').trim().toUpperCase();
  const resi = (document.getElementById('otw-resi')?.value||'').trim();
  if (!oid || oid === 'BF-') return showToast('Please enter a valid Order ID');
  const localOrder = state.orders.find(o => o.id === oid);
  if (localOrder) { localOrder.status = 'otw'; if (resi) localOrder.resi = resi; saveState(); renderAccount(); }
  pushToCloud({ action: 'updateOrderStatus', orderId: oid, status: 'otw', resi });
  const trackUrl = `${window.location.origin}${window.location.pathname}?order=${encodeURIComponent(oid)}&status=otw${resi?`&resi=${encodeURIComponent(resi)}`:''}`;
  const msg = [`Hello! Your *Baduy Forest Honey* order (*${oid}*) is now *OTW (On The Way)* 🚚🍯`,'',resi?`*Tracking / Resi:* ${resi}`:null,`*Tap to update your app status:* ${trackUrl}`,'','Thank you for supporting wild Baduy forest harvesters!'].filter(Boolean).join('\n');
  closeDetailModal();
  window.location.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`;
}

function handleUrlTracking() {
  const params = new URLSearchParams(window.location.search);
  const oid = (params.get('order')||'').trim().toUpperCase(), st = (params.get('status')||'').trim().toLowerCase(), resi = (params.get('resi')||'').trim();
  if (!oid || !st) return;
  const target = state.orders.find(o => o.id === oid);
  if (target) { target.status = st; if (resi) target.resi = resi; saveState(); }
  window.history.replaceState({}, '', window.location.pathname);
  setTimeout(() => { switchTab('account'); showToast(target ? `Order ${oid} updated to OTW!` : `Tracking info loaded for ${oid}`); }, 200);
}

function renderAccount() {
  const el = document.getElementById('account-content'); if (!el) return;
  const promo = getActivePromo(), p = state.profile, fullName = getFullName();
  const cloudReady = isCloudEnabled();
  const syncStatusBadge = !cloudReady
    ? `<span class="px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[10px] font-semibold">Local Mode</span>`
    : state.syncing
      ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">↻ Syncing...</span>`
      : `<span class="px-2 py-0.5 rounded-full bg-emerald-50 text-forest border border-forest/20 text-[10px] font-semibold">☁ Cloud Synced${state.lastSyncedAt ? ` • ${esc(state.lastSyncedAt)}` : ''}</span>`;

  const profileHeader = `
    <div class="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
      <div class="p-4 flex items-start gap-3.5">
        <div onclick="openEditProfileModal()" class="w-14 h-14 rounded-full bg-forest text-white font-serif text-xl font-bold flex items-center justify-center overflow-hidden border border-stone-200 shrink-0 cursor-pointer">${p.avatar?`<img src="${esc(p.avatar)}" class="w-full h-full object-cover" />`:esc(fullName[0].toUpperCase())}</div>
        <div class="flex-1 min-w-0">
          <h3 class="font-serif text-lg font-semibold text-stone-900 leading-snug break-words">${esc(fullName)}</h3>
          ${p.email?`<p class="text-xs text-stone-500 truncate mt-0.5">${esc(p.email)}</p>`:''}
          ${p.phone?`<p class="text-xs text-stone-600 font-medium mt-0.5">📱 ${esc(p.phone)}</p>`:`<p class="text-[11px] text-amber-700 mt-0.5">Add WhatsApp number for cross-device sync</p>`}
          <div class="flex flex-wrap items-center gap-1.5 mt-2">
            ${p.googleVerified?`<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-forest text-[10px] font-bold">✓ Google Verified</span>`:''}
            ${state.member?`<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold">Card: ${esc(state.member.cardNo)}</span>`:''}
            ${syncStatusBadge}
          </div>
        </div>
        <button onclick="openEditProfileModal()" class="px-3 py-1.5 rounded-full border border-stone-200 bg-stone-50 text-[11px] font-semibold text-stone-800 shrink-0">Edit</button>
      </div>
      ${!p.googleVerified ? `<div class="px-4 pb-3 pt-1 border-t border-stone-100 space-y-2"><div class="text-[10px] font-bold uppercase tracking-wider text-stone-400 text-center">Link Google Account (Automatic Phone & Laptop Sync)</div><div id="google-btn-wrap" class="flex justify-center"><button onclick="if(window.google?.accounts?.id){renderGoogleButton();}else{showToast('Loading Google Sign-In...');}" class="w-full py-2 px-4 rounded-full border border-stone-300 bg-white flex items-center justify-center gap-2 text-xs font-semibold text-stone-800"><span class="font-bold text-blue-600">G</span> Continue with Google</button></div><button onclick="openRestoreAccountModal()" class="w-full text-center text-xs font-semibold text-forest pt-0.5">Or restore using WhatsApp / Card No. →</button></div>` : `<div class="px-4 py-2 bg-stone-50 border-t border-stone-100 flex items-center justify-between text-[11px]"><button onclick="syncFromCloud({manual:true})" class="font-semibold text-forest">↻ Sync Now</button><button onclick="signOutGoogle()" class="font-semibold text-stone-600">Sign Out</button></div>`}
      <div onclick="switchTab('club')" class="bg-amber-100/80 border-t border-amber-200/80 px-4 py-2.5 flex items-center justify-between cursor-pointer">
        <span class="text-xs font-semibold text-amber-950">★ ${state.member?`View Membership Card (${state.member.cardNo})`:'Become a Member • Get Digital Card & 10% OFF'}</span><span class="text-xs font-bold text-amber-900">→</span>
      </div>
    </div>`;

  const menuCard = `
    <div class="bg-white rounded-2xl border border-stone-200 divide-y divide-stone-100 shadow-sm overflow-hidden">
      <button onclick="openEditProfileModal()" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div><div class="text-xs font-semibold text-stone-900">Personal Info, Photo & Saved Address</div><div class="text-[11px] text-stone-400 line-clamp-1">${p.address?esc(p.address):'Update name, profile photo, +62 phone & address'}</div></div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="openRestoreAccountModal()" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div><div class="text-xs font-semibold text-stone-900">Sync / Restore Account Across Devices</div><div class="text-[11px] text-stone-400">Pull your card & orders using Google, WhatsApp, or Card No.</div></div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="switchTab('club')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div><div class="text-xs font-semibold text-stone-900">Apiary Club Card, Promos & Bottle Recycling</div><div class="text-[11px] text-stone-400">${promo?`Active: ${promo.code} (${promo.discount}% OFF)`:'Claim 100-pt free 140g jar or enter promo code'}</div></div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="openInfoModal('Terms of Service','<p><strong>1. Authentic Harvest:</strong> All Baduy Forest Honey is raw, unheated, and wild-harvested from Banten, West Java.</p><p><strong>2. Orders & Payment:</strong> Orders are confirmed via official WhatsApp (0813-2161-5334) prior to dispatch.</p><p><strong>3. Recycling Rewards:</strong> 100 points from clean empty Baduy containers redeems 1× 140g Red or Black Honey.</p>')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div class="text-xs font-semibold text-stone-900">Terms of Service</div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="openInfoModal('Privacy Policy & Account Safety','<p><strong>Account Protection:</strong> Linking your Google account and +62 WhatsApp number keeps your membership and orders verified across devices.</p><p><strong>Safe Payments:</strong> We never ask for card numbers, PINs, or OTPs inside this app.</p>')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div class="text-xs font-semibold text-stone-900">Privacy Policy & Account Safety</div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="openOfficialWhatsApp('Hello Baduy Forest Honey! I need help with my account or order.')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div class="text-xs font-semibold text-stone-900">Help & Reports (Baduy Forest Honey WhatsApp)</div><span class="text-stone-400 text-sm">›</span></button>
    </div>`;

  const orders = state.orders.length ? state.orders.map(o => {
    const isOtw = o.status === 'otw';
    return `<div class="bg-stone-50 rounded-xl p-3 border border-stone-200/70 space-y-1.5">
      <div class="flex items-center justify-between"><div class="flex items-center gap-2"><span class="text-xs font-bold">${esc(o.id)}</span><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isOtw?'bg-emerald-100 text-forest':'bg-amber-100 text-amber-900'}">${isOtw?'🚚 OTW / Shipped':'⏳ Preparing'}</span></div><span class="text-xs font-bold">${formatRp(o.total)}</span></div>
      <p class="text-[11px] text-stone-600">${esc(o.items)}</p>
      ${o.resi?`<p class="text-[11px] font-mono font-semibold text-forest">📦 Resi / Track: ${esc(o.resi)}</p>`:''}
      ${o.promoCode?`<span class="inline-block px-2 py-0.5 rounded bg-emerald-100 text-forest text-[10px] font-bold">Code: ${esc(o.promoCode)}</span>`:''}
      ${o.address?`<p class="text-[11px] text-stone-500">📍 ${esc(o.recipientName)} — ${esc(o.address)}</p>`:''}
      <div class="flex justify-between pt-1 text-[11px]"><span class="text-stone-400">${esc(o.courier)} • ${esc(o.payment)}</span>${isOtw&&o.resi&&o.resi.startsWith('http')?`<button onclick="window.open('${esc(o.resi)}','_blank')" class="text-forest font-semibold">Live Map Track →</button>`:`<button onclick="openOfficialWhatsApp('Hello Baduy Forest Honey! Could you share the OTW / Resi status for my order ${esc(o.id)}?')" class="text-forest font-semibold">${isOtw?'Track on WhatsApp →':'Ask OTW Status →'}</button>`}</div>
    </div>`;
  }).join('') : '<p class="text-xs text-stone-400 py-4 text-center">No orders placed yet.</p>';

  el.innerHTML = `${profileHeader}${state.member?renderMemberCardHtml():''}${menuCard}<div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3 shadow-sm"><div class="flex items-center justify-between"><div class="text-[11px] font-bold uppercase text-stone-700">Recent Activities & Orders</div>${cloudReady?`<button onclick="syncFromCloud({manual:true})" class="text-[10px] font-semibold text-forest">↻ Refresh Status</button>`:''}</div>${orders}</div><div class="text-center space-y-1 pt-1"><p class="text-[11px] text-stone-400">Baduy Forest Honey • App Version 2.5</p><button onclick="openSellerOtwModal()" class="text-[10px] text-stone-400 underline">Seller OTW Dispatch</button></div>`;
  if (!p.googleVerified) renderGoogleButton();
}

function showToast(msg) {
  let t = document.getElementById('bf-toast');
  if (!t) { t = document.createElement('div'); t.id = 'bf-toast'; t.className = 'fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-medium shadow-lg transition-opacity pointer-events-none text-center max-w-xs'; document.body.appendChild(t); }
  t.textContent = msg; t.style.opacity = '1'; clearTimeout(window._bfT); window._bfT = setTimeout(() => { t.style.opacity = '0'; }, 2400);
}

function initApp() {
  loadGoogleScript();
  document.getElementById('search-input')?.addEventListener('input', e => { state.search = e.target.value; renderShop(); });
  document.querySelectorAll('.filter-pill').forEach(btn => btn.addEventListener('click', () => {
    state.filter = btn.dataset.filter;
    document.querySelectorAll('.filter-pill').forEach(b => {
      const on = b.dataset.filter === state.filter;
      b.classList.toggle('bg-forest', on); b.classList.toggle('text-white', on); b.classList.toggle('bg-white', !on); b.classList.toggle('text-stone-700', !on);
    });
    renderShop();
  }));
  updateBagBadge(); renderShop(); handleUrlTracking();
  if (isCloudEnabled() && (state.profile.email || state.profile.phone || state.member?.cardNo)) {
    syncFromCloud({ manual: false });
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
else initApp();
// END OF FILE
