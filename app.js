// ---------------- CONFIG (Update APPS_SCRIPT_URL if you made a New deployment) ----------------
const CONFIG = {
  APP_VERSION: '15.0',
  STORE_NAME: 'Baduy Forest Honey',
  WA_NUMBER: '6281321615334',
  GOOGLE_CLIENT_ID: '281180371848-b8q4n9if4es3dq7ot4tigpoautle8kfo.apps.googleusercontent.com',
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyTlsLBclfoD4OxAqa9_WS78mvDr9QH8hEt0hcPkGfz1EMw6JWblfe8V9MOiI0xnucU/exec',
  LOGO_SRC: 'logo.png?v=15',
  STORAGE_KEY: 'bfh_state_v15',
  LEGACY_STATE_KEYS: ['bf_state', 'bfh_state', 'bfh_state_v14'],
  NUDGE_COOLDOWN_MS: 12 * 60 * 60 * 1000 // Max 1 auto pop-up every 12 hours
};

// ---------------- CATALOG (Exact repo filenames; Black 140g = Rp 55.000) ----------------
const PRODUCTS = [
  {
    id: 'r140', name: 'Red Honey 140g', type: 'red', pack: 'glass', weight: 140,
    price: 40000, img: 'r140.jpg',
    nectar_en: 'Wild Duku & Durian Nectar', nectar_id: 'Nektar Duku & Durian Liar',
    desc_en: 'Light floral sweetness harvested wild from the Baduy forest canopy. Ideal starter jar or travel size.',
    desc_id: 'Rasa manis floral ringan hasil panen liar dari hutan Baduy. Pas untuk coba pertama atau dibawa bepergian.'
  },
  {
    id: 'b140', name: 'Black Honey 140g', type: 'black', pack: 'glass', weight: 140,
    price: 55000, img: 'b140.jpg',
    nectar_en: 'Kiara & Mahogany Nectar', nectar_id: 'Nektar Kiara & Mahoni',
    desc_en: 'Bold, bittersweet dark forest honey rich in natural antioxidants. Perfect daily spoonful.',
    desc_id: 'Madu hutan hitam pekat dengan rasa pahit-manis alami. Favorit untuk konsumsi harian.'
  },
  {
    id: 'r280', name: 'Red Honey 280g', type: 'red', pack: 'glass', weight: 280,
    price: 75000, img: 'r280.jpg',
    nectar_en: 'Wild Duku & Durian Nectar', nectar_id: 'Nektar Duku & Durian Liar',
    desc_en: 'Our signature glass jar of raw Red Honey—golden amber color with smooth fruity notes.',
    desc_id: 'Kemasan toples kaca favorit dengan warna kuning keemasan dan aroma buah hutan lembut.'
  },
  {
    id: 'b280', name: 'Black Honey 280g', type: 'black', pack: 'glass', weight: 280,
    price: 85000, img: 'b280.jpg',
    nectar_en: 'Kiara & Mahogany Nectar', nectar_id: 'Nektar Kiara & Mahoni',
    desc_en: 'Signature glass jar of raw Black Honey with deep herbal complexity and zero additives.',
    desc_id: 'Toples kaca Madu Hitam murni dengan cita rasa herbal khas hutan Baduy tanpa tambahan apa pun.'
  },
  {
    id: 'r460', name: 'Red Honey 460g', type: 'red', pack: 'glass', weight: 460,
    price: 100000, img: 'r460.jpg',
    nectar_en: 'Wild Duku & Durian Nectar', nectar_id: 'Nektar Duku & Durian Liar',
    desc_en: 'Medium family glass bottle of raw Baduy Red Honey—great value for everyday wellness.',
    desc_id: 'Botol kaca ukuran sedang untuk kebutuhan keluarga sehari-hari.'
  },
  {
    id: 'b460', name: 'Black Honey 460g', type: 'black', pack: 'glass', weight: 460,
    price: 125000, img: 'b460.jpg',
    nectar_en: 'Kiara & Mahogany Nectar', nectar_id: 'Nektar Kiara & Mahoni',
    desc_en: 'Medium glass bottle of rich Black Honey harvested from deep-forest wild bees.',
    desc_id: 'Botol kaca ukuran sedang Madu Hitam pekat dari sarang lebah liar hutan dalam.'
  },
  {
    id: 'r600', name: 'Red Honey 600g', type: 'red', pack: 'pet', weight: 600,
    price: 120000, img: 'r600.jpg',
    nectar_en: 'Wild Duku & Durian Nectar', nectar_id: 'Nektar Duku & Durian Liar',
    desc_en: 'Lightweight shatterproof food-grade PET bottle—safe for out-of-town courier shipping.',
    desc_id: 'Botol PET food-grade anti pecah, aman untuk pengiriman ke luar kota.'
  },
  {
    id: 'b600', name: 'Black Honey 600g', type: 'black', pack: 'pet', weight: 600,
    price: 145000, img: 'b600.jpg',
    nectar_en: 'Kiara & Mahogany Nectar', nectar_id: 'Nektar Kiara & Mahoni',
    desc_en: 'Travel-safe PET bottle of bold Black Honey for effortless shipping across Indonesia.',
    desc_id: 'Botol PET anti pecah Madu Hitam, praktis dan aman dikirim ke seluruh Indonesia.'
  },
  {
    id: 'r900', name: 'Red Honey 900g', type: 'red', pack: 'glass', weight: 900,
    price: 180000, img: 'r900.jpg',
    nectar_en: 'Wild Duku & Durian Nectar', nectar_id: 'Nektar Duku & Durian Liar',
    desc_en: 'Large heirloom glass bottle of raw Red Honey—also earns the highest 10 recycling points.',
    desc_id: 'Botol kaca besar 900g untuk stok rumah tangga—bernilai 10 poin saat didaur ulang.'
  },
  {
    id: 'b900', name: 'Black Honey 900g', type: 'black', pack: 'glass', weight: 900,
    price: 220000, img: 'b900.jpg',
    nectar_en: 'Kiara & Mahogany Nectar', nectar_id: 'Nektar Kiara & Mahoni',
    desc_en: 'Large heirloom glass bottle of raw Black Honey—earns 10 recycling points when returned clean.',
    desc_id: 'Botol kaca besar 900g Madu Hitam—bernilai 10 poin daur ulang saat dikembalikan bersih.'
  },
  {
    id: 'r1300', name: 'Red Honey 1300g', type: 'red', pack: 'pet', weight: 1300,
    price: 260000, img: 'r1300.jpg',
    nectar_en: 'Wild Duku & Durian Nectar', nectar_id: 'Nektar Duku & Durian Liar',
    desc_en: 'Bulk pantry refill bottle (1.3kg) in sturdy food-grade PET packaging.',
    desc_id: 'Botol stok hemat 1,3kg dalam kemasan PET food-grade kuat.'
  },
  {
    id: 'b1300', name: 'Black Honey 1300g', type: 'black', pack: 'pet', weight: 1300,
    price: 315000, img: 'b1300.jpg',
    nectar_en: 'Kiara & Mahogany Nectar', nectar_id: 'Nektar Kiara & Mahoni',
    desc_en: 'Max-value 1.3kg pantry refill of raw Baduy Black Honey.',
    desc_id: 'Ukuran paling hemat 1,3kg Madu Hitam Baduy murni.'
  }
];

const HAMPERS = [
  {
    id: 'single-red',
    badge: 'Gift Ready',
    badgeId: 'Siap Kado',
    name: 'Single Red Honey Box',
    nameId: 'Kotak Tunggal Madu Merah',
    price: 155000,
    images: ['h-red.jpg'],
    desc: '1× Red Honey 280g & wooden honey dipper in a matte black rigid box, finished with branded gold ribbon & greeting card.',
    descId: '1× Madu Merah 280g & sendok madu kayu dalam kotak kaku hitam matte, lengkap dengan pita emas berlogo & kartu ucapan.'
  },
  {
    id: 'single-black',
    badge: 'Gift Ready',
    badgeId: 'Siap Kado',
    name: 'Single Black Honey Box',
    nameId: 'Kotak Tunggal Madu Hitam',
    price: 175000,
    images: ['h-black.jpg'],
    desc: '1× Black Honey 280g & wooden honey dipper in a rigid gift box, finished with branded gold ribbon & greeting card.',
    descId: '1× Madu Hitam 280g & sendok madu kayu dalam kotak kaku premium, lengkap dengan pita emas berlogo & kartu ucapan.'
  },
  {
    id: 'duo-black',
    badge: 'Best Seller',
    badgeId: 'Terlaris',
    name: 'Matte Black Duo Box',
    nameId: 'Kotak Duo Hitam Matte',
    price: 250000,
    images: ['h-duo-black.jpg'],
    desc: '1× Red Honey 280g, 1× Black Honey 280g & wooden honey dipper in a matte black rigid box with gold inner tray, branded gold ribbon & greeting card.',
    descId: '1× Madu Merah 280g, 1× Madu Hitam 280g & sendok madu kayu dalam kotak hitam matte dengan tray emas, pita emas berlogo & kartu ucapan.'
  },
  {
    id: 'duo-ivory',
    badge: 'Elegant',
    badgeId: 'Elegan',
    name: 'Ivory Ribbon Duo Box',
    nameId: 'Kotak Duo Ivory Pita',
    price: 250000,
    images: ['h-duo-ivory-1.jpg', 'h-duo-ivory-2.jpg'],
    desc: '1× Red Honey 280g, 1× Black Honey 280g & wooden honey dipper in an embossed ivory rigid box with gold inner tray, branded gold ribbon & greeting card.',
    descId: '1× Madu Merah 280g, 1× Madu Hitam 280g & sendok madu kayu dalam kotak ivory emboss dengan tray emas, pita emas berlogo & kartu ucapan.'
  },
  {
    id: 'ceramic-beehive',
    badge: 'Premium',
    badgeId: 'Premium',
    name: 'Duo Beehive Ceramic Set',
    nameId: 'Set Keramik Sarang Lebah Duo',
    price: 350000,
    images: ['h-ceramic-beehive.jpg'],
    desc: '1× Red Honey 280g, 1× Black Honey 280g, white ceramic beehive pot with lid & flat wooden spoon in a matte black rigid box with gold inner tray, branded gold ribbon & greeting card.',
    descId: '1× Madu Merah 280g, 1× Madu Hitam 280g, pot keramik sarang lebah putih bertutup & sendok kayu pipih dalam kotak hitam matte dengan tray emas, pita emas berlogo & kartu ucapan.'
  },
  {
    id: 'grand-feast',
    badge: 'Executive',
    badgeId: 'Eksekutif',
    name: 'The Grand Feast',
    nameId: 'The Grand Feast',
    price: 2299000,
    images: ['h-grand-feast-3.jpg', 'h-grand-feast-2.jpg'],
    desc: '1× Red Honey 280g, 1× Black Honey 280g, 2× cookie jars (Kastengels & Nastar), 1× whole almond jar & glass honey server jar with wooden lid & dipper in a matte black rigid box with gold inner tray, branded gold ribbon & greeting card.',
    descId: '1× Madu Merah 280g, 1× Madu Hitam 280g, 2× toples kue (Kastengels & Nastar), 1× toples kacang almond utuh & botol saji madu kaca bertutup kayu & dipper dalam kotak hitam matte dengan tray emas, pita emas berlogo & kartu ucapan.'
  },
  {
    id: 'legacy',
    badge: 'Collector',
    badgeId: 'Kolektor',
    name: 'The Legacy Edition',
    nameId: 'The Legacy Edition',
    price: 3199000, // Adjust here if you decide on a new price
    images: ['h-legacy-1.jpg', 'h-legacy-2.jpg', 'h-grand-feast-1.jpg'],
    desc: '2× smoked glass cups & 2× matching saucers, 1× Red Honey 280g, 1× Black Honey 280g, 2× cookie jars (Kastengels & Nastar) & glass honey server jar with wooden lid & dipper in a matte black rigid box with gold inner tray, branded gold ribbon & greeting card.',
    descId: '2× cangkir kaca smoked & 2× tatakan serasi, 1× Madu Merah 280g, 1× Madu Hitam 280g, 2× toples kue (Kastengels & Nastar) & botol saji madu kaca bertutup kayu & dipper dalam kotak hitam matte dengan tray emas, pita emas berlogo & kartu ucapan.'
  }
];

const RECYCLE_RATES = { g900: 10, g460: 7, g280: 5, pet: 5 };
const COURIER_OPTIONS = [
  'GoSend Instant / Same Day',
  'J&T Express',
  'JNE Regular / YES',
  'SPX Express'
];
const PAYMENT_OPTIONS = [
  'Bank Transfer (BCA / Mandiri)',
  'QRIS',
  'GoPay',
  'DANA',
  'OVO',
  'ShopeePay'
];

// ---------------- I18N (EN / ID) ----------------
const I18N = {
  en: {
    bag: 'Bag', search_ph: 'Search red, black, 280g, glass...',
    club_kicker: 'Apiary Club', club_banner_t: 'Welcome 10% OFF + Eco Rewards',
    club_banner_s: 'Recycle empty jars for a free 140g + 20% off', join_btn: 'Join →',
    f_all: 'All', f_black: 'Black', f_red: 'Red', f_glass: 'Glass',
    lab_title: 'Lab-Tested Purity • 100% Halal',
    lab_sub: 'Raw wild Baduy forest harvest • Zero additives',
    details: 'Details ›', lab_chip: 'Lab & Halal',
    nav_shop: 'Shop', nav_hampers: 'Hampers', nav_club: 'Club', nav_account: 'Account',
    hampers_title: 'Hampers', hampers_sub: 'Hand-packed raw Baduy forest honey gift sets for every occasion.',
    club_title: 'Apiary Club', club_sub: 'Member card, welcome discount & bottle recycling loop.',
    account_title: 'Account',
    your_bag: 'Your Bag', bag_empty_t: 'Your bag is feeling lonely 🍯',
    bag_empty_s: 'Add a jar of raw wild honey or a gift hamper to get started.',
    add_more_honey: '＋ Add More Honey', add_more_hamper: '＋ Add Hampers',
    quick_add: 'Quick add 140g starter jars',
    promo_ph: 'Enter personal promo code', apply: 'Apply', remove: 'Remove',
    subtotal: 'Items Subtotal', discount: 'Promo Discount',
    shipping: 'Shipping Fee', shipping_tbd: 'Calculated by location',
    shipping_note: 'No fixed shipping guess! We confirm exact courier cost from Bandung via WhatsApp before you transfer.',
    items_total: 'Items Total (excl. shipping)',
    delivery_details: 'Delivery Details',
    full_name: 'Recipient Full Name', phone_ph: 'WhatsApp No. (e.g. 0812...)',
    email_ph: 'Email (for order updates & OTP)', address_ph: 'Full street address, district, city & postal code',
    courier: 'Preferred Courier', payment: 'Payment Method',
    schedule_opt: 'Schedule Delivery Date (Optional)',
    note_opt: 'Order Note / Greeting Card (Optional)',
    submit_order: 'Place Order & Confirm on WhatsApp →',
    custom_builder: 'Build a Custom Gift Box',
    custom_sub: 'Pick your box style, two 280g jars, and an optional card note.'
  },
  id: {
    bag: 'Keranjang', search_ph: 'Cari merah, hitam, 280g, kaca...',
    club_kicker: 'Klub Apiary', club_banner_t: 'Diskon Member 10% + Poin Daur Ulang',
    club_banner_s: 'Tukar botol kosong dapat 140g gratis + 20% off', join_btn: 'Gabung →',
    f_all: 'Semua', f_black: 'Hitam', f_red: 'Merah', f_glass: 'Kaca',
    lab_title: 'Lulus Uji Lab • 100% Halal',
    lab_sub: 'Panen liar hutan Baduy murni • Tanpa campuran',
    details: 'Detail ›', lab_chip: 'Lab & Halal',
    nav_shop: 'Toko', nav_hampers: 'Hampers', nav_club: 'Klub', nav_account: 'Akun',
    hampers_title: 'Hampers', hampers_sub: 'Set hadiah madu hutan Baduy murni yang dikemas rapi untuk segala momen.',
    club_title: 'Klub Apiary', club_sub: 'Kartu member, diskon selamat datang & program daur ulang botol.',
    account_title: 'Akun',
    your_bag: 'Keranjangmu', bag_empty_t: 'Keranjangmu masih sepi 🍯',
    bag_empty_s: 'Tambahkan madu hutan murni atau hampers cantik untuk mulai belanja.',
    add_more_honey: '＋ Tambah Madu Lain', add_more_hamper: '＋ Tambah Hampers',
    quick_add: 'Tambah cepat ukuran 140g',
    promo_ph: 'Masukkan kode promo pribadi', apply: 'Pakai', remove: 'Hapus',
    subtotal: 'Subtotal Barang', discount: 'Diskon Promo',
    shipping: 'Ongkos Kirim', shipping_tbd: 'Dihitung sesuai lokasi',
    shipping_note: 'Tanpa tebak-tebakan ongkir! Kami konfirmasi ongkir asli dari Bandung via WhatsApp sebelum kamu transfer.',
    items_total: 'Total Barang (belum ongkir)',
    delivery_details: 'Detail Pengiriman',
    full_name: 'Nama Lengkap Penerima', phone_ph: 'No. WhatsApp (cth: 0812...)',
    email_ph: 'Email (untuk info pesanan & OTP)', address_ph: 'Alamat lengkap, kecamatan, kota & kode pos',
    courier: 'Kurir Pilihan', payment: 'Metode Pembayaran',
    schedule_opt: 'Jadwal Tanggal Kirim (Opsional)',
    note_opt: 'Catatan / Kartu Ucapan (Opsional)',
    submit_order: 'Buat Pesanan & Konfirmasi di WhatsApp →',
    custom_builder: 'Rakit Kotak Hadiah Sendiri',
    custom_sub: 'Pilih model kotak, dua toples 280g, dan catatan kartu ucapan.'
  }
};

// ---------------- STATE ----------------
function defaultState() {
  return {
    lang: localStorage.getItem('bf_lang') === 'id' ? 'id' : 'en',
    theme: localStorage.getItem('bf_theme') === 'dark' ? 'dark' : 'light',
    tab: 'shop',
    filter: 'all',
    search: '',
    bag: [], // { key, kind, id, name, price, qty, img, meta? }
    activePromo: null, // { code, discount, freeShipping, source } — validated by Apps Script
    myPromos: [],      // personal unused single-use codes returned by server sync
    profile: {
      firstName: '', lastName: '', email: '', phone: '', address: '', avatar: '',
      emailVerified: false, phoneVerified: false, waVerifyCode: ''
    },
    member: { cardNo: '', joinedDate: '' },
    orders: [],
    recycleClaims: [],
    recycleCounts: { g900: 0, g460: 0, g280: 0, pet: 0 },
    recycleReward: 'Red Honey 140g',
    activityTab: 'ongoing',     // 'history' | 'ongoing' | 'scheduled' | 'draft'
    activityFilter: 'all',      // 'all' | 'orders' | 'hampers' | 'recycling'
    activityStatusFilter: 'all',
    settings: {
      remindersEnabled: true,
      lastNudgeAt: 0,
      lastNudgeKey: ''
    },
    sync: { lastSyncedAt: '', status: 'idle' },
    checkoutDraft: {
      recipientName: '', recipientPhone: '', email: '', address: '',
      courier: COURIER_OPTIONS[0], payment: PAYMENT_OPTIONS[0],
      scheduledDate: '', note: ''
    },
    customBox: { style: 'matte', jar1: 'r280', jar2: 'b280', note: '' }
  };
}

let state = loadState();
let _nudgeTimer = null;
let _nudgeHideTimer = null;
let _currentNudgeAction = null;
let _gisLoaded = false;
let _lastActivitySyncMs = 0;

function loadState() {
  const base = defaultState();
  try {
    const saved = localStorage.getItem(CONFIG.STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return deepMerge(base, parsed);
    }
    // Gentle migration from v14 if customer already had profile / bag / cardNo saved
    for (const oldKey of CONFIG.LEGACY_STATE_KEYS) {
      const oldRaw = localStorage.getItem(oldKey);
      if (!oldRaw) continue;
      const old = JSON.parse(oldRaw);
      if (old.profile) {
        base.profile.firstName = old.profile.firstName || '';
        base.profile.lastName = old.profile.lastName || '';
        base.profile.email = old.profile.email || '';
        base.profile.phone = old.profile.phone || '';
        base.profile.address = old.profile.address || '';
        base.profile.avatar = old.profile.avatar || '';
        base.profile.emailVerified = Boolean(old.profile.googleVerified);
      }
      if (old.member?.cardNo) {
        base.member.cardNo = old.member.cardNo;
        base.member.joinedDate = old.member.joinedDate || '';
      }
      if (Array.isArray(old.orders)) base.orders = old.orders;
      break;
    }
  } catch (_) {}
  return base;
}

function deepMerge(target, src) {
  if (!src || typeof src !== 'object') return target;
  const out = Array.isArray(target) ? [...target] : { ...target };
  Object.keys(src).forEach((k) => {
    const tv = target[k];
    const sv = src[k];
    if (sv && typeof sv === 'object' && !Array.isArray(sv) && tv && typeof tv === 'object' && !Array.isArray(tv)) {
      out[k] = deepMerge(tv, sv);
    } else if (sv !== undefined) {
      out[k] = sv;
    }
  });
  return out;
}

function saveState() {
  try {
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem('bf_lang', state.lang);
    localStorage.setItem('bf_theme', state.theme);
  } catch (_) {}
}

// ---------------- HELPERS ----------------
function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function formatRp(num) {
  const n = Math.max(0, Math.round(Number(num) || 0));
  return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
function normalizePhone(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.startsWith('0')) d = '62' + d.slice(1);
  else if (d.startsWith('8')) d = '62' + d;
  return d;
}
function firstNameOrFriend() {
  const fn = (state.profile.firstName || state.checkoutDraft.recipientName || '').trim().split(/\s+/)[0];
  return fn || (state.lang === 'id' ? 'Kak' : 'Honey Lover');
}
function nowTimeShort() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta'
    }).format(new Date());
  } catch (_) {
    return new Date().toTimeString().slice(0, 5);
  }
}
function todayDateShort() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta'
    }).format(new Date());
  } catch (_) {
    return new Date().toDateString().slice(4);
  }
}
function safeImgFallback(el) {
  el.onerror = null;
  el.src = CONFIG.LOGO_SRC;
}
function avatarImgFallback(el) {
  const fallback = document.createElement('div');
  const sizeCls = el.dataset.size || 'w-14 h-14';
  fallback.className = `${sizeCls} rounded-full bg-forest text-white font-serif font-bold text-lg flex items-center justify-center shrink-0`;
  fallback.textContent = el.dataset.initials || 'BF';
  el.replaceWith(fallback);
}
function setHamperHeroImg(src) {
  const hero = document.getElementById('hamper-hero-img');
  if (hero && src) hero.src = src;
}
function showToast(msg, tone = 'forest') {
  const old = document.getElementById('bf-toast');
  if (old) old.remove();
  const colors = {
    forest: 'bg-forest text-white',
    danger: 'bg-red-700 text-white',
    info: 'bg-stone-900 text-white'
  };
  const el = document.createElement('div');
  el.id = 'bf-toast';
  el.className = `fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] px-4 py-2 rounded-full text-xs font-semibold shadow-lg max-w-[90vw] text-center transition-opacity ${colors[tone] || colors.forest}`;
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 2600);
}
function openWaLink(message) {
  const url = `https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
function sendWaVerifyToOwner() {
  if (!state.profile.waVerifyCode) return;
  openWaLink(`${state.profile.waVerifyCode} - please verify my WhatsApp number for Baduy Forest Honey (${state.member.cardNo || 'Member'})`);
}
function askHelpOnOrder(orderId) {
  openWaLink(`Halo Baduy Forest Honey, saya ingin tanya status pesanan ${orderId}.`);
}

// ---------------- APPS SCRIPT API CLIENT (CORS-safe text/plain POST) ----------------
async function apiGet(params) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${CONFIG.APPS_SCRIPT_URL}?${qs}`, { method: 'GET', cache: 'no-store' });
  if (!res.ok) throw new Error('Network error (' + res.status + ')');
  return res.json();
}
async function apiPost(payload) {
  const res = await fetch(CONFIG.APPS_SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Network error (' + res.status + ')');
  return res.json();
}

function getIdentifiers() {
  return {
    email: (state.profile.email || '').trim().toLowerCase(),
    phone: normalizePhone(state.profile.phone || state.checkoutDraft.recipientPhone || ''),
    cardNo: (state.member.cardNo || '').trim().toUpperCase()
  };
}

async function syncFromCloud(silent = true) {
  const ids = getIdentifiers();
  if (!ids.email && !ids.phone && !ids.cardNo) return { ok: false, skipped: true };
  state.sync.status = 'syncing';
  try {
    const data = await apiGet({ action: 'sync', ...ids });
    if (!data || !data.ok) throw new Error(data?.error || 'Sync failed');

    if (data.member) {
      const m = data.member;
      state.profile.email = m.email || state.profile.email;
      state.profile.phone = m.phone || state.profile.phone;
      state.profile.firstName = m.firstName || state.profile.firstName;
      state.profile.lastName = m.lastName || state.profile.lastName;
      state.profile.address = m.address || state.profile.address;
      state.profile.avatar = m.avatar || state.profile.avatar;
      state.profile.emailVerified = Boolean(m.emailVerified || state.profile.emailVerified);
      state.profile.phoneVerified = Boolean(m.phoneVerified);
      state.profile.waVerifyCode = m.waVerifyCode || state.profile.waVerifyCode;
      if (m.cardNo) state.member.cardNo = m.cardNo;
      if (m.joinedDate) state.member.joinedDate = m.joinedDate;
    }

    if (Array.isArray(data.orders)) {
      // Merge cloud orders (source of truth for status/timeline) + preserve unsynced local orders
      const cloudIds = new Set(data.orders.map((o) => String(o.id).toUpperCase()));
      const localOnly = state.orders.filter((o) => o.localPending && !cloudIds.has(String(o.id).toUpperCase()));
      state.orders = [...localOnly, ...data.orders];
    }

    if (Array.isArray(data.recycleClaims)) state.recycleClaims = data.recycleClaims;
    if (Array.isArray(data.myPromos)) {
      state.myPromos = data.myPromos;
      // Clear activePromo if server says it was already used/deactivated
      if (state.activePromo) {
        const activeCode = String(state.activePromo.code || '').toUpperCase();
        const stillValid = data.myPromos.some((p) => p && String(p.code || '').toUpperCase() === activeCode);
        if (!stillValid) state.activePromo = null;
      }
    }

    state.sync.status = 'ok';
    state.sync.lastSyncedAt = `${todayDateShort()}, ${nowTimeShort()} WIB`;
    saveState();
    rerenderCurrentView();
    if (!silent) showToast(state.lang === 'id' ? 'Data berhasil disinkronkan!' : 'Synced with cloud!');
    return { ok: true, data };
  } catch (err) {
    state.sync.status = 'error';
    saveState();
    if (!silent) showToast((state.lang === 'id' ? 'Gagal sinkron: ' : 'Sync error: ') + err.message, 'danger');
    return { ok: false, error: err.message };
  }
}

// ---------------- THEME, LANG & HEADER CONTROLS ----------------
function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = state.theme;
  const meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#141C18' : '#1E4330');
  const iconBtn = document.getElementById('bf-theme-btn');
  if (iconBtn) iconBtn.innerHTML = state.theme === 'dark' ? '☀️' : '🌙';
  saveState();
}

function toggleTheme() {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark');
}

function setLang(lang) {
  state.lang = lang === 'id' ? 'id' : 'en';
  document.documentElement.lang = state.lang;
  saveState();
  applyStaticTranslations();
  injectHeaderControls();
  rerenderCurrentView();
}

function injectHeaderControls() {
  const header = document.getElementById('app-header');
  if (!header) return;
  const bagBtn = header.querySelector('button[onclick="openBagModal()"]');
  if (!bagBtn) return;

  let wrap = document.getElementById('bf-header-controls');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'bf-header-controls';
    wrap.className = 'flex items-center gap-1.5 ml-auto shrink-0';
    header.insertBefore(wrap, bagBtn);
  }
  const enCls = state.lang === 'en' ? 'bg-forest text-white' : 'text-stone-500';
  const idCls = state.lang === 'id' ? 'bg-forest text-white' : 'text-stone-500';
  wrap.innerHTML = `
    <div class="flex items-center rounded-full border border-stone-200 bg-stone-50 p-0.5 text-[10px] font-bold">
      <button type="button" onclick="setLang('en')" class="px-2 py-0.5 rounded-full transition ${enCls}">EN</button>
      <button type="button" onclick="setLang('id')" class="px-2 py-0.5 rounded-full transition ${idCls}">ID</button>
    </div>
    <button id="bf-theme-btn" type="button" onclick="toggleTheme()" aria-label="Toggle dark mode"
      class="w-7 h-7 rounded-full border border-stone-200 bg-stone-50 flex items-center justify-center text-xs active:scale-95 transition">
      ${state.theme === 'dark' ? '☀️' : '🌙'}
    </button>
  `;
}

function applyStaticTranslations() {
  const bagBtnSpan = document.querySelector('header button[onclick="openBagModal()"] > span');
  if (bagBtnSpan) bagBtnSpan.textContent = t('bag');

  const searchEl = document.getElementById('search-input');
  if (searchEl) searchEl.placeholder = t('search_ph');

  const banner = document.querySelector('#view-shop .bg-forest');
  if (banner) {
    const kicker = banner.querySelector('span');
    const h2 = banner.querySelector('h2');
    const p = banner.querySelector('p');
    const btn = banner.querySelector('button');
    if (kicker) kicker.textContent = t('club_kicker');
    if (h2) h2.textContent = t('club_banner_t');
    if (p) p.textContent = t('club_banner_s');
    if (btn) btn.textContent = t('join_btn');
  }

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    const f = btn.dataset.filter;
    if (f === 'all') btn.textContent = t('f_all');
    if (f === 'black') btn.textContent = t('f_black');
    if (f === 'red') btn.textContent = t('f_red');
    if (f === 'glass') btn.textContent = t('f_glass');
  });

  const navLabels = { shop: 'nav_shop', hampers: 'nav_hampers', club: 'nav_club', account: 'nav_account' };
  Object.keys(navLabels).forEach((tab) => {
    const span = document.querySelector(`.nav-btn[data-tab="${tab}"] span`);
    if (span) span.textContent = t(navLabels[tab]);
  });

  const hH1 = document.querySelector('#view-hampers h1');
  const hP = document.querySelector('#view-hampers p');
  if (hH1) hH1.textContent = t('hampers_title');
  if (hP) hP.textContent = t('hampers_sub');

  const cH1 = document.querySelector('#view-club h1');
  const cP = document.querySelector('#view-club p');
  if (cH1) cH1.textContent = t('club_title');
  if (cP) cP.textContent = t('club_sub');

  const aH1 = document.querySelector('#view-account h1');
  if (aH1) aH1.textContent = t('account_title');
}

// ---------------- NAVIGATION ----------------
function switchTab(tab) {
  const valid = ['shop', 'hampers', 'club', 'account', 'activity', 'settings'];
  if (!valid.includes(tab)) tab = 'shop';
  state.tab = tab;

  valid.forEach((v) => {
    const sec = document.getElementById(`view-${v}`);
    if (sec) sec.classList.toggle('hidden', v !== tab);
  });

  // Highlight Account nav tab when viewing Activity / Settings sub-views
  const activeNav = (tab === 'activity' || tab === 'settings') ? 'account' : tab;
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    const isActive = btn.dataset.tab === activeNav;
    btn.classList.toggle('text-forest', isActive);
    btn.classList.toggle('font-semibold', isActive);
    btn.classList.toggle('text-stone-400', !isActive);
  });

  rerenderCurrentView();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function rerenderCurrentView() {
  updateBagCount();
  if (state.tab === 'shop') renderShop();
  else if (state.tab === 'hampers') renderHampers();
  else if (state.tab === 'club' && typeof renderClub === 'function') renderClub();
  else if (state.tab === 'account' && typeof renderAccount === 'function') renderAccount();
  else if (state.tab === 'activity' && typeof renderActivity === 'function') renderActivity();
  else if (state.tab === 'settings' && typeof renderSettings === 'function') renderSettings();
}

// ---------------- MODALS ----------------
function openDetailModal(html) {
  const modal = document.getElementById('detail-modal');
  const body = document.getElementById('detail-modal-body');
  if (!modal || !body) return;
  body.innerHTML = html;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeDetailModal() {
  const modal = document.getElementById('detail-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}
function openBagModal() {
  const modal = document.getElementById('bag-modal');
  const title = document.getElementById('bag-modal-title');
  if (!modal) return;
  if (title) title.textContent = t('your_bag');
  renderBagModal();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeBagModal() {
  const modal = document.getElementById('bag-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// ---------------- SHOP VIEW (Single 🔬 & shows Black 140g = Rp 55.000) ----------------
function ensureTrustBanner() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  let banner = document.getElementById('bf-trust-banner');
  if (!banner) {
    banner = document.createElement('button');
    banner.id = 'bf-trust-banner';
    banner.type = 'button';
    banner.onclick = () => openLabModal();
    banner.className = 'w-full rounded-2xl border border-stone-200 bg-white px-3 py-2.5 flex items-center gap-2.5 shadow-xs text-left active:scale-[0.99] transition';
    grid.parentNode.insertBefore(banner, grid);
  }
  banner.innerHTML = `
    <span class="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center text-base shrink-0" aria-hidden="true">🔬</span>
    <span class="min-w-0 flex-1">
      <span class="block text-xs font-semibold text-stone-900 truncate">${esc(t('lab_title'))}</span>
      <span class="block text-[10px] text-stone-500 truncate">${esc(t('lab_sub'))}</span>
    </span>
    <span class="text-[11px] font-semibold text-forest shrink-0">${esc(t('details'))}</span>
  `;
}

function renderShop() {
  ensureTrustBanner();
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  // Update active pill styling
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    const active = btn.dataset.filter === state.filter;
    btn.classList.toggle('bg-forest', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('bg-white', !active);
    btn.classList.toggle('text-stone-700', !active);
  });

  const q = (state.search || '').trim().toLowerCase();
  const items = PRODUCTS.filter((p) => {
    if (state.filter === 'black' && p.type !== 'black') return false;
    if (state.filter === 'red' && p.type !== 'red') return false;
    if (state.filter === 'glass' && p.pack !== 'glass') return false;
    if (!q) return true;
    return `${p.name} ${p.type} ${p.pack} ${p.weight}g ${p.nectar_en} ${p.nectar_id}`.toLowerCase().includes(q);
  });

  if (!items.length) {
    grid.innerHTML = `
      <div class="col-span-2 rounded-2xl border border-stone-200 bg-white p-8 text-center">
        <div class="text-2xl mb-1">🐝</div>
        <p class="text-xs text-stone-500">${state.lang === 'id' ? 'Produk tidak ditemukan. Coba kata lain!' : 'No honey jars match that search.'}</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map((p) => {
    const nectar = state.lang === 'id' ? p.nectar_id : p.nectar_en;
    const typeLabel = p.type === 'red' ? (state.lang === 'id' ? 'Merah' : 'Red') : (state.lang === 'id' ? 'Hitam' : 'Black');
    const packLabel = p.pack === 'glass' ? (state.lang === 'id' ? 'Kaca' : 'Glass') : 'PET';
    const typePillCls = p.type === 'red' ? 'bg-amber-900/80 text-amber-50' : 'bg-stone-900/80 text-white';
    return `
      <article class="rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-xs flex flex-col">
        <div onclick="openProductModal('${p.id}')" class="relative aspect-square bg-stone-100 cursor-pointer overflow-hidden">
          <img src="${p.img}" alt="${esc(p.name)}" loading="lazy" onerror="safeImgFallback(this)" class="w-full h-full object-cover" />
          <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold ${typePillCls}">${typeLabel}</span>
          <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-bold bg-stone-900/75 text-white">${packLabel}</span>
          <span class="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-semibold bg-emerald-950/80 text-emerald-50">✓ ${esc(t('lab_chip'))}</span>
        </div>
        <div class="p-2.5 flex-1 flex flex-col">
          <h3 onclick="openProductModal('${p.id}')" class="font-serif text-[16px] leading-tight font-semibold text-stone-900 cursor-pointer">${esc(p.name)}</h3>
          <p class="text-[10px] text-stone-500 mt-0.5 line-clamp-1">${esc(nectar)}</p>
          <div class="mt-auto pt-2.5 flex items-center justify-between gap-1">
            <span class="text-xs font-bold text-stone-900">${formatRp(p.price)}</span>
            <button type="button" onclick="addProductToBag('${p.id}')" aria-label="Add ${esc(p.name)}"
              class="w-7 h-7 rounded-full bg-forest text-white text-sm font-bold flex items-center justify-center shadow-xs active:scale-90 transition">＋</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function openProductModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const nectar = state.lang === 'id' ? p.nectar_id : p.nectar_en;
  const desc = state.lang === 'id' ? p.desc_id : p.desc_en;
  openDetailModal(`
    <div class="space-y-3">
      <div class="relative rounded-2xl overflow-hidden bg-stone-100 aspect-[4/3]">
        <img src="${p.img}" alt="${esc(p.name)}" onerror="safeImgFallback(this)" class="w-full h-full object-cover" />
        <button type="button" onclick="closeDetailModal()" class="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/55 text-white text-xs font-bold">✕</button>
      </div>
      <div>
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-serif text-2xl font-semibold text-stone-900">${esc(p.name)}</h2>
          <span class="text-sm font-bold text-forest">${formatRp(p.price)}</span>
        </div>
        <p class="text-[11px] font-semibold text-stone-500 mt-0.5">${esc(nectar)} • ${p.pack === 'glass' ? (state.lang === 'id' ? 'Toples/Botol Kaca' : 'Glass Jar/Bottle') : 'Food-grade PET'}</p>
        <p class="text-xs text-stone-600 leading-relaxed mt-2">${esc(desc)}</p>
      </div>
      <div class="rounded-xl bg-emerald-50 px-3 py-2 text-[11px] text-stone-700 flex items-center gap-2">
        <span>✓</span>
        <span>${state.lang === 'id' ? 'Murni tanpa campuran • Lulus uji lab • Bersertifikat Halal' : 'Raw & unadulterated • Lab-tested annually • Halal-certified'}</span>
      </div>
      <div class="flex gap-2 pt-1">
        <button type="button" onclick="addProductToBag('${p.id}'); closeDetailModal();"
          class="flex-1 py-2.5 rounded-full bg-forest text-white text-xs font-semibold active:scale-[0.99] transition">
          ${state.lang === 'id' ? 'Tambah ke Keranjang' : 'Add to Bag'} • ${formatRp(p.price)}
        </button>
        <button type="button" onclick="addProductToBag('${p.id}'); closeDetailModal(); openBagModal();"
          class="px-4 py-2.5 rounded-full border border-stone-200 bg-white text-stone-800 text-xs font-semibold">
          ${state.lang === 'id' ? 'Beli' : 'Buy'}
        </button>
      </div>
    </div>
  `);
}

function openLabModal() {
  openDetailModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-stone-900">${esc(t('lab_title'))}</h2>
        <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 text-xs font-bold">✕</button>
      </div>
      <p class="text-xs text-stone-600 leading-relaxed">
        ${state.lang === 'id'
          ? 'Setiap panen madu liar Baduy diuji di laboratorium secara berkala untuk memastikan kemurnian alami, tanpa gula tambahan, tanpa sirup, dan tersertifikasi Halal Indonesia.'
          : 'Every wild Baduy forest harvest undergoes annual laboratory purity testing to verify raw quality with zero added sugars, syrups, or preservatives—and holds official Halal Indonesia certification.'}
      </p>
      <div class="rounded-2xl border border-stone-200 bg-stone-50 p-3 space-y-2 text-xs text-stone-700">
        <div class="flex justify-between"><span>${state.lang === 'id' ? 'Asal Panen' : 'Origin'}</span><strong class="text-stone-900">Hutan Baduy, Banten</strong></div>
        <div class="flex justify-between"><span>${state.lang === 'id' ? 'Jenis Pengolahan' : 'Processing'}</span><strong class="text-stone-900">${state.lang === 'id' ? 'Murni / Tanpa Pemanasan' : 'Raw / Unheated'}</strong></div>
        <div class="flex justify-between"><span>${state.lang === 'id' ? 'Sertifikasi' : 'Certification'}</span><strong class="text-forest">Lab-Tested &amp; Halal</strong></div>
      </div>
      <button type="button" onclick="openWaLink('Halo Baduy Forest Honey, boleh saya lihat dokumen hasil uji lab & sertifikat Halal?')"
        class="w-full py-2.5 rounded-full bg-forest text-white text-xs font-semibold">
        ${state.lang === 'id' ? 'Minta Dokumen Uji Lab via WhatsApp →' : 'Request Lab Report on WhatsApp →'}
      </button>
    </div>
  `);
}

// ---------------- HAMPERS & CUSTOM GIFT BUILDER ----------------
function renderHampers() {
  const list = document.getElementById('hampers-list');
  if (!list) return;

  const customCard = `
    <div class="rounded-2xl border border-forest/30 bg-emerald-50 p-3.5 space-y-2.5">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-forest">${state.lang === 'id' ? 'Kustomisasi' : 'Custom Builder'}</span>
          <h3 class="font-serif text-xl font-semibold text-stone-900 leading-tight">${esc(t('custom_builder'))}</h3>
          <p class="text-[11px] text-stone-600 mt-0.5">${esc(t('custom_sub'))}</p>
        </div>
        <span class="text-xs font-bold text-forest shrink-0">${state.lang === 'id' ? 'Mulai' : 'From'} Rp 225.000</span>
      </div>
      <button type="button" onclick="openCustomBoxModal()"
        class="w-full py-2 rounded-full bg-forest text-white text-xs font-semibold active:scale-[0.99] transition">
        ${state.lang === 'id' ? 'Mulai Rakit Kotak →' : 'Start Building →'}
      </button>
    </div>
  `;

  const cards = HAMPERS.map((h) => {
    const title = state.lang === 'id' ? (h.nameId || h.name) : h.name;
    const badge = state.lang === 'id' ? (h.badgeId || h.badge) : h.badge;
    const desc = state.lang === 'id' ? (h.descId || h.desc) : h.desc;
    const hero = (h.images && h.images[0]) || CONFIG.LOGO_SRC;
    return `
      <article class="rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-xs">
        <div onclick="openHamperModal('${h.id}')" class="relative aspect-[16/10] bg-stone-100 cursor-pointer overflow-hidden">
          <img src="${esc(hero)}" alt="${esc(title)}" loading="lazy" onerror="safeImgFallback(this)" class="w-full h-full object-cover" />
          <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-forest/90 text-white text-[10px] font-bold">${esc(badge)}</span>
        </div>
        <div class="p-3 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <h3 onclick="openHamperModal('${h.id}')" class="font-serif text-xl font-semibold text-stone-900 leading-tight cursor-pointer">${esc(title)}</h3>
            <span class="text-xs font-bold text-forest shrink-0">${formatRp(h.price)}</span>
          </div>
          <p class="text-[11px] text-stone-600">${esc(desc)}</p>
          <button type="button" onclick="addHamperToBag('${h.id}')"
            class="w-full py-2 rounded-full bg-forest text-white text-xs font-semibold active:scale-[0.99] transition">
            ${state.lang === 'id' ? 'Tambah ke Keranjang' : 'Add Hamper to Bag'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  list.innerHTML = customCard + cards;
}

function openHamperModal(id) {
  const h = HAMPERS.find((x) => x.id === id);
  if (!h) return;
  const title = state.lang === 'id' ? (h.nameId || h.name) : h.name;
  const desc = state.lang === 'id' ? (h.descId || h.desc) : h.desc;
  const images = Array.isArray(h.images) && h.images.length ? h.images : [CONFIG.LOGO_SRC];
  const thumbs = images.length > 1
    ? `<div class="flex gap-2 overflow-x-auto no-scrollbar">${images.map((im) => `<img src="${esc(im)}" data-src="${esc(im)}" onerror="safeImgFallback(this)" class="w-16 h-16 rounded-xl object-cover border border-stone-200 shrink-0 cursor-pointer" onclick="setHamperHeroImg(this.dataset.src)" />`).join('')}</div>`
    : '';
  openDetailModal(`
    <div class="space-y-3">
      <div class="relative rounded-2xl overflow-hidden bg-stone-100 aspect-[4/3]">
        <img id="hamper-hero-img" src="${esc(images[0])}" alt="${esc(title)}" onerror="safeImgFallback(this)" class="w-full h-full object-cover" />
        <button type="button" onclick="closeDetailModal()" class="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/55 text-white text-xs font-bold">✕</button>
      </div>
      ${thumbs}
      <div class="flex items-start justify-between gap-2">
        <h2 class="font-serif text-2xl font-semibold text-stone-900">${esc(title)}</h2>
        <span class="text-sm font-bold text-forest shrink-0">${formatRp(h.price)}</span>
      </div>
      <p class="text-xs text-stone-600 leading-relaxed">${esc(desc)}</p>
      <p class="text-[11px] text-stone-500">${state.lang === 'id' ? 'Bisa dijadwalkan tanggal kirim saat checkout (cocok untuk ulang tahun, Lebaran & kado kantor).' : 'Tip: You can pick a scheduled delivery date right inside checkout for birthdays & corporate gifting.'}</p>
      <button type="button" onclick="addHamperToBag('${h.id}'); closeDetailModal();"
        class="w-full py-2.5 rounded-full bg-forest text-white text-xs font-semibold">
        ${state.lang === 'id' ? 'Tambah ke Keranjang' : 'Add to Bag'} • ${formatRp(h.price)}
      </button>
    </div>
  `);
}

function openCustomBoxModal() {
  const cb = state.customBox;
  const price = cb.style === 'ivory' ? 250000 : 225000;
  const jarOpts = [
    { id: 'r280', label: 'Red Honey 280g' },
    { id: 'b280', label: 'Black Honey 280g' }
  ];
  openDetailModal(`
    <div class="space-y-3.5">
      <div class="flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-stone-900">${esc(t('custom_builder'))}</h2>
        <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 text-xs font-bold">✕</button>
      </div>
      <div class="space-y-1.5">
        <label class="text-[11px] font-semibold text-stone-700">${state.lang === 'id' ? 'Pilih Model Kotak' : 'Box Style'}</label>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="state.customBox.style='matte'; saveState(); openCustomBoxModal();"
            class="p-2.5 rounded-xl border text-left text-xs ${cb.style === 'matte' ? 'border-forest bg-emerald-50 font-semibold' : 'border-stone-200 bg-white'}">
            <div>Matte Black</div><div class="text-[10px] text-stone-500">Rp 225.000</div>
          </button>
          <button type="button" onclick="state.customBox.style='ivory'; saveState(); openCustomBoxModal();"
            class="p-2.5 rounded-xl border text-left text-xs ${cb.style === 'ivory' ? 'border-forest bg-emerald-50 font-semibold' : 'border-stone-200 bg-white'}">
            <div>Embossed Ivory</div><div class="text-[10px] text-stone-500">Rp 250.000</div>
          </button>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block text-[11px] font-semibold text-stone-700 mb-1">${state.lang === 'id' ? 'Toples 1' : 'Jar 1'}</label>
          <select onchange="state.customBox.jar1=this.value; saveState();" class="w-full rounded-xl border border-stone-200 bg-white px-2.5 py-2 text-xs">
            ${jarOpts.map((j) => `<option value="${j.id}" ${cb.jar1 === j.id ? 'selected' : ''}>${j.label}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-stone-700 mb-1">${state.lang === 'id' ? 'Toples 2' : 'Jar 2'}</label>
          <select onchange="state.customBox.jar2=this.value; saveState();" class="w-full rounded-xl border border-stone-200 bg-white px-2.5 py-2 text-xs">
            ${jarOpts.map((j) => `<option value="${j.id}" ${cb.jar2 === j.id ? 'selected' : ''}>${j.label}</option>`).join('')}
          </select>
        </div>
      </div>
      <div>
        <label class="block text-[11px] font-semibold text-stone-700 mb-1">${state.lang === 'id' ? 'Pesan Kartu Ucapan (Opsional)' : 'Greeting Card Note (Optional)'}</label>
        <input type="text" value="${esc(cb.note)}" oninput="state.customBox.note=this.value; saveState();"
          placeholder="${state.lang === 'id' ? 'Cth: Selamat ulang tahun...' : 'e.g. Happy Birthday!'}"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
      </div>
      <button type="button" onclick="addCustomBoxToBag()"
        class="w-full py-2.5 rounded-full bg-forest text-white text-xs font-semibold">
        ${state.lang === 'id' ? 'Masukkan Kotak Kustom' : 'Add Custom Box'} • ${formatRp(price)}
      </button>
    </div>
  `);
}

// ---------------- BAG, ADD-MORE FLOW & DYNAMIC LOCATION-BASED CHECKOUT ----------------
function updateBagCount() {
  const count = state.bag.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
  const el = document.getElementById('bag-count');
  if (el) el.textContent = String(count);
}

function addProductToBag(id, silent = false) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const key = `p:${p.id}`;
  const existing = state.bag.find((x) => x.key === key);
  if (existing) existing.qty += 1;
  else state.bag.push({ key, kind: 'product', id: p.id, name: p.name, price: p.price, qty: 1, img: p.img });
  saveState();
  updateBagCount();
  if (!silent) showToast(`+1 ${p.name}`);
}

function addHamperToBag(id, silent = false) {
  const h = HAMPERS.find((x) => x.id === id);
  if (!h) return;
  const key = `h:${h.id}`;
  const img = (h.images && h.images[0]) || CONFIG.LOGO_SRC;
  const existing = state.bag.find((x) => x.key === key);
  if (existing) existing.qty += 1;
  else state.bag.push({ key, kind: 'hamper', id: h.id, name: h.name, price: h.price, qty: 1, img });
  saveState();
  updateBagCount();
  if (!silent) showToast(`+1 ${h.name}`);
}

function addCustomBoxToBag() {
  const cb = state.customBox;
  const price = cb.style === 'ivory' ? 250000 : 225000;
  const boxName = cb.style === 'ivory' ? 'Embossed Ivory' : 'Matte Black';
  const j1 = cb.jar1 === 'b280' ? 'Black 280g' : 'Red 280g';
  const j2 = cb.jar2 === 'b280' ? 'Black 280g' : 'Red 280g';
  const cleanNote = (cb.note || '').trim();
  const notePart = cleanNote ? ` | Card: ${cleanNote}` : '';
  const name = `Custom Box (${boxName}: ${j1} + ${j2})`;
  const key = `c:${cb.style}:${cb.jar1}:${cb.jar2}:${cleanNote}`;
  const existing = state.bag.find((x) => x.key === key);
  if (existing) existing.qty += 1;
  else {
    state.bag.push({
      key, kind: 'hamper', id: 'custom-box', name, price, qty: 1,
      img: cb.style === 'ivory' ? 'h-duo-ivory-1.jpg' : 'h-duo-black.jpg',
      meta: notePart.trim()
    });
  }
  saveState();
  updateBagCount();
  closeDetailModal();
  showToast('+1 Custom Gift Box');
}

function changeBagQtyAt(idx, delta) {
  if (idx < 0 || idx >= state.bag.length) return;
  state.bag[idx].qty += delta;
  if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
  saveState();
  updateBagCount();
  renderBagModal();
}

function removeBagItemAt(idx) {
  if (idx < 0 || idx >= state.bag.length) return;
  state.bag.splice(idx, 1);
  saveState();
  updateBagCount();
  renderBagModal();
}

function changeBagQty(key, delta) {
  const idx = state.bag.findIndex((x) => x.key === key);
  if (idx >= 0) changeBagQtyAt(idx, delta);
}

function removeBagItem(key) {
  const idx = state.bag.findIndex((x) => x.key === key);
  if (idx >= 0) removeBagItemAt(idx);
}

function continueShopping(targetTab) {
  closeBagModal();
  switchTab(targetTab);
}

function getBagTotals() {
  const subtotal = state.bag.reduce((sum, it) => sum + (Number(it.price) || 0) * (Number(it.qty) || 0), 0);
  const pct = state.activePromo ? (Number(state.activePromo.discount) || 0) : 0;
  const discount = pct > 0 ? Math.round(subtotal * (pct / 100)) : 0;
  const itemsTotal = Math.max(0, subtotal - discount);
  return { subtotal, discount, itemsTotal, pct };
}

async function applyPromoFromCheckout() {
  const input = document.getElementById('checkout-promo-input');
  const code = (input ? input.value : '').trim().toUpperCase();
  if (!code) { showToast(t('promo_ph'), 'info'); return; }
  const btn = document.getElementById('checkout-promo-btn');
  if (btn) { btn.disabled = true; btn.textContent = '...'; }
  try {
    const ids = getIdentifiers();
    const res = await apiGet({ action: 'validatePromo', code, ...ids });
    if (res && res.ok && res.valid && res.promo) {
      state.activePromo = res.promo;
      saveState();
      showToast(`✓ ${res.promo.code} (${res.promo.discount}% OFF)`);
      renderBagModal();
    } else {
      showToast(res?.error || (state.lang === 'id' ? 'Kode promo tidak valid.' : 'Invalid promo code.'), 'danger');
    }
  } catch (err) {
    showToast((state.lang === 'id' ? 'Gagal cek promo: ' : 'Promo check failed: ') + err.message, 'danger');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = t('apply'); }
  }
}

function clearActivePromo() {
  state.activePromo = null;
  saveState();
  renderBagModal();
}

function renderBagModal() {
  const body = document.getElementById('bag-modal-body');
  if (!body) return;

  if (!state.bag.length) {
    body.innerHTML = `
      <div class="py-8 text-center space-y-3">
        <div class="text-4xl">🍯</div>
        <h3 class="font-serif text-xl font-semibold text-stone-900">${esc(t('bag_empty_t'))}</h3>
        <p class="text-xs text-stone-500 max-w-xs mx-auto">${esc(t('bag_empty_s'))}</p>
        <div class="flex gap-2 justify-center pt-2">
          <button type="button" onclick="continueShopping('shop')" class="px-4 py-2 rounded-full bg-forest text-white text-xs font-semibold">${esc(t('add_more_honey'))}</button>
          <button type="button" onclick="continueShopping('hampers')" class="px-4 py-2 rounded-full border border-stone-200 bg-white text-stone-800 text-xs font-semibold">${esc(t('add_more_hamper'))}</button>
        </div>
      </div>
    `;
    return;
  }

  // Prefill checkout fields from verified profile if blank
  const d = state.checkoutDraft;
  if (!d.recipientName && (state.profile.firstName || state.profile.lastName)) {
    d.recipientName = `${state.profile.firstName} ${state.profile.lastName}`.trim();
  }
  if (!d.recipientPhone && state.profile.phone) d.recipientPhone = state.profile.phone;
  if (!d.email && state.profile.email) d.email = state.profile.email;
  if (!d.address && state.profile.address) d.address = state.profile.address;

  const { subtotal, discount, itemsTotal, pct } = getBagTotals();

  const itemsHtml = state.bag.map((it, idx) => `
    <div class="flex items-center gap-2.5 py-2.5 border-b border-stone-100">
      <img src="${esc(it.img)}" alt="${esc(it.name)}" onerror="safeImgFallback(this)" class="w-12 h-12 rounded-xl object-cover border border-stone-200 shrink-0" />
      <div class="min-w-0 flex-1">
        <div class="text-xs font-semibold text-stone-900 truncate">${esc(it.name)}</div>
        <div class="text-[11px] text-stone-500">${formatRp(it.price)}</div>
      </div>
      <div class="flex items-center gap-1 shrink-0">
        <button type="button" onclick="changeBagQtyAt(${idx}, -1)" class="w-6 h-6 rounded-full bg-stone-100 text-stone-800 text-xs font-bold">−</button>
        <span class="w-5 text-center text-xs font-bold">${it.qty}</span>
        <button type="button" onclick="changeBagQtyAt(${idx}, 1)" class="w-6 h-6 rounded-full bg-stone-100 text-stone-800 text-xs font-bold">＋</button>
        <button type="button" onclick="removeBagItemAt(${idx})" aria-label="Remove item" class="ml-1 w-6 h-6 rounded-full bg-red-50 text-red-600 text-[10px]">🗑</button>
      </div>
    </div>
  `).join('');

  const quick140 = ['r140', 'b140'].filter((id) => !state.bag.some((x) => x.id === id)).map((id) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return `<button type="button" onclick="addProductToBag('${p.id}', true); renderBagModal();"
      class="flex-1 px-2.5 py-1.5 rounded-xl border border-stone-200 bg-stone-50 text-[10px] font-semibold text-stone-800 text-left flex items-center justify-between gap-1">
      <span class="truncate">${p.type === 'red' ? 'Red' : 'Black'} 140g</span>
      <span class="text-forest shrink-0">＋ ${formatRp(p.price)}</span>
    </button>`;
  }).join('');

  const personalPromoChip = (!state.activePromo && state.myPromos.length)
    ? `<div class="flex flex-wrap gap-1.5 pt-1">${state.myPromos.map((mp, idx) => `
        <button type="button" onclick="applyPersonalPromo(${idx}, false)"
          class="px-2.5 py-1 rounded-full bg-emerald-50 border border-forest/30 text-[10px] font-semibold text-forest">
          Tap to use: ${esc(mp.code)} (${mp.discount}% OFF)
        </button>`).join('')}
      </div>`
    : '';

  body.innerHTML = `
    <div class="space-y-4">
      <div>${itemsHtml}</div>

      <!-- Add More Items BEFORE Submitting -->
      <div class="space-y-2">
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="continueShopping('shop')"
            class="py-2 rounded-xl border border-dashed border-forest/50 bg-emerald-50 text-forest text-[11px] font-semibold">
            ${esc(t('add_more_honey'))}
          </button>
          <button type="button" onclick="continueShopping('hampers')"
            class="py-2 rounded-xl border border-dashed border-stone-300 bg-stone-50 text-stone-700 text-[11px] font-semibold">
            ${esc(t('add_more_hamper'))}
          </button>
        </div>
        ${quick140 ? `<div><div class="text-[10px] text-stone-400 mb-1">${esc(t('quick_add'))}</div><div class="flex gap-2">${quick140}</div></div>` : ''}
      </div>

      <!-- Server-Validated Promo Input -->
      <div class="rounded-2xl border border-stone-200 bg-stone-50 p-3 space-y-1.5">
        ${state.activePromo
          ? `<div class="flex items-center justify-between gap-2">
              <div class="text-xs font-semibold text-forest">✓ ${esc(state.activePromo.code)} (${pct}% OFF)</div>
              <button type="button" onclick="clearActivePromo()" class="text-[11px] font-semibold text-red-600">${esc(t('remove'))}</button>
            </div>`
          : `<div class="flex gap-2">
              <input id="checkout-promo-input" type="text" placeholder="${esc(t('promo_ph'))}"
                class="flex-1 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs uppercase" />
              <button id="checkout-promo-btn" type="button" onclick="applyPromoFromCheckout()"
                class="px-3.5 py-2 rounded-xl bg-forest text-white text-xs font-semibold shrink-0">${esc(t('apply'))}</button>
            </div>${personalPromoChip}`
        }
      </div>

      <!-- Dynamic Totals (NO guessed shipping!) -->
      <div class="rounded-2xl border border-stone-200 bg-white p-3 space-y-1.5 text-xs">
        <div class="flex justify-between text-stone-600"><span>${esc(t('subtotal'))}</span><span>${formatRp(subtotal)}</span></div>
        ${discount > 0 ? `<div class="flex justify-between text-forest font-semibold"><span>${esc(t('discount'))} (${pct}%)</span><span>− ${formatRp(discount)}</span></div>` : ''}
        <div class="flex justify-between items-center text-stone-600">
          <span>${esc(t('shipping'))}</span>
          <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-semibold">${esc(t('shipping_tbd'))}</span>
        </div>
        <div class="pt-1.5 border-t border-stone-100 flex justify-between text-sm font-bold text-stone-900">
          <span>${esc(t('items_total'))}</span><span>${formatRp(itemsTotal)}</span>
        </div>
        <p class="text-[10px] leading-snug text-stone-500 pt-1">📍 ${esc(t('shipping_note'))}</p>
      </div>

      <!-- Delivery Details Form -->
      <div class="space-y-2.5">
        <h3 class="text-xs font-bold uppercase tracking-wider text-stone-500">${esc(t('delivery_details'))}</h3>
        <input type="text" value="${esc(d.recipientName)}" oninput="state.checkoutDraft.recipientName=this.value; saveState();" placeholder="${esc(t('full_name'))}"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
        <input type="tel" value="${esc(d.recipientPhone)}" oninput="state.checkoutDraft.recipientPhone=this.value; saveState();" placeholder="${esc(t('phone_ph'))}"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
        <input type="email" value="${esc(d.email)}" oninput="state.checkoutDraft.email=this.value; saveState();" placeholder="${esc(t('email_ph'))}"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
        <textarea rows="2" oninput="state.checkoutDraft.address=this.value; saveState();" placeholder="${esc(t('address_ph'))}"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs">${esc(d.address)}</textarea>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[10px] font-semibold text-stone-500 mb-0.5">${esc(t('courier'))}</label>
            <select onchange="state.checkoutDraft.courier=this.value; saveState();" class="w-full rounded-xl border border-stone-200 bg-white px-2.5 py-2 text-xs">
              ${COURIER_OPTIONS.map((c) => `<option value="${esc(c)}" ${d.courier === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-semibold text-stone-500 mb-0.5">${esc(t('payment'))}</label>
            <select onchange="state.checkoutDraft.payment=this.value; saveState();" class="w-full rounded-xl border border-stone-200 bg-white px-2.5 py-2 text-xs">
              ${PAYMENT_OPTIONS.map((p) => `<option value="${esc(p)}" ${d.payment === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="block text-[10px] font-semibold text-stone-500 mb-0.5">${esc(t('schedule_opt'))}</label>
          <input type="date" value="${esc(d.scheduledDate)}" onchange="state.checkoutDraft.scheduledDate=this.value; saveState();"
            class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
        </div>
        <input type="text" value="${esc(d.note)}" oninput="state.checkoutDraft.note=this.value; saveState();" placeholder="${esc(t('note_opt'))}"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
      </div>

      <button id="submit-order-btn" type="button" onclick="submitOrder()"
        class="w-full py-3 rounded-full bg-forest text-white text-xs font-bold shadow-sm active:scale-[0.99] transition">
        ${esc(t('submit_order'))}
      </button>
    </div>
  `;
}

async function submitOrder() {
  const d = state.checkoutDraft;
  if (!state.bag.length) return;
  if (!d.recipientName.trim() || !normalizePhone(d.recipientPhone) || !d.address.trim()) {
    showToast(state.lang === 'id' ? 'Lengkapi nama, WhatsApp & alamat pengiriman.' : 'Please enter name, WhatsApp number & address.', 'danger');
    return;
  }

  const btn = document.getElementById('submit-order-btn');
  if (btn) { btn.disabled = true; btn.textContent = state.lang === 'id' ? 'Menyimpan pesanan...' : 'Submitting order...'; }

  const scheduledDate = (d.scheduledDate || '').trim();
  const noteText = (d.note || '').trim();
  const { subtotal, discount, itemsTotal } = getBagTotals();
  const orderId = 'BF-' + Math.floor(100000 + Math.random() * 900000);
  const schedTag = scheduledDate ? ` [Scheduled: ${scheduledDate}]` : '';
  const itemsText = state.bag.map((it) => `${it.qty}× ${it.name}${it.meta ? ' ' + it.meta : ''}`).join(', ') + (noteText ? ` | Note: ${noteText}` : '') + schedTag;

  const orderPayload = {
    id: orderId,
    date: todayDateShort(),
    memberNo: state.member.cardNo || '',
    recipientName: d.recipientName.trim(),
    recipientPhone: normalizePhone(d.recipientPhone),
    customerEmail: (d.email || state.profile.email || '').trim().toLowerCase(),
    address: d.address.trim(),
    items: itemsText,
    rawItems: state.bag.map((it) => ({ id: it.id, kind: it.kind, name: it.name, price: it.price, qty: it.qty, img: it.img })),
    promoCode: state.activePromo ? state.activePromo.code : '',
    courier: d.courier,
    payment: d.payment,
    subtotal: subtotal
  };

  let finalPromo = orderPayload.promoCode;
  let finalDiscount = discount;
  let finalTotal = itemsTotal;
  let localPending = false;

  try {
    const res = await apiPost({ action: 'logOrder', order: orderPayload });
    if (res && res.ok) {
      finalPromo = res.promoApplied || '';
      finalDiscount = Number(res.discountAmount) || 0;
      finalTotal = (res.total !== undefined && res.total !== null && res.total !== '')
        ? Number(res.total)
        : Math.max(0, subtotal - finalDiscount);
    } else {
      localPending = true;
    }
  } catch (_) {
    localPending = true;
  }

  // Save in local Activity immediately so buyer sees it under Ongoing / Scheduled
  const ts = `${todayDateShort()}, ${nowTimeShort()} WIB`;
  state.orders.unshift({
    ...orderPayload,
    createdAt: ts,
    promoCode: finalPromo,
    discountAmount: finalDiscount,
    total: finalTotal,
    shippingFeeText: 'Confirmed by location via WhatsApp',
    status: 'placed',
    statusNote: 'Awaiting shipping confirmation & payment via WhatsApp',
    timeline: { placedAt: ts, paidAt: '', preparingAt: '', otwAt: '', deliveredAt: '', canceledAt: '' },
    scheduledDate,
    localPending
  });

  // Persist customer defaults & clear bag/consumed promo
  if (!state.profile.phone) state.profile.phone = orderPayload.recipientPhone;
  if (!state.profile.address) state.profile.address = orderPayload.address;
  if (!state.profile.email && orderPayload.customerEmail) state.profile.email = orderPayload.customerEmail;
  if (finalPromo) {
    const usedCode = String(finalPromo).toUpperCase();
    state.myPromos = state.myPromos.filter((p) => p && String(p.code || '').toUpperCase() !== usedCode);
    state.activePromo = null;
  }
  state.bag = [];
  state.checkoutDraft.note = '';
  state.checkoutDraft.scheduledDate = '';
  saveState();
  updateBagCount();
  closeBagModal();

  // Open WhatsApp to confirm real shipping fee based on buyer's exact address
  const waMsg = [
    'Halo Baduy Forest Honey! 🍯',
    `Order ID: *${orderId}*`,
    `Name: ${orderPayload.recipientName}`,
    `Phone: ${orderPayload.recipientPhone}`,
    `Address: ${orderPayload.address}`,
    scheduledDate ? `Scheduled Delivery: ${scheduledDate}` : '',
    `Items: ${orderPayload.items}`,
    `Courier: ${orderPayload.courier}`,
    `Payment: ${orderPayload.payment}`,
    `Subtotal: ${formatRp(subtotal)}`,
    finalPromo ? `Promo (${finalPromo}): −${formatRp(finalDiscount)}` : '',
    `Items Total (excl. shipping): *${formatRp(finalTotal)}*`,
    '',
    'Please confirm the *actual shipping fee* to my address before I transfer. Thank you! 🙏'
  ].filter(Boolean).join('\n');

  openWaLink(waMsg);
  showToast(state.lang === 'id' ? `Pesanan ${orderId} dibuat!` : `Order ${orderId} placed!`);
  state.activityTab = scheduledDate ? 'scheduled' : 'ongoing';
  switchTab('activity');
}

// ---------------- CREATIVE & FUNNY REMINDER POP-UP ENGINE ----------------
const NUDGE_TEMPLATES = {
  bag_abandoned: {
    en: [
      { title: 'Psst, {name}! 👀🍯', body: 'Your honey jar is staring at you from the bag like a loyal bee. Finish checkout before the bears get it!', cta: 'Open Bag →' },
      { title: 'Alert: Lonely Honey Inside 🛒', body: '{name}, those jars in your bag are whispering "take me home… my spoon misses me."', cta: 'Rescue My Bag' }
    ],
    id: [
      { title: 'Pssst, {name}! 👀🍯', body: 'Lebah Baduy udah kerja lembur bikin madu murni—masa iya ditinggal sendirian di keranjang?', cta: 'Cek Keranjang →' },
      { title: 'Keranjangmu Kangen Nih 🛒', body: '{name}, madu di keranjangmu lagi nunggu di-checkout sebelum keburu diserbu beruang!', cta: 'Bawa Pulang' }
    ]
  },
  jar_refill: {
    en: [
      { title: 'Breaking News, {name}! 🐝🫙', body: 'Your {lastItem} is probably just a spoon-licking memory now. Ready for a fresh wild harvest?', cta: 'Restock Now' },
      { title: 'Is That Jar Echoing? 😂', body: 'Hey {name}, when scraping the bottom sounds like a drum solo… it is officially refill o’clock.', cta: 'Grab Fresh Jar' }
    ],
    id: [
      { title: 'Berita Terkini, {name}! 🐝🫙', body: '{lastItem} kamu kayanya udah tinggal kenangan di dasar toples nih. Waktunya restock?', cta: 'Pesan Lagi' },
      { title: 'Toples Udah Bunyi "Ting"? 😂', body: 'Kalau sendok udah mentok kaca, artinya saatnya madu segar Baduy meluncur ke rumah!', cta: 'Isi Ulang' }
    ]
  },
  morning: {
    en: [
      { title: 'Good Morning, {name}! ☀️🥄', body: 'Coffee is bitter, Mondays are rough… good thing raw Baduy honey exists. Start your day sweet!', cta: 'Browse Honey' },
      { title: 'Bee-autiful Morning, {name} 🌼', body: 'One spoon of wild forest honey > hitting snooze 5 times. Treat your morning right!', cta: 'Pick Your Jar' }
    ],
    id: [
      { title: 'Selamat Pagi, {name}! ☀️🥄', body: 'Kopi bisa pahit, kerjaan bisa padat… untung ada madu hutan Baduy biar harimu tetap manis!', cta: 'Lihat Madu' },
      { title: 'Awali Hari Lebih Manis 🌼', body: '{name}, sesendok madu murni lebih ampuh dari pencet tombol snooze 5 kali lho!', cta: 'Pilih Madu' }
    ]
  },
  afternoon: {
    en: [
      { title: '3 PM Slump, {name}? 😴⚡', body: 'Skip the mystery sugar crash. Stir wild Baduy honey into warm tea or lemon water!', cta: 'Shop Now' }
    ],
    id: [
      { title: 'Ngantuk Sore, {name}? 😴⚡', body: 'Daripada bingung mau ngemil apa, seduh teh hangat + madu hutan Baduy biar melek lagi!', cta: 'Belanja Yuk' }
    ]
  },
  evening: {
    en: [
      { title: 'Sweet Dreams Loading… 🌙🍯', body: 'Warm milk + a drizzle of wild Red Honey = peak cozy mode, {name}. Jar stocked?', cta: 'Check Stock' }
    ],
    id: [
      { title: 'Mode Santai Malam 🌙🍯', body: 'Susu hangat + sesendok Madu Merah Baduy bikin tidur makin nyenyak, {name}. Stok aman?', cta: 'Cek Stok' }
    ]
  },
  recycle: {
    en: [
      { title: 'Trash? Nope, Free Honey! ♻️✨', body: '{name}, rinse those empty jars and hit 100 pts for a FREE 140g jar + 20% OFF promo!', cta: 'Open Club' }
    ],
    id: [
      { title: 'Botol Kosong = Madu Gratis! ♻️✨', body: '{name}, kumpulkan poin daur ulang sampai 100 buat dapat 140g GRATIS + diskon 20%!', cta: 'Buka Klub' }
    ]
  }
};

function pickContextualNudge(forceKind) {
  const lang = state.lang === 'id' ? 'id' : 'en';
  const name = firstNameOrFriend();
  let kind = forceKind;

  if (!kind) {
    if (state.bag.length > 0) kind = 'bag_abandoned';
    else {
      const lastDelivered = state.orders.find((o) => String(o.status).toLowerCase() === 'delivered');
      if (lastDelivered && lastDelivered.date) {
        const dt = Date.parse(lastDelivered.date);
        if (!Number.isNaN(dt) && (Date.now() - dt) / 86400000 >= 25) kind = 'jar_refill';
      }
    }
    if (!kind) {
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 11) kind = 'morning';
      else if (hour >= 11 && hour < 17) kind = 'afternoon';
      else kind = 'evening';
      if (state.orders.length > 0 && Math.random() < 0.25) kind = 'recycle';
    }
  }

  const list = (NUDGE_TEMPLATES[kind] && NUDGE_TEMPLATES[kind][lang]) || NUDGE_TEMPLATES.morning.en;
  const tpl = list[Math.floor(Math.random() * list.length)];
  const lastDelivered = state.orders.find((o) => String(o.status).toLowerCase() === 'delivered');
  const lastItem = (lastDelivered?.rawItems?.[0]?.name) || 'Baduy honey jar';

  const actionMap = {
    bag_abandoned: () => openBagModal(),
    jar_refill: () => switchTab('shop'),
    morning: () => switchTab('shop'),
    afternoon: () => switchTab('shop'),
    evening: () => switchTab('shop'),
    recycle: () => switchTab('club')
  };

  return {
    kind,
    title: tpl.title.replace('{name}', name).replace('{lastItem}', lastItem),
    body: tpl.body.replace('{name}', name).replace('{lastItem}', lastItem),
    cta: tpl.cta,
    onAction: actionMap[kind] || (() => switchTab('shop'))
  };
}

function showCreativeNudge(forceKind = null, bypassCooldown = false) {
  if (!bypassCooldown && !state.settings.remindersEnabled) return;
  if (!bypassCooldown && (Date.now() - (state.settings.lastNudgeAt || 0)) < CONFIG.NUDGE_COOLDOWN_MS) return;

  const nudge = pickContextualNudge(forceKind);
  _currentNudgeAction = nudge.onAction;

  const root = document.getElementById('bf-nudge-root');
  if (root) {
    root.innerHTML = `
      <div class="nudge-card animate-nudge pointer-events-auto rounded-2xl border border-stone-200 bg-white/95 backdrop-blur-md shadow-xl p-3 flex items-start gap-2.5">
        <img src="${CONFIG.LOGO_SRC}" alt="Baduy Forest" onerror="this.style.display='none'" class="w-10 h-10 rounded-xl object-cover border border-stone-200 bg-stone-900 shrink-0" />
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <div class="text-xs font-bold text-stone-900 leading-snug">${esc(nudge.title)}</div>
            <button type="button" onclick="dismissNudge()" aria-label="Dismiss" class="text-stone-400 hover:text-stone-600 text-xs shrink-0">✕</button>
          </div>
          <p class="text-[11px] text-stone-600 leading-snug mt-0.5">${esc(nudge.body)}</p>
          <div class="mt-2 flex items-center gap-2">
            <button type="button" onclick="triggerNudgeAction()" class="px-3 py-1 rounded-full bg-forest text-white text-[10px] font-bold">${esc(nudge.cta)}</button>
            <span class="text-[9px] text-stone-400">Baduy Forest • now</span>
          </div>
        </div>
      </div>
    `;
    if (_nudgeHideTimer) clearTimeout(_nudgeHideTimer);
    _nudgeHideTimer = setTimeout(dismissNudge, 9500);
  }

  // Also trigger OS notification if user opted in via Settings
  if ('Notification' in window && Notification.permission === 'granted' && state.settings.remindersEnabled) {
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      navigator.serviceWorker.ready.then((reg) => {
        reg.showNotification(nudge.title, {
          body: nudge.body, icon: CONFIG.LOGO_SRC, badge: CONFIG.LOGO_SRC, data: { url: './' }
        }).catch(() => {});
      });
    }
  }

  if (!bypassCooldown) {
    state.settings.lastNudgeAt = Date.now();
    state.settings.lastNudgeKey = nudge.kind;
    saveState();
  }
}

function dismissNudge() {
  const root = document.getElementById('bf-nudge-root');
  if (root) root.innerHTML = '';
}
function triggerNudgeAction() {
  const fn = _currentNudgeAction;
  dismissNudge();
  if (typeof fn === 'function') fn();
}

function scheduleAutoNudge() {
  if (_nudgeTimer) clearTimeout(_nudgeTimer);
  _nudgeTimer = setTimeout(() => {
    if (document.visibilityState === 'visible') showCreativeNudge();
  }, 18000); // Wait 18s after opening so it feels natural, not jarring
}

async function enableBrowserNotifications() {
  if (!('Notification' in window)) {
    showToast(state.lang === 'id' ? 'Browser ini belum mendukung notifikasi push.' : 'This browser does not support OS notifications.', 'info');
    return;
  }
  const perm = await Notification.requestPermission();
  if (perm === 'granted') {
    state.settings.remindersEnabled = true;
    saveState();
    showToast(state.lang === 'id' ? 'Notifikasi aktif! 🍯' : 'Notifications enabled! 🍯');
    showCreativeNudge(null, true);
  } else {
    showToast(state.lang === 'id' ? 'Izin notifikasi ditolak di pengaturan browser.' : 'Notification permission was blocked.', 'info');
  }
  rerenderCurrentView();
}

// ---------------- SMALL UI & VERIFIED TICK HELPERS ----------------
function blueTickSvg(title = 'Verified') {
  return `<svg class="inline-block w-3.5 h-3.5 text-[#1D9BF0] shrink-0 align-text-bottom" viewBox="0 0 24 24" fill="currentColor" aria-label="${esc(title)}" role="img">
    <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z"/>
  </svg>`;
}

function getProfileDisplayName() {
  const full = `${state.profile.firstName || ''} ${state.profile.lastName || ''}`.trim();
  return full || (state.lang === 'id' ? 'Pelanggan Baru' : 'Guest Member');
}

function getInitials(name) {
  const parts = String(name || 'BF').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'BF';
  return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}

function renderAvatarHtml(sizeCls = 'w-14 h-14') {
  const name = getProfileDisplayName();
  const initials = getInitials(name);
  if (state.profile.avatar) {
    return `<img src="${esc(state.profile.avatar)}" alt="${esc(name)}"
      data-initials="${esc(initials)}" data-size="${esc(sizeCls)}" onerror="avatarImgFallback(this)"
      class="${sizeCls} rounded-full object-cover border border-stone-200 bg-stone-100 shrink-0" />`;
  }
  return `<div class="${sizeCls} rounded-full bg-forest text-white font-serif font-bold text-lg flex items-center justify-center shrink-0">${esc(initials)}</div>`;
}

function generateCardNo() {
  const a = Math.floor(1000 + Math.random() * 9000);
  const b = Math.floor(1000 + Math.random() * 9000);
  return `BFH-${a}-${b}`;
}

function copyText(text, okMsg = 'Copied!') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(() => fallbackCopy(text, okMsg));
  } else {
    fallbackCopy(text, okMsg);
  }
}
function copyFromEl(el, okMsg = 'Copied!') {
  const val = el?.dataset?.copy || '';
  if (val) copyText(val, okMsg);
}
function fallbackCopy(text, okMsg) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(okMsg);
  } catch (_) {
    showToast(text, 'info');
  }
}

function getRecyclePoints() {
  const c = state.recycleCounts || {};
  return (Number(c.g900) || 0) * RECYCLE_RATES.g900 +
         (Number(c.g460) || 0) * RECYCLE_RATES.g460 +
         (Number(c.g280) || 0) * RECYCLE_RATES.g280 +
         (Number(c.pet) || 0) * RECYCLE_RATES.pet;
}

function normalizeStatus(st) {
  const s = String(st || 'placed').trim().toLowerCase();
  if (s === 'paid') return 'payment_confirmed';
  if (s === 'shipped') return 'otw';
  if (s === 'cancelled') return 'canceled';
  return s;
}

function getStatusMeta(rawStatus) {
  const s = normalizeStatus(rawStatus);
  const isId = state.lang === 'id';
  const map = {
    placed:            { label: isId ? 'Pesanan Dibuat' : 'Order Placed',        short: isId ? 'Menunggu Ongkir' : 'Awaiting Quote', icon: '🕒', textCls: 'text-amber-800',  bgCls: 'bg-amber-50' },
    payment_confirmed: { label: isId ? 'Pembayaran Diterima' : 'Payment Confirmed', short: isId ? 'Lunas' : 'Paid', icon: '✓', textCls: 'text-sky-700', bgCls: 'bg-sky-50' },
    preparing:         { label: isId ? 'Sedang Disiapkan' : 'Preparing Order',   short: isId ? 'Disiapkan' : 'Preparing', icon: '📦', textCls: 'text-amber-800', bgCls: 'bg-amber-50' },
    otw:               { label: isId ? 'Kurir Sedang OTW' : 'On The Way (OTW)',  short: 'OTW', icon: '🛵', textCls: 'text-forest', bgCls: 'bg-emerald-50' },
    delivered:         { label: isId ? 'Pesanan Diterima' : 'Order Delivered',   short: isId ? 'Selesai' : 'Delivered', icon: '✓', textCls: 'text-forest', bgCls: 'bg-emerald-50' },
    canceled:          { label: isId ? 'Pesanan Dibatalkan' : 'Order Canceled',  short: isId ? 'Batal' : 'Canceled', icon: '!', textCls: 'text-red-700', bgCls: 'bg-red-50' }
  };
  return map[s] || map.placed;
}

function isOrderOngoing(order) {
  const s = normalizeStatus(order.status);
  return ['placed', 'payment_confirmed', 'preparing', 'otw'].includes(s);
}
function isOrderCancelable(order) {
  const s = normalizeStatus(order.status);
  return ['placed', 'payment_confirmed', 'preparing'].includes(s);
}
function isOrderScheduled(order) {
  if (order.scheduledDate && isOrderOngoing(order)) return true;
  if (typeof order.items === 'string' && order.items.includes('[Scheduled:') && isOrderOngoing(order)) return true;
  return false;
}
function extractScheduledDate(order) {
  if (order.scheduledDate) return order.scheduledDate;
  const m = String(order.items || '').match(/\[Scheduled:\s*([^\]]+)\]/);
  return m ? m[1].trim() : '';
}
function isHamperOrder(order) {
  if (Array.isArray(order.rawItems) && order.rawItems.some((it) => it.kind === 'hamper')) return true;
  return /box|hamper|feast|legacy|duo|ceramic|custom/i.test(String(order.items || ''));
}

// ---------------- CLUB VIEW (Card lives ONLY here • Zero public promos) ----------------
function renderClub() {
  const wrap = document.getElementById('club-tiers');
  if (!wrap) return;
  const isId = state.lang === 'id';
  const hasCard = Boolean(state.member.cardNo);
  const memberName = `${state.profile.firstName || ''} ${state.profile.lastName || ''}`.trim() || (isId ? 'Anggota Apiary' : 'Apiary Member');
  const isEmailOk = Boolean(state.profile.emailVerified);
  const isPhoneOk = Boolean(state.profile.phoneVerified);
  const pts = getRecyclePoints();
  const pct = Math.min(100, pts);
  const remaining = Math.max(0, 100 - pts);

  // Digital Membership Card (logo.png?v=15, no fake VIP 20% badge)
  const cardHtml = `
    <div class="rounded-3xl p-5 text-white shadow-lg border border-amber-300/40 relative overflow-hidden"
      style="background: radial-gradient(circle at top right, #295941, #132B1F 65%, #0D1F16);">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="${CONFIG.LOGO_SRC}" alt="Baduy Forest Honey" onerror="this.style.visibility='hidden'"
            class="w-11 h-11 rounded-full object-cover border border-amber-200/60 bg-stone-900 shrink-0" />
          <div class="min-w-0">
            <div class="font-serif text-lg font-semibold text-amber-100 leading-tight truncate">Baduy Forest Honey</div>
            <div class="text-[10px] tracking-widest uppercase text-emerald-200/75">Apiary Club</div>
          </div>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-white/10 border border-amber-200/35 text-[9px] font-bold tracking-wider uppercase text-amber-100 shrink-0">
          ${hasCard ? (isEmailOk ? (isId ? 'TERVERIFIKASI' : 'VERIFIED') : 'MEMBER') : (isId ? 'PRATINJAU' : 'PREVIEW')}
        </span>
      </div>

      <div class="mt-6">
        <div class="text-[9px] tracking-widest uppercase text-emerald-200/65">${isId ? 'Nama Pemegang Kartu' : 'Cardholder Name'}</div>
        <div class="font-serif text-2xl font-semibold text-white mt-0.5 truncate">${esc(memberName)}</div>
      </div>

      <div class="mt-5 pt-3 border-t border-white/15 flex items-end justify-between gap-2">
        <div>
          <div class="text-[9px] tracking-widest uppercase text-emerald-200/65">${isId ? 'No. Member' : 'Membership No.'}</div>
          <div class="text-sm font-mono font-bold tracking-wider text-amber-100 mt-0.5">${hasCard ? esc(state.member.cardNo) : 'BFH-••••-••••'}</div>
        </div>
        <div class="text-right">
          <div class="text-[9px] tracking-widest uppercase text-emerald-200/65">${isId ? 'Bergabung' : 'Member Since'}</div>
          <div class="text-xs font-semibold text-white mt-0.5">${hasCard ? esc(state.member.joinedDate || todayDateShort()) : '—'}</div>
        </div>
      </div>
    </div>
  `;

  const cardAction = hasCard
    ? `<button type="button" onclick="shareMemberCardToWa()"
        class="w-full py-2.5 rounded-full border border-stone-200 bg-white text-stone-800 text-xs font-semibold shadow-xs active:scale-[0.99] transition">
        ${isId ? 'Kirim Kartu Member ke WhatsApp Kami →' : 'Share Membership Card to WhatsApp →'}
      </button>`
    : `<button type="button" onclick="joinApiaryClub()"
        class="w-full py-3 rounded-full bg-forest text-white text-xs font-bold shadow-sm active:scale-[0.99] transition">
        ${isId ? 'Daftar Klub Gratis & Buat Kartu →' : 'Join Apiary Club Free →'}
      </button>`;

  // Personal Codes ONLY (zero hardcoded public codes!)
  const myPromosHtml = state.myPromos.length
    ? `<div class="rounded-2xl border border-stone-200 bg-white p-4 space-y-2.5 shadow-xs">
        <div class="text-[10px] font-bold uppercase tracking-wider text-forest">${isId ? 'Kode Promo Pribadimu' : 'Your Personal Promo Codes'}</div>
        ${state.myPromos.map((mp, idx) => `
          <div class="rounded-xl bg-emerald-50 border border-forest/20 p-3 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="font-mono text-sm font-bold text-stone-900">${esc(mp.code)}</div>
              <div class="text-[10px] text-stone-600">${mp.discount}% OFF • ${mp.freeShipping ? (isId ? 'Termasuk ongkir' : 'Includes delivery') : (isId ? 'Sekali pakai • belum termasuk ongkir' : 'Single-use • excl. shipping')}</div>
            </div>
            <div class="flex gap-1.5 shrink-0">
              <button type="button" onclick="copyPersonalPromo(${idx})" class="px-2.5 py-1.5 rounded-full border border-stone-200 bg-white text-[10px] font-semibold text-stone-700">${isId ? 'Salin' : 'Copy'}</button>
              <button type="button" onclick="applyPersonalPromo(${idx})" class="px-3 py-1.5 rounded-full bg-forest text-white text-[10px] font-semibold">${isId ? 'Pakai' : 'Use'}</button>
            </div>
          </div>
        `).join('')}
      </div>`
    : '';

  // Task 1 — Welcome 10% OFF (NO free delivery)
  const welcomeIssued = state.myPromos.some((p) => p && p.source === 'welcome');
  const welcomeTaskHtml = `
    <div class="rounded-2xl border border-stone-200 bg-white p-4 space-y-3 shadow-xs">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-forest">${isId ? 'TUGAS 1 • SELAMAT DATANG' : 'TASK 1 • MEMBER WELCOME'}</span>
          <h3 class="font-serif text-xl font-semibold text-stone-900 leading-tight mt-0.5">${isId ? 'Buka Diskon 10% Pertamamu' : 'Unlock Your 10% Welcome Code'}</h3>
          <p class="text-[11px] text-stone-500 mt-0.5">${isId ? 'Sekali pakai, khusus akunmu. Ongkir dihitung terpisah sesuai lokasi.' : 'Personal single-use code for honey & hampers. Shipping quoted separately (no free delivery).'}</p>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-forest text-[11px] font-bold shrink-0">10% OFF</span>
      </div>

      <div class="space-y-1.5 text-xs">
        <div class="flex items-center justify-between rounded-xl bg-stone-50 px-3 py-2">
          <span>${hasCard ? '✅' : '1️⃣'} ${isId ? 'Buat Kartu Member Gratis' : 'Create Free Member Card'}</span>
          ${hasCard ? `<span class="text-[10px] font-semibold text-forest">${isId ? 'Selesai' : 'Done'}</span>` : `<button type="button" onclick="joinApiaryClub()" class="text-[10px] font-bold text-forest">${isId ? 'Buat' : 'Start'}</button>`}
        </div>
        <div class="flex items-center justify-between rounded-xl bg-stone-50 px-3 py-2">
          <span class="flex items-center gap-1">${isEmailOk ? blueTickSvg() : '2️⃣'} ${isId ? 'Verifikasi Email / Google' : 'Verify Email / Google (OTP)'}</span>
          ${isEmailOk ? `<span class="text-[10px] font-semibold text-forest">${isId ? 'Terverifikasi' : 'Verified'}</span>` : `<button type="button" onclick="openEmailOtpModal()" class="text-[10px] font-bold text-forest">${isId ? 'Verifikasi' : 'Verify'}</button>`}
        </div>
        <div class="flex items-center justify-between rounded-xl bg-stone-50 px-3 py-2">
          <span>${isPhoneOk ? '✅' : '3️⃣'} ${isId ? 'Verifikasi No. WhatsApp (Opsional)' : 'Verify WhatsApp Number (Recommended)'}</span>
          ${isPhoneOk ? `<span class="text-[10px] font-semibold text-forest">${isId ? 'Terverifikasi' : 'Verified'}</span>` : `<button type="button" onclick="openWaVerifyModal()" class="text-[10px] font-bold text-forest">${isId ? 'Verifikasi' : 'Verify'}</button>`}
        </div>
      </div>

      <button id="claim-welcome-btn" type="button" onclick="claimWelcomePromo()" ${welcomeIssued ? 'disabled' : ''}
        class="w-full py-2.5 rounded-full text-xs font-bold transition ${welcomeIssued ? 'bg-stone-100 text-stone-400 cursor-not-allowed' : (hasCard && isEmailOk ? 'bg-forest text-white active:scale-[0.99]' : 'bg-stone-200 text-stone-500')}">
        ${welcomeIssued
          ? (isId ? '✓ Kode Welcome 10% Sudah Dibuka' : '✓ Welcome 10% Code Already Unlocked')
          : (isId ? 'Klaim Kode Welcome 10% OFF' : 'Unlock My 10% OFF Welcome Code')}
      </button>
    </div>
  `;

  // Task 2 — Bottle Recycling Loop (100 pts = Free 140g Jar + 20% OFF!)
  const rows = [
    { key: 'g900', label: isId ? 'Botol Kaca 900g' : '900g Glass Bottle', pts: RECYCLE_RATES.g900 },
    { key: 'g460', label: isId ? 'Botol Kaca 460g' : '460g Glass Bottle', pts: RECYCLE_RATES.g460 },
    { key: 'g280', label: isId ? 'Toples Kaca 280g' : '280g Glass Jar', pts: RECYCLE_RATES.g280 },
    { key: 'pet',  label: isId ? 'Botol PET (semua ukuran)' : 'PET Bottle (any size)', pts: RECYCLE_RATES.pet }
  ];

  const recycleClaimsHtml = state.recycleClaims.length
    ? `<div class="pt-2 border-t border-stone-100 space-y-1.5">
        <div class="text-[10px] font-bold uppercase tracking-wider text-stone-400">${isId ? 'Riwayat Klaim Daur Ulang' : 'Recent Recycling Claims'}</div>
        ${state.recycleClaims.slice(0, 4).map((rc) => {
          const approved = String(rc.approvalStatus || '').toLowerCase() === 'approved';
          return `<div class="rounded-xl bg-stone-50 px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
            <div class="min-w-0">
              <div class="font-semibold text-stone-800 truncate">${esc(rc.claimId)} • ${esc(rc.reward)}</div>
              <div class="text-[10px] text-stone-500">${esc(rc.date || '')}${rc.issuedPromoCode ? ` • <strong class="text-forest">${esc(rc.issuedPromoCode)}</strong>` : ''}</div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold shrink-0 ${approved ? 'bg-emerald-50 text-forest' : 'bg-amber-50 text-amber-800'}">
              ${esc(rc.approvalStatus || 'Pending')}
            </span>
          </div>`;
        }).join('')}
      </div>`
    : '';

  const recycleHtml = `
    <div class="rounded-2xl border border-stone-200 bg-white p-4 space-y-3 shadow-xs">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-forest">♻️ ${isId ? 'TUGAS 2 • BERULANG' : 'TASK 2 • REPEATABLE LOOP'}</span>
          <h3 class="font-serif text-xl font-semibold text-stone-900 leading-tight mt-0.5">${isId ? 'Tukar Botol Kosong → 140g Gratis + 20% OFF' : 'Recycle Bottles → Free 140g + 20% OFF'}</h3>
          <p class="text-[11px] text-stone-500 mt-0.5">${isId ? 'Kumpulkan 100 poin, kirim foto bukti di WhatsApp. Setelah disetujui, dapat 1 toples 140g gratis + kode 20% OFF baru!' : 'Hit 100 pts & send rinsed bottle proof via WhatsApp. Once approved, earn 1 free 140g jar + a fresh single-use 20% OFF code!'}</p>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-forest text-[11px] font-bold shrink-0">${pts}/100</span>
      </div>

      <div class="w-full h-2.5 rounded-full bg-stone-100 overflow-hidden">
        <div class="h-full bg-forest rounded-full transition-all duration-300" style="width:${pct}%"></div>
      </div>

      <div class="space-y-1.5">
        ${rows.map((r) => `
          <div class="flex items-center justify-between rounded-xl bg-stone-50 px-3 py-2 text-xs">
            <div>
              <div class="font-semibold text-stone-800">${esc(r.label)}</div>
              <div class="text-[10px] text-stone-500">+${r.pts} pts / ${isId ? 'botol' : 'item'}</div>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="adjustRecycle('${r.key}', -1)" class="w-7 h-7 rounded-full border border-stone-200 bg-white text-xs font-bold">−</button>
              <span class="w-5 text-center font-bold">${Number(state.recycleCounts[r.key]) || 0}</span>
              <button type="button" onclick="adjustRecycle('${r.key}', 1)" class="w-7 h-7 rounded-full bg-forest text-white text-xs font-bold">＋</button>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="grid grid-cols-2 gap-2">
        ${['Red Honey 140g', 'Black Honey 140g'].map((rw) => `
          <button type="button" onclick="state.recycleReward='${rw}'; saveState(); renderClub();"
            class="py-2 px-2 rounded-xl border text-[11px] font-semibold transition ${state.recycleReward === rw ? 'border-forest bg-emerald-50 text-forest' : 'border-stone-200 bg-white text-stone-600'}">
            ${rw}
          </button>
        `).join('')}
      </div>

      <button type="button" onclick="submitRecycleClaim()" ${pts < 100 ? 'disabled' : ''}
        class="w-full py-2.5 rounded-full text-xs font-bold transition ${pts >= 100 ? 'bg-forest text-white active:scale-[0.99]' : 'bg-stone-200 text-stone-500 cursor-not-allowed'}">
        ${pts >= 100
          ? (isId ? 'Klaim 140g Gratis + 20% OFF via WhatsApp →' : 'Claim Free 140g + 20% OFF on WhatsApp →')
          : (isId ? `Kurang ${remaining} poin lagi untuk klaim` : `${remaining} more pts to unlock Free 140g + 20% OFF`)}
      </button>
      <p class="text-[10px] text-stone-400 leading-snug">
        ${isId ? 'Botol harus dibilas bersih, kering & tidak retak. Lampirkan foto di chat WhatsApp setelah menekan Klaim.' : 'Containers must be rinsed clean, dry & uncracked. Attach your bottle photo in WhatsApp after tapping Claim.'}
      </p>

      ${recycleClaimsHtml}
    </div>
  `;

  wrap.innerHTML = cardHtml + cardAction + myPromosHtml + welcomeTaskHtml + recycleHtml;
}

function copyPersonalPromo(idx) {
  const mp = state.myPromos[idx];
  if (mp) copyText(mp.code, `Copied ${mp.code}`);
}

function applyPersonalPromo(idx, shouldOpenBag = true) {
  const mp = state.myPromos[idx];
  if (!mp) return;
  state.activePromo = {
    code: mp.code,
    discount: mp.discount,
    freeShipping: Boolean(mp.freeShipping),
    source: mp.source || ''
  };
  saveState();
  if (shouldOpenBag) {
    showToast(`✓ ${mp.code} (${mp.discount}% OFF) ready in Bag!`);
    openBagModal();
  } else {
    renderBagModal();
  }
}

async function joinApiaryClub() {
  if (!state.member.cardNo) {
    state.member.cardNo = generateCardNo();
    state.member.joinedDate = todayDateShort();
    saveState();
  }
  try {
    await apiPost({ action: 'upsertMember', profile: state.profile, member: state.member });
  } catch (_) {}
  renderClub();
  showToast(state.lang === 'id' ? 'Kartu member berhasil dibuat!' : 'Membership card activated!');
  if (!state.profile.emailVerified) openEmailOtpModal();
}

function shareMemberCardToWa() {
  const name = getProfileDisplayName();
  openWaLink([
    'Halo Baduy Forest Honey! 🍯',
    'My Apiary Club Membership Card:',
    `Name: ${name}`,
    `Card No: *${state.member.cardNo}*`,
    `Joined: ${state.member.joinedDate || todayDateShort()}`
  ].join('\n'));
}

async function claimWelcomePromo() {
  if (!state.member.cardNo) { joinApiaryClub(); return; }
  if (!state.profile.emailVerified) { openEmailOtpModal(); return; }
  const btn = document.getElementById('claim-welcome-btn');
  if (btn) { btn.disabled = true; btn.textContent = state.lang === 'id' ? 'Memproses...' : 'Generating code...'; }
  try {
    const res = await apiPost({ action: 'claimWelcomePromo', ...getIdentifiers() });
    if (!res || !res.ok) throw new Error(res?.error || 'Could not claim promo.');
    if (res.promo && res.promo.code) {
      const targetCode = String(res.promo.code).toUpperCase();
      const exists = state.myPromos.some((p) => p && String(p.code || '').toUpperCase() === targetCode);
      if (!exists) state.myPromos.unshift(res.promo);
      state.activePromo = res.promo;
      saveState();
      showToast(res.alreadyIssued ? `Your welcome code: ${res.promo.code}` : `🎉 Unlocked ${res.promo.code} (10% OFF)!`);
    }
    renderClub();
  } catch (err) {
    showToast(err.message, 'danger');
    renderClub();
  }
}

function adjustRecycle(key, delta) {
  const cur = Number(state.recycleCounts[key]) || 0;
  state.recycleCounts[key] = Math.max(0, cur + delta);
  saveState();
  renderClub();
}

async function submitRecycleClaim() {
  const pts = getRecyclePoints();
  if (pts < 100) return;
  if (!state.member.cardNo) {
    state.member.cardNo = generateCardNo();
    state.member.joinedDate = todayDateShort();
  }
  const c = state.recycleCounts;
  const claim = {
    memberName: getProfileDisplayName(),
    cardNo: state.member.cardNo,
    phone: normalizePhone(state.profile.phone || state.checkoutDraft.recipientPhone),
    email: (state.profile.email || '').trim().toLowerCase(),
    g900: Number(c.g900) || 0, g460: Number(c.g460) || 0, g280: Number(c.g280) || 0, pet: Number(c.pet) || 0,
    points: pts, reward: state.recycleReward
  };

  let claimId = 'RC-LOCAL';
  try {
    const res = await apiPost({ action: 'logRecycle', claim });
    if (res && res.ok && res.claimId) claimId = res.claimId;
  } catch (_) {}

  state.recycleClaims.unshift({
    claimId, date: `${todayDateShort()}, ${nowTimeShort()} WIB`,
    points: pts, reward: claim.reward, approvalStatus: 'Pending', issuedPromoCode: ''
  });
  state.recycleCounts = { g900: 0, g460: 0, g280: 0, pet: 0 };
  saveState();
  renderClub();

  openWaLink([
    'Halo Baduy Forest Honey! ♻️',
    `Bottle Recycling Claim: *${claimId}*`,
    `Member: ${claim.memberName} (${claim.cardNo})`,
    `Counts: 900g×${claim.g900}, 460g×${claim.g460}, 280g×${claim.g280}, PET×${claim.pet}`,
    `Total Points: *${pts} pts*`,
    `Selected Free Jar: *${claim.reward}* (+ 20% OFF promo upon approval)`,
    '',
    'Attached below is my photo proof of the rinsed clean bottles! 🙏'
  ].join('\n'));
}

// ---------------- CLEAN ACCOUNT PAGE (Zero card graphics, zero card numbers, blue tick) ----------------
function renderAccount() {
  const wrap = document.getElementById('account-content');
  if (!wrap) return;
  const isId = state.lang === 'id';
  const name = getProfileDisplayName();
  const ongoingCount = state.orders.filter(isOrderOngoing).length;

  wrap.innerHTML = `
    <!-- Clean Profile Header (NO card number, NO Cloud Synced pill!) -->
    <div class="rounded-3xl border border-stone-200 bg-white p-4 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        ${renderAvatarHtml('w-14 h-14')}
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <h2 class="font-serif text-[22px] leading-tight font-semibold text-stone-900 truncate">${esc(name)}</h2>
            <button type="button" onclick="openEditProfileModal()"
              class="px-3 py-1 rounded-full border border-stone-200 bg-stone-50 text-[11px] font-semibold text-stone-700 shrink-0">
              ${isId ? 'Ubah' : 'Edit'}
            </button>
          </div>

          <!-- Gmail + Blue Verified Tick -->
          <div class="mt-1 flex items-center gap-1.5 text-xs text-stone-600 min-w-0">
            <span class="truncate">${state.profile.email ? esc(state.profile.email) : (isId ? 'Belum ada email' : 'No email added')}</span>
            ${state.profile.email && state.profile.emailVerified
              ? blueTickSvg('Email / Google Verified')
              : `<button type="button" onclick="openEmailOtpModal()" class="text-[10px] font-bold text-forest shrink-0 underline">${isId ? 'Verifikasi' : 'Verify'}</button>`}
          </div>

          <!-- Contact Number + Option D WA Verify -->
          <div class="mt-1 flex items-center gap-1.5 text-xs text-stone-600 min-w-0">
            <span class="truncate">📱 ${state.profile.phone ? esc(state.profile.phone) : (isId ? 'Belum ada WhatsApp' : 'No WhatsApp added')}</span>
            ${state.profile.phone && state.profile.phoneVerified
              ? `<span class="px-1.5 py-0.5 rounded-full bg-emerald-50 text-forest text-[9px] font-bold shrink-0">✓ WA</span>`
              : `<button type="button" onclick="openWaVerifyModal()" class="text-[10px] font-bold text-forest shrink-0 underline">${isId ? 'Verifikasi' : 'Verify'}</button>`}
          </div>
        </div>
      </div>

      ${(!state.profile.emailVerified) ? `<div id="bf-google-signin-slot" class="pt-1 flex justify-center"></div>` : ''}
    </div>

    <!-- Single Clean Link to Club (NO card number shown here!) -->
    <button type="button" onclick="switchTab('club')"
      class="w-full rounded-2xl border border-amber-300/60 bg-amber-50 px-4 py-3 flex items-center justify-between gap-2 text-left shadow-xs active:scale-[0.99] transition">
      <span class="flex items-center gap-2 text-xs font-semibold text-amber-950">
        <span aria-hidden="true">★</span>
        <span>${isId ? 'Lihat Kartu Member' : 'View Membership Card'}</span>
      </span>
      <span class="text-xs font-bold text-amber-900">→</span>
    </button>

    <!-- Professional Menu List -->
    <div class="rounded-3xl border border-stone-200 bg-white divide-y divide-stone-100 overflow-hidden shadow-xs">
      <button type="button" onclick="openEditProfileModal()" class="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-50 transition">
        <div class="min-w-0">
          <div class="text-xs font-semibold text-stone-900">${isId ? 'Info Pribadi & Alamat Tersimpan' : 'Personal Info & Saved Address'}</div>
          <div class="text-[11px] text-stone-500 truncate mt-0.5">${state.profile.address ? esc(state.profile.address) : (isId ? 'Tambahkan alamat pengiriman default' : 'Set your default delivery address')}</div>
        </div>
        <span class="text-stone-400 text-sm">›</span>
      </button>

      <button type="button" onclick="switchTab('activity')" class="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-50 transition">
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-stone-900">${isId ? 'Aktivitas & Pesanan' : 'Activity'}</span>
            ${ongoingCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full bg-forest text-white text-[9px] font-bold">${ongoingCount}</span>` : ''}
          </div>
          <div class="text-[11px] text-stone-500 mt-0.5">${isId ? 'Riwayat, status OTW live, jadwal & draft' : 'Order history, live OTW timeline, scheduled & draft'}</div>
        </div>
        <span class="text-stone-400 text-sm">›</span>
      </button>

      <button type="button" onclick="switchTab('settings')" class="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-50 transition">
        <div class="min-w-0">
          <div class="text-xs font-semibold text-stone-900">${isId ? 'Pengaturan' : 'Settings'}</div>
          <div class="text-[11px] text-stone-500 mt-0.5">${isId ? 'Sinkron cloud, pulihkan akun, notifikasi & keluar' : 'Cloud sync, restore account, notifications & sign out'}</div>
        </div>
        <span class="text-stone-400 text-sm">›</span>
      </button>

      <button type="button" onclick="openLabModal()" class="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-50 transition">
        <div class="min-w-0">
          <div class="text-xs font-semibold text-stone-900">${isId ? 'Hasil Uji Lab & Sertifikat Halal' : 'Lab-Tested Purity & 100% Halal'}</div>
          <div class="text-[11px] text-stone-500 mt-0.5">${isId ? 'Madu hutan liar murni dari Banten' : 'Raw wild harvest from Hutan Baduy, Banten'}</div>
        </div>
        <span class="text-stone-400 text-sm">›</span>
      </button>

      <button type="button" onclick="openWaLink('Halo Baduy Forest Honey, saya butuh bantuan mengenai akun atau pesanan.')" class="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-50 transition">
        <div class="min-w-0">
          <div class="text-xs font-semibold text-stone-900">${isId ? 'Pusat Bantuan (WhatsApp)' : 'Help Center'}</div>
          <div class="text-[11px] text-stone-500 mt-0.5">${isId ? 'Tanya ongkir, produk, atau pesanan korporat' : 'Ask about shipping quotes, products, or bulk gifting'}</div>
        </div>
        <span class="text-stone-400 text-sm">›</span>
      </button>

      <button type="button" onclick="openTermsModal()" class="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-50 transition">
        <div class="text-xs font-semibold text-stone-900">${isId ? 'Syarat, Ketentuan & Privasi' : 'Terms & Privacy'}</div>
        <span class="text-stone-400 text-sm">›</span>
      </button>
    </div>
  `;

  if (!state.profile.emailVerified) {
    setTimeout(mountGoogleSignInButton, 50);
  }
}

// ---------------- SETTINGS SUB-VIEW (Cloud Sync, Restore, Reminders & Sign Out) ----------------
function renderSettings() {
  const wrap = document.getElementById('settings-content');
  if (!wrap) return;
  const isId = state.lang === 'id';
  const notifPerm = ('Notification' in window) ? Notification.permission : 'unsupported';
  const syncLabel = state.sync.lastSyncedAt
    ? `${isId ? 'Terakhir sinkron:' : 'Last synced:'} ${esc(state.sync.lastSyncedAt)}`
    : (isId ? 'Belum pernah disinkronkan' : 'Not synced on this device yet');

  wrap.innerHTML = `
    <div class="flex items-center gap-2 pt-1">
      <button type="button" onclick="switchTab('account')" aria-label="Back to Account"
        class="w-9 h-9 rounded-full border border-stone-200 bg-white flex items-center justify-center text-sm font-bold">←</button>
      <h1 class="font-serif text-3xl font-semibold text-stone-900">${isId ? 'Pengaturan' : 'Settings'}</h1>
    </div>

    <!-- Cloud Sync (moved out of Account!) -->
    <div class="rounded-2xl border border-stone-200 bg-white p-4 space-y-3 shadow-xs">
      <div class="flex items-center justify-between gap-2">
        <div>
          <div class="text-xs font-bold text-stone-900">☁️ ${isId ? 'Status Cloud Sync' : 'Cloud Sync Status'}</div>
          <div class="text-[11px] text-stone-500 mt-0.5">${syncLabel}</div>
        </div>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${state.sync.status === 'ok' ? 'bg-emerald-50 text-forest' : (state.sync.status === 'error' ? 'bg-red-50 text-red-700' : 'bg-stone-100 text-stone-500')}">
          ${state.sync.status === 'ok' ? 'Synced' : (state.sync.status === 'error' ? 'Error' : 'Idle')}
        </span>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="syncFromCloud(false)"
          class="py-2 rounded-full bg-forest text-white text-xs font-semibold">↻ ${isId ? 'Sinkron Sekarang' : 'Sync Now'}</button>
        <button type="button" onclick="openRestoreAccountModal()"
          class="py-2 rounded-full border border-stone-200 bg-stone-50 text-stone-800 text-xs font-semibold">${isId ? 'Pulihkan Akun' : 'Restore Account'}</button>
      </div>
    </div>

    <!-- Creative Honey Reminders & OS Push -->
    <div class="rounded-2xl border border-stone-200 bg-white p-4 space-y-3 shadow-xs">
      <div class="flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="text-xs font-bold text-stone-900">🔔 ${isId ? 'Pengingat Madu Kreatif' : 'Creative Honey Reminders'}</div>
          <div class="text-[11px] text-stone-500 mt-0.5">${isId ? 'Pop-up lucu untuk keranjang tertinggal & isi ulang toples' : 'Fun nudges for forgotten bags & empty jar refills (max 1×/12h)'}</div>
        </div>
        <button type="button" onclick="toggleReminders()"
          class="w-11 h-6 rounded-full p-0.5 transition shrink-0 ${state.settings.remindersEnabled ? 'bg-forest' : 'bg-stone-300'}">
          <span class="block w-5 h-5 rounded-full bg-white shadow transition-transform ${state.settings.remindersEnabled ? 'translate-x-5' : 'translate-x-0'}"></span>
        </button>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="enableBrowserNotifications()"
          class="py-2 rounded-full border border-stone-200 bg-stone-50 text-[11px] font-semibold text-stone-800">
          ${notifPerm === 'granted' ? '✓ Alerts Enabled' : (isId ? 'Aktifkan Notif HP' : 'Enable Alert Permission')}
        </button>
        <button type="button" onclick="showCreativeNudge(null, true)"
          class="py-2 rounded-full border border-forest/30 bg-emerald-50 text-[11px] font-semibold text-forest">
          ${isId ? 'Tes Pop-up Lucu' : 'Preview Pop-up'}
        </button>
      </div>
      <p class="text-[10px] text-stone-400 leading-snug">
        ${isId ? 'Tips iPhone: gunakan Share → Tambah ke Layar Utama untuk menerima notifikasi web.' : 'Tip: On iPhone/iPad, tap Share → Add to Home Screen to unlock browser notifications.'}
      </p>
    </div>

    <!-- Sign Out -->
    <div class="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
      <button type="button" onclick="confirmSignOut()"
        class="w-full py-2.5 rounded-full bg-red-50 text-red-700 text-xs font-bold">
        ${isId ? 'Keluar dari Perangkat Ini' : 'Sign Out on This Device'}
      </button>
      <p class="text-[10px] text-stone-400 text-center mt-2">
        Baduy Forest Honey App v${CONFIG.APP_VERSION}
      </p>
    </div>
  `;
}

function toggleReminders() {
  state.settings.remindersEnabled = !state.settings.remindersEnabled;
  saveState();
  renderSettings();
  showToast(state.settings.remindersEnabled ? 'Reminders ON 🍯' : 'Reminders paused');
}

function confirmSignOut() {
  openDetailModal(`
    <div class="space-y-3 text-center py-2">
      <div class="text-3xl">👋</div>
      <h3 class="font-serif text-xl font-semibold text-stone-900">${state.lang === 'id' ? 'Keluar dari akun?' : 'Sign out on this device?'}</h3>
      <p class="text-xs text-stone-500">${state.lang === 'id' ? 'Riwayat pesanan & kartu tetap aman di cloud. Kamu bisa memulihkannya kapan saja di Pengaturan.' : 'Your orders & membership stay safely in Google Sheets. You can restore anytime using your email, WhatsApp, or Card No.'}</p>
      <div class="grid grid-cols-2 gap-2 pt-2">
        <button type="button" onclick="closeDetailModal()" class="py-2.5 rounded-full border border-stone-200 text-xs font-semibold">Cancel</button>
        <button type="button" onclick="doSignOut()" class="py-2.5 rounded-full bg-red-700 text-white text-xs font-bold">Sign Out</button>
      </div>
    </div>
  `);
}

function doSignOut() {
  const keepLang = state.lang;
  const keepTheme = state.theme;
  localStorage.removeItem(CONFIG.STORAGE_KEY);
  state = defaultState();
  state.lang = keepLang;
  state.theme = keepTheme;
  saveState();
  closeDetailModal();
  showToast('Signed out');
  switchTab('shop');
}

// ---------------- OPTION D: EMAIL OTP, WA HANDSHAKE, GOOGLE SIGN-IN & RESTORE ----------------
function mountGoogleSignInButton() {
  const slot = document.getElementById('bf-google-signin-slot');
  if (!slot || !CONFIG.GOOGLE_CLIENT_ID) return;

  const renderBtn = () => {
    if (!window.google?.accounts?.id) return;
    window.google.accounts.id.initialize({
      client_id: CONFIG.GOOGLE_CLIENT_ID,
      callback: handleGoogleCredential
    });
    slot.innerHTML = '';
    window.google.accounts.id.renderButton(slot, {
      theme: state.theme === 'dark' ? 'filled_black' : 'outline',
      size: 'medium', shape: 'pill', text: 'continue_with'
    });
  };

  if (window.google?.accounts?.id) { renderBtn(); return; }
  if (_gisLoaded) return;
  _gisLoaded = true;
  const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client';
  s.async = true; s.defer = true;
  s.onload = renderBtn;
  s.onerror = () => { _gisLoaded = false; };
  document.head.appendChild(s);
}

function decodeJwtPayload(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(atob(base64).split('').map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
    return JSON.parse(json);
  } catch (_) {
    return null;
  }
}

async function handleGoogleCredential(resp) {
  const payload = decodeJwtPayload(resp?.credential || '');
  if (!payload || !payload.email) { showToast('Google Sign-In failed.', 'danger'); return; }

  state.profile.email = String(payload.email).toLowerCase();
  if (!state.profile.firstName && payload.given_name) state.profile.firstName = payload.given_name;
  if (!state.profile.lastName && payload.family_name) state.profile.lastName = payload.family_name;
  if (payload.picture) state.profile.avatar = payload.picture;
  state.profile.emailVerified = Boolean(payload.email_verified);
  if (!state.member.cardNo) {
    state.member.cardNo = generateCardNo();
    state.member.joinedDate = todayDateShort();
  }
  saveState();

  try {
    await apiPost({
      action: 'upsertMember',
      profile: { ...state.profile, googleVerified: Boolean(payload.email_verified) },
      member: state.member
    });
  } catch (_) {}
  await syncFromCloud(true);
  showToast('✓ Google verified!');
  rerenderCurrentView();
}

function openEmailOtpModal() {
  const isId = state.lang === 'id';
  openDetailModal(`
    <div class="space-y-3.5">
      <div class="flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-stone-900">${isId ? 'Verifikasi Email (OTP)' : 'Verify Email (OTP)'}</h2>
        <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 text-xs font-bold">✕</button>
      </div>
      <p class="text-xs text-stone-600">${isId ? 'Kami kirim 6 digit kode OTP ke email kamu untuk centang biru & membuka diskon member 10%.' : 'We send a 6-digit OTP to your inbox to activate your blue tick & unlock your 10% welcome promo.'}</p>

      <div class="space-y-2">
        <input id="otp-email-input" type="email" value="${esc(state.profile.email || '')}" placeholder="you@gmail.com"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-xs" />
        <button id="otp-send-btn" type="button" onclick="sendEmailOtpAction()"
          class="w-full py-2.5 rounded-full bg-forest text-white text-xs font-semibold">${isId ? 'Kirim Kode 6 Digit' : 'Send 6-Digit Code'}</button>
      </div>

      <div id="otp-verify-section" class="space-y-2 pt-2 border-t border-stone-100">
        <input id="otp-code-input" type="text" inputmode="numeric" maxlength="6" placeholder="${isId ? 'Masukkan 6 digit kode' : 'Enter 6-digit OTP'}"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-center font-mono text-sm tracking-widest" />
        <button id="otp-verify-btn" type="button" onclick="verifyEmailOtpAction()"
          class="w-full py-2.5 rounded-full border border-forest text-forest text-xs font-bold">${isId ? 'Konfirmasi Kode' : 'Verify Code'}</button>
      </div>
    </div>
  `);
}

async function sendEmailOtpAction() {
  const email = (document.getElementById('otp-email-input')?.value || '').trim().toLowerCase();
  if (!email || !email.includes('@')) { showToast('Enter a valid email.', 'danger'); return; }
  const btn = document.getElementById('otp-send-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
  try {
    const res = await apiPost({ action: 'sendEmailOtp', email });
    if (!res || !res.ok) throw new Error(res?.error || 'Could not send OTP.');
    state.profile.email = email;
    saveState();
    showToast(`✓ Code sent to ${email} (check spam too!)`);
  } catch (err) {
    showToast(err.message, 'danger');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = state.lang === 'id' ? 'Kirim Ulang Kode' : 'Resend Code'; }
  }
}

async function verifyEmailOtpAction() {
  const email = (document.getElementById('otp-email-input')?.value || state.profile.email || '').trim().toLowerCase();
  const code = (document.getElementById('otp-code-input')?.value || '').replace(/\D/g, '');
  if (code.length !== 6) { showToast('Enter the 6-digit code.', 'danger'); return; }
  const btn = document.getElementById('otp-verify-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Checking...'; }
  try {
    const res = await apiPost({
      action: 'verifyEmailOtp', email, code,
      phone: normalizePhone(state.profile.phone), cardNo: state.member.cardNo
    });
    if (!res || !res.ok) throw new Error(res?.error || 'Invalid OTP.');
    state.profile.email = email;
    state.profile.emailVerified = true;
    saveState();
    closeDetailModal();
    showToast('✓ Email verified!');
    rerenderCurrentView();
  } catch (err) {
    showToast(err.message, 'danger');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = state.lang === 'id' ? 'Konfirmasi Kode' : 'Verify Code'; }
  }
}

function openWaVerifyModal() {
  const isId = state.lang === 'id';
  const codeBox = state.profile.waVerifyCode
    ? `<div class="rounded-2xl bg-emerald-50 border border-forest/20 p-3 text-center space-y-2">
        <div class="text-[10px] font-bold uppercase text-forest">${isId ? 'Kode Handshake Kamu' : 'Your Handshake Code'}</div>
        <div class="font-mono text-lg font-bold text-stone-900">${esc(state.profile.waVerifyCode)}</div>
        <button type="button" onclick="sendWaVerifyToOwner()"
          class="w-full py-2 rounded-full bg-forest text-white text-xs font-bold">${isId ? 'Kirim Kode ke WhatsApp Kami →' : 'Send Code to Our WhatsApp →'}</button>
        <button type="button" onclick="syncFromCloud(false).then(()=>{if(state.profile.phoneVerified) closeDetailModal();})"
          class="w-full py-2 rounded-full border border-stone-200 bg-white text-[11px] font-semibold text-stone-700">${isId ? 'Sudah Kirim • Cek Status' : 'I Sent It • Check Status'}</button>
      </div>`
    : '';

  openDetailModal(`
    <div class="space-y-3.5">
      <div class="flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-stone-900">${isId ? 'Verifikasi WhatsApp' : 'Verify WhatsApp'}</h2>
        <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 text-xs font-bold">✕</button>
      </div>
      <p class="text-xs text-stone-600">${isId ? 'Gratis & aman! Buat kode unik lalu kirim satu chat ke WhatsApp resmi kami untuk konfirmasi kepemilikan nomor.' : 'Free & secure handshake! Generate a one-time code and send it straight from your WhatsApp number to confirm ownership.'}</p>
      <div class="space-y-2">
        <input id="wa-verify-phone" type="tel" value="${esc(state.profile.phone || '')}" placeholder="08123456789"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-xs" />
        <button id="wa-code-btn" type="button" onclick="requestWaVerifyAction()"
          class="w-full py-2.5 rounded-full bg-forest text-white text-xs font-semibold">${state.profile.waVerifyCode ? (isId ? 'Perbarui Kode' : 'Refresh Code') : (isId ? 'Buat Kode Verifikasi' : 'Get Verify Code')}</button>
      </div>
      ${codeBox}
    </div>
  `);
}

async function requestWaVerifyAction() {
  const phone = normalizePhone(document.getElementById('wa-verify-phone')?.value || '');
  if (!phone || phone.length < 9) { showToast('Enter a valid WhatsApp number.', 'danger'); return; }
  const btn = document.getElementById('wa-code-btn');
  if (btn) { btn.disabled = true; btn.textContent = '...'; }
  try {
    const res = await apiPost({
      action: 'requestWaVerify',
      email: state.profile.email, phone, cardNo: state.member.cardNo,
      firstName: state.profile.firstName, lastName: state.profile.lastName
    });
    if (!res || !res.ok) throw new Error(res?.error || 'Could not create code.');
    if (phone !== normalizePhone(state.profile.phone)) state.profile.phoneVerified = false;
    state.profile.phone = res.phone || phone;
    state.profile.waVerifyCode = res.waVerifyCode;
    saveState();
    openWaVerifyModal();
  } catch (err) {
    showToast(err.message, 'danger');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function openEditProfileModal() {
  const p = state.profile;
  const isId = state.lang === 'id';
  openDetailModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-stone-900">${isId ? 'Ubah Profil' : 'Edit Profile'}</h2>
        <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 text-xs font-bold">✕</button>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <input id="ep-first" type="text" value="${esc(p.firstName)}" placeholder="${isId ? 'Nama depan' : 'First name'}"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
        <input id="ep-last" type="text" value="${esc(p.lastName)}" placeholder="${isId ? 'Nama belakang' : 'Last name'}"
          class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
      </div>
      <input id="ep-email" type="email" value="${esc(p.email)}" placeholder="Gmail / Email"
        class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
      <input id="ep-phone" type="tel" value="${esc(p.phone)}" placeholder="WhatsApp (+62...)"
        class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
      <textarea id="ep-address" rows="3" placeholder="${isId ? 'Alamat lengkap pengiriman' : 'Default delivery address'}"
        class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs">${esc(p.address)}</textarea>
      <button type="button" onclick="saveProfileEdits()" class="w-full py-2.5 rounded-full bg-forest text-white text-xs font-bold">${isId ? 'Simpan Perubahan' : 'Save Profile'}</button>
    </div>
  `);
}

async function saveProfileEdits() {
  const fn = (document.getElementById('ep-first')?.value || '').trim();
  const ln = (document.getElementById('ep-last')?.value || '').trim();
  const em = (document.getElementById('ep-email')?.value || '').trim().toLowerCase();
  const ph = normalizePhone(document.getElementById('ep-phone')?.value || '');
  const ad = (document.getElementById('ep-address')?.value || '').trim();

  if (em && em !== (state.profile.email || '').toLowerCase()) state.profile.emailVerified = false;
  if (ph && ph !== normalizePhone(state.profile.phone || '')) state.profile.phoneVerified = false;

  state.profile.firstName = fn;
  state.profile.lastName = ln;
  if (em) state.profile.email = em;
  if (ph) state.profile.phone = ph;
  state.profile.address = ad;
  saveState();
  closeDetailModal();
  rerenderCurrentView();
  showToast(state.lang === 'id' ? 'Profil disimpan!' : 'Profile saved!');

  try { await apiPost({ action: 'upsertMember', profile: state.profile, member: state.member }); } catch (_) {}
}

function openRestoreAccountModal() {
  const isId = state.lang === 'id';
  openDetailModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-stone-900">${isId ? 'Pulihkan Akun' : 'Restore Account'}</h2>
        <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 text-xs font-bold">✕</button>
      </div>
      <p class="text-xs text-stone-600">${isId ? 'Masukkan Email, No. WhatsApp, atau Nomor Kartu untuk menarik riwayat pesanan & kartu membermu.' : 'Enter your Email, WhatsApp number, or Membership Card No. to pull your orders, promos & card.'}</p>
      <input id="restore-email" type="email" value="${esc(state.profile.email || '')}" placeholder="Email (optional)"
        class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
      <input id="restore-phone" type="tel" value="${esc(state.profile.phone || '')}" placeholder="WhatsApp No. (optional)"
        class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
      <input id="restore-card" type="text" value="${esc(state.member.cardNo || '')}" placeholder="Card No. e.g. BFH-1234-5678 (optional)"
        class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs uppercase" />
      <button type="button" onclick="runRestoreAccount()" class="w-full py-2.5 rounded-full bg-forest text-white text-xs font-bold">${isId ? 'Tarik Data Sekarang' : 'Pull My Data'}</button>
    </div>
  `);
}

async function runRestoreAccount() {
  const email = (document.getElementById('restore-email')?.value || '').trim().toLowerCase();
  const phone = normalizePhone(document.getElementById('restore-phone')?.value || '');
  const cardNo = (document.getElementById('restore-card')?.value || '').trim().toUpperCase();
  if (!email && !phone && !cardNo) { showToast('Enter at least one identifier.', 'danger'); return; }
  if (email) state.profile.email = email;
  if (phone) state.profile.phone = phone;
  if (cardNo) state.member.cardNo = cardNo;
  saveState();
  const res = await syncFromCloud(false);
  if (res && res.ok) closeDetailModal();
}

function openTermsModal() {
  openDetailModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-stone-900">Terms &amp; Privacy</h2>
        <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 text-xs font-bold">✕</button>
      </div>
      <div class="text-xs text-stone-600 space-y-2 leading-relaxed">
        <p><strong>Shipping Quotes:</strong> Courier costs vary by distance from Bandung and package weight. Exact fees are confirmed via WhatsApp before transfer.</p>
        <p><strong>Cancellations:</strong> Orders may be canceled directly inside Activity while in Placed, Payment Confirmed, or Preparing status.</p>
        <p><strong>Promos &amp; Recycling:</strong> Personal promo codes are single-use and locked to your member account. Recycling rewards require rinsed clean containers with photo proof approved by Baduy Forest Honey.</p>
        <p><strong>Privacy:</strong> Your name, contact info, and saved address are used strictly to fulfill orders, verify membership, and sync your Activity history.</p>
      </div>
    </div>
  `);
}

// ---------------- GOJEK-STYLE ACTIVITY SUB-VIEW + LIVE OTW TIMELINE ----------------
function renderActivity() {
  const wrap = document.getElementById('activity-content');
  if (!wrap) return;
  const isId = state.lang === 'id';

  // Auto-refresh statuses quietly when entering Activity (max once every 30s)
  if ((Date.now() - _lastActivitySyncMs) > 30000 && (state.profile.email || state.profile.phone || state.member.cardNo)) {
    _lastActivitySyncMs = Date.now();
    syncFromCloud(true);
  }

  const tabs = [
    { key: 'history',   label: isId ? 'Riwayat' : 'History' },
    { key: 'ongoing',   label: isId ? 'Proses' : 'Ongoing' },
    { key: 'scheduled', label: isId ? 'Terjadwal' : 'Scheduled' },
    { key: 'draft',     label: 'Draft' }
  ];

  const chips = [
    { key: 'all',       label: isId ? 'Semua' : 'All' },
    { key: 'orders',    label: isId ? 'Madu' : 'Orders' },
    { key: 'hampers',   label: 'Hampers' },
    { key: 'recycling', label: isId ? 'Daur Ulang' : 'Recycling' }
  ];

  const totalDeliveredSpend = state.orders
    .filter((o) => normalizeStatus(o.status) === 'delivered')
    .reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const totalSaved = state.orders
    .filter((o) => normalizeStatus(o.status) !== 'canceled')
    .reduce((sum, o) => sum + (Number(o.discountAmount) || 0), 0);

  // Build visible list based on tab + filter chips
  let bodyHtml = '';
  if (state.activityTab === 'draft') {
    if (!state.bag.length) {
      bodyHtml = emptyActivityHtml('🛒', isId ? 'Belum ada draft' : 'No draft items', isId ? 'Tambahkan madu atau hampers ke keranjang untuk menyimpannya di sini.' : 'Items added to your bag appear here until checkout.');
    } else {
      const { itemsTotal } = getBagTotals();
      bodyHtml = `
        <div class="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-xs space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-semibold text-stone-500">${isId ? 'Draft Keranjang Aktif' : 'Active Bag Draft'}</span>
            <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold">${state.bag.reduce((s, i) => s + i.qty, 0)} items</span>
          </div>
          <div class="space-y-1.5">
            ${state.bag.map((it) => `
              <div class="flex items-center gap-2.5 text-xs">
                <img src="${esc(it.img)}" onerror="safeImgFallback(this)" class="w-10 h-10 rounded-lg object-cover border border-stone-200 shrink-0" />
                <div class="min-w-0 flex-1 truncate font-medium">${it.qty}× ${esc(it.name)}</div>
                <div class="font-semibold text-stone-800 shrink-0">${formatRp(it.price * it.qty)}</div>
              </div>
            `).join('')}
          </div>
          <div class="pt-2 border-t border-stone-100 flex items-center justify-between">
            <strong class="text-sm">${formatRp(itemsTotal)}</strong>
            <div class="flex gap-2">
              <button type="button" onclick="switchTab('shop')" class="px-3 py-1.5 rounded-full border border-stone-200 text-[11px] font-semibold">${isId ? '＋ Tambah' : '＋ Add More'}</button>
              <button type="button" onclick="openBagModal()" class="px-3.5 py-1.5 rounded-full bg-forest text-white text-[11px] font-bold">Checkout →</button>
            </div>
          </div>
        </div>
      `;
    }
  } else {
    const showOrders = state.activityFilter !== 'recycling';
    const showRecycle = (state.activityFilter === 'all' || state.activityFilter === 'recycling') && state.activityTab !== 'scheduled';

    const orders = showOrders ? state.orders.filter((o) => {
      const sched = isOrderScheduled(o);
      const ongoing = isOrderOngoing(o);
      if (state.activityTab === 'ongoing' && !(ongoing && !sched)) return false;
      if (state.activityTab === 'scheduled' && !sched) return false;
      if (state.activityTab === 'history' && ongoing) return false;

      if (state.activityFilter === 'hampers' && !isHamperOrder(o)) return false;
      if (state.activityFilter === 'orders' && isHamperOrder(o)) return false;
      if (state.activityStatusFilter !== 'all' && normalizeStatus(o.status) !== state.activityStatusFilter) return false;
      return true;
    }) : [];

    const recycles = showRecycle ? state.recycleClaims.filter((rc) => {
      const approved = String(rc.approvalStatus || '').toLowerCase() === 'approved';
      if (state.activityTab === 'ongoing') return !approved;
      if (state.activityTab === 'history') return approved;
      return false;
    }) : [];

    const orderCards = orders.map(renderActivityOrderCard).join('');
    const recycleCards = recycles.map((rc) => {
      const approved = String(rc.approvalStatus || '').toLowerCase() === 'approved';
      return `
        <div class="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-xs space-y-2">
          <div class="flex items-center justify-between text-[11px]">
            <span class="text-stone-500">${esc(rc.date || '')}</span>
            <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-forest text-[10px] font-bold">♻️ Recycling</span>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-2xl shrink-0">♻️</div>
            <div class="min-w-0 flex-1">
              <div class="text-sm font-bold text-stone-900 truncate">${esc(rc.reward)} (${rc.points} pts)</div>
              <div class="text-[11px] text-stone-500 truncate">${esc(rc.claimId)}${rc.issuedPromoCode ? ` • Promo: ${esc(rc.issuedPromoCode)}` : ''}</div>
              <div class="text-[11px] font-semibold mt-0.5 ${approved ? 'text-forest' : 'text-amber-800'}">
                ${approved ? '✓ Approved • Free 140g + 20% OFF issued' : '🕒 Pending proof review on WhatsApp'}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    bodyHtml = (orderCards + recycleCards) || emptyActivityHtml(
      state.activityTab === 'ongoing' ? '🛵' : '🍯',
      isId ? 'Belum ada aktivitas di tab ini' : 'Nothing here yet',
      state.activityTab === 'ongoing'
        ? (isId ? 'Pesanan aktif & status OTW live akan muncul di sini.' : 'Active orders and live OTW delivery timelines show up here.')
        : (isId ? 'Semua pesanan selesai atau dibatalkan tersimpan rapi di sini.' : 'Completed and canceled orders are saved here.')
    );
  }

  wrap.innerHTML = `
    <!-- Gojek-style Top Header -->
    <div class="flex items-center justify-between gap-2 pt-1">
      <div class="flex items-center gap-2 min-w-0">
        <button type="button" onclick="switchTab('account')" aria-label="Back to Account"
          class="w-9 h-9 rounded-full border border-stone-200 bg-white flex items-center justify-center text-sm font-bold shrink-0">←</button>
        <h1 class="font-serif text-3xl font-semibold text-stone-900 truncate">${isId ? 'Aktivitas' : 'Activity'}</h1>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" onclick="openWaLink('Halo Baduy Forest Honey, saya butuh bantuan mengenai pesanan saya.')"
          class="px-3 py-1.5 rounded-full border border-stone-200 bg-white text-[11px] font-semibold text-stone-800">? ${isId ? 'Bantuan' : 'Help Center'}</button>
        <button type="button" onclick="_lastActivitySyncMs=Date.now(); syncFromCloud(false);" aria-label="Refresh statuses"
          class="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-xs font-bold text-stone-700">↻</button>
      </div>
    </div>

    <!-- Underline Tabs -->
    <div class="flex border-b border-stone-200 overflow-x-auto no-scrollbar">
      ${tabs.map((tb) => {
        const active = state.activityTab === tb.key;
        return `<button type="button" onclick="state.activityTab='${tb.key}'; saveState(); renderActivity();"
          class="flex-1 whitespace-nowrap px-2 py-2.5 text-xs font-bold border-b-2 transition ${active ? 'border-forest text-stone-900' : 'border-transparent text-stone-400'}">${tb.label}</button>`;
      }).join('')}
    </div>

    <!-- Filter Chips -->
    <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
      ${chips.map((ch) => {
        const active = state.activityFilter === ch.key;
        return `<button type="button" onclick="state.activityFilter='${ch.key}'; saveState(); renderActivity();"
          class="px-3.5 py-1.5 rounded-full text-[11px] font-semibold border whitespace-nowrap transition ${active ? 'bg-forest text-white border-forest' : 'bg-white text-stone-700 border-stone-200'}">${ch.label}</button>`;
      }).join('')}
      <select onchange="state.activityStatusFilter=this.value; saveState(); renderActivity();"
        class="px-3 py-1.5 rounded-full text-[11px] font-semibold border border-stone-200 bg-white text-stone-700 shrink-0">
        <option value="all" ${state.activityStatusFilter === 'all' ? 'selected' : ''}>Status ⌄</option>
        <option value="placed" ${state.activityStatusFilter === 'placed' ? 'selected' : ''}>Placed</option>
        <option value="preparing" ${state.activityStatusFilter === 'preparing' ? 'selected' : ''}>Preparing</option>
        <option value="otw" ${state.activityStatusFilter === 'otw' ? 'selected' : ''}>OTW</option>
        <option value="delivered" ${state.activityStatusFilter === 'delivered' ? 'selected' : ''}>Delivered</option>
        <option value="canceled" ${state.activityStatusFilter === 'canceled' ? 'selected' : ''}>Canceled</option>
      </select>
    </div>

    <!-- Summary Bar (like GoPay transactions) -->
    <button type="button" onclick="openSpendSummaryModal()"
      class="w-full rounded-2xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 flex items-center justify-between gap-2 text-left">
      <div class="flex items-center gap-2 min-w-0">
        <span class="text-base">🧾</span>
        <span class="text-xs font-semibold text-stone-800 truncate">${isId ? 'Ringkasan Belanja & Hemat Promo' : 'Total Spend & Promo Savings'}</span>
      </div>
      <span class="text-[11px] font-bold text-forest shrink-0">${formatRp(totalDeliveredSpend)}${totalSaved > 0 ? ' • Saved' : ''} ›</span>
    </button>

    <!-- Cards -->
    <div class="space-y-3">${bodyHtml}</div>
  `;
}

function emptyActivityHtml(icon, title, sub) {
  return `
    <div class="rounded-2xl border border-stone-200 bg-white p-8 text-center space-y-1.5">
      <div class="text-3xl">${icon}</div>
      <div class="font-serif text-lg font-semibold text-stone-900">${esc(title)}</div>
      <p class="text-[11px] text-stone-500 max-w-xs mx-auto">${esc(sub)}</p>
    </div>
  `;
}

function renderActivityOrderCard(o) {
  const meta = getStatusMeta(o.status);
  const norm = normalizeStatus(o.status);
  const thumb = (Array.isArray(o.rawItems) && o.rawItems[0]?.img) ? o.rawItems[0].img : CONFIG.LOGO_SRC;
  const isCanceled = norm === 'canceled';
  const schedDate = extractScheduledDate(o);
  const idSafe = String(o.id || '').replace(/[^A-Za-z0-9_-]/g, '');

  const pillHtml = isCanceled
    ? `<span class="text-xs font-bold text-stone-400">Rp 0</span>`
    : `<span class="px-2 py-0.5 rounded-full text-[9px] font-bold ${meta.bgCls} ${meta.textCls}">${schedDate ? `📅 ${esc(schedDate)}` : esc(meta.short)}</span>`;

  return `
    <div class="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-xs space-y-2.5">
      <div class="flex items-center justify-between gap-2 text-[11px]">
        <span class="text-stone-500 truncate">${esc(o.createdAt || o.date || '')}</span>
        ${pillHtml}
      </div>

      <div onclick="openOrderTimelineModal('${idSafe}')" class="flex items-center gap-3 cursor-pointer">
        <img src="${esc(thumb)}" alt="Order" onerror="safeImgFallback(this)" class="w-12 h-12 rounded-xl object-cover border border-stone-200 bg-stone-50 shrink-0" />
        <div class="min-w-0 flex-1">
          <div class="text-sm font-bold text-stone-900 truncate">${esc(o.id)} • ${isCanceled ? formatRp(0) : formatRp(o.total)}</div>
          <div class="text-[11px] text-stone-500 truncate">${esc(o.items || '')}</div>
          <div class="text-[11px] font-semibold mt-0.5 flex items-center gap-1 ${meta.textCls}">
            <span>${meta.icon}</span>
            <span class="truncate">${esc(meta.label)}${norm === 'otw' && o.etaText ? ` • ${esc(o.etaText)}` : ''}</span>
          </div>
        </div>
      </div>

      <div class="flex flex-wrap gap-1.5 pt-1 border-t border-stone-100">
        <button type="button" onclick="openOrderTimelineModal('${idSafe}')"
          class="flex-1 min-w-[95px] py-1.5 px-2.5 rounded-full bg-emerald-50 text-forest text-[11px] font-bold">
          ${isOrderOngoing(o) ? (state.lang === 'id' ? 'Lacak Live' : 'Track Live') : (state.lang === 'id' ? 'Detail' : 'Details')}
        </button>
        ${isOrderCancelable(o)
          ? `<button type="button" onclick="openCancelOrderModal('${idSafe}')"
              class="py-1.5 px-3 rounded-full bg-red-50 text-red-700 text-[11px] font-semibold">${state.lang === 'id' ? 'Batalkan' : 'Cancel'}</button>`
          : ''}
        <button type="button" onclick="reorderOrder('${idSafe}')"
          class="py-1.5 px-3 rounded-full border border-stone-200 bg-white text-stone-800 text-[11px] font-semibold">${state.lang === 'id' ? 'Pesan Lagi' : 'Reorder'}</button>
      </div>
    </div>
  `;
}

// DoorDash / GoFood-style Order Timeline Modal
function openOrderTimelineModal(orderId) {
  const o = state.orders.find((x) => String(x.id).replace(/[^A-Za-z0-9_-]/g, '') === orderId);
  if (!o) return;
  const isId = state.lang === 'id';
  const norm = normalizeStatus(o.status);
  const meta = getStatusMeta(o.status);
  const tl = o.timeline || {};
  const idSafe = String(o.id || '').replace(/[^A-Za-z0-9_-]/g, '');

  const stageOrder = ['placed', 'preparing', 'otw', 'delivered'];
  const activeIdx = norm === 'payment_confirmed' ? 0 : stageOrder.indexOf(norm);

  const progressBar = norm === 'canceled'
    ? `<div class="rounded-xl bg-red-50 border border-red-200/60 p-3 text-xs text-red-700 font-semibold">
        ! ${isId ? 'Pesanan Dibatalkan' : 'Order Canceled'}${tl.canceledAt ? ` • ${esc(tl.canceledAt)}` : ''}
        ${o.cancelReason ? `<div class="text-[11px] font-normal mt-0.5">${isId ? 'Alasan:' : 'Reason:'} ${esc(o.cancelReason)}</div>` : ''}
      </div>`
    : `<div class="pt-1 pb-2">
        <div class="grid grid-cols-4 gap-1 relative">
          ${[
            { icon: '📝', label: isId ? 'Dibuat' : 'Placed' },
            { icon: '📦', label: isId ? 'Disiapkan' : 'Preparing' },
            { icon: '🛵', label: 'OTW' },
            { icon: '🏠', label: isId ? 'Sampai' : 'Delivered' }
          ].map((st, idx) => {
            const done = idx <= activeIdx;
            return `<div class="flex flex-col items-center text-center gap-1">
              <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm ${done ? 'bg-forest text-white shadow-xs' : 'bg-stone-100 text-stone-400'}">${st.icon}</div>
              <span class="text-[10px] font-semibold ${done ? 'text-stone-900' : 'text-stone-400'}">${st.label}</span>
            </div>`;
          }).join('')}
        </div>
        <div class="mt-3 space-y-1.5 text-[11px] border-t border-stone-100 pt-2.5">
          ${tl.placedAt ? `<div class="flex justify-between"><span class="text-stone-500">Order Placed</span><span class="font-medium">${esc(tl.placedAt)}</span></div>` : ''}
          ${tl.paidAt ? `<div class="flex justify-between"><span class="text-stone-500">Payment Confirmed</span><span class="font-medium">${esc(tl.paidAt)}</span></div>` : ''}
          ${tl.preparingAt ? `<div class="flex justify-between"><span class="text-stone-500">Preparing</span><span class="font-medium">${esc(tl.preparingAt)}</span></div>` : ''}
          ${tl.otwAt ? `<div class="flex justify-between"><span class="text-stone-500">OTW / Shipped</span><span class="font-medium">${esc(tl.otwAt)}</span></div>` : ''}
          ${tl.deliveredAt ? `<div class="flex justify-between"><span class="text-stone-500">Delivered</span><span class="font-medium text-forest">${esc(tl.deliveredAt)}</span></div>` : ''}
        </div>
      </div>`;

  // Driver / Live Resi card (shows whenever seller fills driverName / driverPlate / resi in Google Sheet!)
  const hasDriverOrResi = o.driverName || o.driverPlate || o.driverPhone || o.resi;
  const isResiUrl = /^https?:\/\//i.test(String(o.resi || '').trim());
  const driverHtml = hasDriverOrResi
    ? `<div class="rounded-2xl border border-stone-200 bg-stone-50 p-3 space-y-2">
        <div class="text-[10px] font-bold uppercase tracking-wider text-stone-500">${isId ? 'Kurir & Pelacakan Live' : 'Courier & Live Tracking'}</div>
        ${(o.driverName || o.driverPlate) ? `
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-xs font-bold text-stone-900">${esc(o.driverName || o.courier)}</div>
              ${o.driverPlate ? `<div class="text-[11px] font-mono text-stone-600">${esc(o.driverPlate)}</div>` : ''}
            </div>
            ${o.driverPhone ? `<a href="tel:${esc(o.driverPhone)}" class="px-3 py-1.5 rounded-full bg-forest text-white text-[11px] font-bold">Call</a>` : ''}
          </div>` : ''}
        ${o.resi ? (isResiUrl
          ? `<a href="${esc(o.resi)}" target="_blank" rel="noopener noreferrer" class="block w-full text-center py-2 rounded-full bg-forest text-white text-xs font-bold">Open Live Courier Tracking →</a>`
          : `<div class="flex items-center justify-between gap-2 rounded-xl bg-white border border-stone-200 px-3 py-2 text-xs">
              <span class="font-mono font-semibold truncate">${esc(o.resi)}</span>
              <button type="button" data-copy="${esc(o.resi)}" onclick="copyFromEl(this, 'Resi copied!')" class="text-[10px] font-bold text-forest shrink-0">Copy</button>
            </div>`) : ''}
      </div>`
    : '';

  const receiptItems = Array.isArray(o.rawItems) && o.rawItems.length
    ? o.rawItems.map((it) => `<div class="flex justify-between text-xs gap-2"><span class="text-stone-700">${it.qty}× ${esc(it.name)}</span><span class="font-medium shrink-0">${formatRp((it.price || 0) * (it.qty || 1))}</span></div>`).join('')
    : `<div class="text-xs text-stone-700">${esc(o.items || '')}</div>`;

  openDetailModal(`
    <div class="space-y-3.5">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-stone-400">${esc(o.id)}</span>
          <h2 class="font-serif text-2xl font-semibold text-stone-900 leading-tight">${esc(meta.label)}</h2>
          ${o.etaText ? `<span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-emerald-50 text-forest text-[10px] font-bold">ETA: ${esc(o.etaText)}</span>` : ''}
        </div>
        <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 text-xs font-bold shrink-0">✕</button>
      </div>

      ${progressBar}
      ${driverHtml}

      <div class="rounded-2xl border border-stone-200 bg-white p-3 space-y-2">
        <div class="text-[10px] font-bold uppercase tracking-wider text-stone-500">${isId ? 'Rincian Pesanan' : 'Order Details'}</div>
        ${receiptItems}
        <div class="pt-2 border-t border-stone-100 space-y-1 text-xs">
          <div class="flex justify-between text-stone-500"><span>Subtotal</span><span>${formatRp(o.subtotal)}</span></div>
          ${o.discountAmount > 0 ? `<div class="flex justify-between text-forest font-semibold"><span>Promo ${esc(o.promoCode || '')}</span><span>− ${formatRp(o.discountAmount)}</span></div>` : ''}
          <div class="flex justify-between text-stone-500"><span>Shipping</span><span class="text-[10px] text-right">${esc(o.shippingFeeText || 'Confirmed via WhatsApp')}</span></div>
          <div class="flex justify-between font-bold text-stone-900 pt-1 border-t border-stone-100"><span>Items Total</span><span>${formatRp(o.total)}</span></div>
        </div>
        <div class="text-[11px] text-stone-500 pt-1">📍 ${esc(o.address || '')}</div>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="_lastActivitySyncMs=Date.now(); syncFromCloud(false).then(()=>openOrderTimelineModal('${idSafe}'));"
          class="py-2 rounded-full border border-stone-200 bg-stone-50 text-xs font-semibold text-stone-800">↻ ${isId ? 'Cek Status Baru' : 'Refresh Status'}</button>
        <button type="button" onclick="reorderOrder('${idSafe}'); closeDetailModal();"
          class="py-2 rounded-full bg-forest text-white text-xs font-semibold">${isId ? 'Pesan Lagi' : 'Reorder Items'}</button>
      </div>
      ${isOrderCancelable(o)
        ? `<button type="button" onclick="openCancelOrderModal('${idSafe}')" class="w-full py-2 rounded-full bg-red-50 text-red-700 text-xs font-bold">${isId ? 'Batalkan Pesanan Ini' : 'Cancel This Order'}</button>`
        : `<button type="button" onclick="askHelpOnOrder('${idSafe}')" class="w-full py-2 rounded-full border border-stone-200 text-xs font-semibold text-stone-700">${isId ? 'Hubungi Kami di WhatsApp' : 'Ask Help on WhatsApp'}</button>`}
    </div>
  `);
}

function openCancelOrderModal(orderId) {
  const o = state.orders.find((x) => String(x.id).replace(/[^A-Za-z0-9_-]/g, '') === orderId);
  if (!o) return;
  const isId = state.lang === 'id';
  const idSafe = String(o.id || '').replace(/[^A-Za-z0-9_-]/g, '');
  openDetailModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-stone-900">${isId ? 'Batalkan Pesanan?' : 'Cancel Order?'}</h2>
        <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 text-xs font-bold">✕</button>
      </div>
      <p class="text-xs text-stone-600">${isId ? `Pesanan ${esc(o.id)} akan dipindahkan ke Riwayat sebagai Dibatalkan.` : `Order ${esc(o.id)} will stay in your History marked as Canceled.`}</p>
      <select id="cancel-reason-select" class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs">
        <option value="Changed mind">${isId ? 'Berubah pikiran' : 'Changed mind'}</option>
        <option value="Want to add/edit items">${isId ? 'Ingin ubah / tambah item' : 'Want to add or edit items'}</option>
        <option value="Shipping cost issue">${isId ? 'Pertimbangan ongkos kirim' : 'Shipping cost issue'}</option>
        <option value="Ordered by mistake">${isId ? 'Salah pesan' : 'Ordered by mistake'}</option>
      </select>
      <div class="grid grid-cols-2 gap-2 pt-1">
        <button type="button" onclick="closeDetailModal()" class="py-2.5 rounded-full border border-stone-200 text-xs font-semibold">${isId ? 'Tidak Jadi' : 'Keep Order'}</button>
        <button id="confirm-cancel-btn" type="button" onclick="confirmCancelOrder('${idSafe}')" class="py-2.5 rounded-full bg-red-700 text-white text-xs font-bold">${isId ? 'Ya, Batalkan' : 'Confirm Cancel'}</button>
      </div>
    </div>
  `);
}

async function confirmCancelOrder(orderId) {
  const o = state.orders.find((x) => String(x.id).replace(/[^A-Za-z0-9_-]/g, '') === orderId);
  if (!o) return;
  const reason = document.getElementById('cancel-reason-select')?.value || 'Canceled by customer';
  const btn = document.getElementById('confirm-cancel-btn');
  if (btn) { btn.disabled = true; btn.textContent = '...'; }

  try {
    await apiPost({ action: 'cancelOrder', orderId: o.id, reason, ...getIdentifiers() });
  } catch (_) {}

  o.status = 'canceled';
  o.cancelReason = reason;
  o.timeline = o.timeline || {};
  o.timeline.canceledAt = `${todayDateShort()}, ${nowTimeShort()} WIB`;
  saveState();
  closeDetailModal();
  showToast(`Order ${o.id} canceled`, 'info');
  renderActivity();
}

// Reorder uses CURRENT catalog prices (so Black 140g reorders at Rp 55.000!)
function reorderOrder(orderId) {
  const o = state.orders.find((x) => String(x.id).replace(/[^A-Za-z0-9_-]/g, '') === orderId);
  if (!o) return;
  let added = 0;

  if (Array.isArray(o.rawItems) && o.rawItems.length) {
    o.rawItems.forEach((it) => {
      const qty = Math.max(1, Number(it.qty) || 1);
      const prod = PRODUCTS.find((p) => p.id === it.id || p.name.toLowerCase() === String(it.name).toLowerCase());
      const hamp = HAMPERS.find((h) => h.id === it.id || h.name.toLowerCase() === String(it.name).toLowerCase());
      if (prod) {
        for (let i = 0; i < qty; i++) addProductToBag(prod.id, true);
        added += qty;
      } else if (hamp) {
        for (let i = 0; i < qty; i++) addHamperToBag(hamp.id, true);
        added += qty;
      }
    });
  }

  if (added > 0) {
    showToast(`Added ${added} item(s) at current prices!`);
    openBagModal();
  } else {
    showToast(state.lang === 'id' ? 'Pilih ulang item dari Toko ya!' : 'Item list unavailable—browse Shop to reorder.', 'info');
    switchTab('shop');
  }
}

function openSpendSummaryModal() {
  const delivered = state.orders.filter((o) => normalizeStatus(o.status) === 'delivered');
  const canceled = state.orders.filter((o) => normalizeStatus(o.status) === 'canceled');
  const totalSpend = delivered.reduce((s, o) => s + (Number(o.total) || 0), 0);
  const totalSaved = state.orders
    .filter((o) => normalizeStatus(o.status) !== 'canceled')
    .reduce((s, o) => s + (Number(o.discountAmount) || 0), 0);

  openDetailModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-stone-900">${state.lang === 'id' ? 'Ringkasan Belanja' : 'Spend Summary'}</h2>
        <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-700 text-xs font-bold">✕</button>
      </div>
      <div class="rounded-2xl border border-stone-200 bg-stone-50 p-3.5 space-y-2 text-xs">
        <div class="flex justify-between"><span>Delivered Orders</span><strong>${delivered.length}</strong></div>
        <div class="flex justify-between"><span>Canceled Orders</span><strong>${canceled.length}</strong></div>
        <div class="flex justify-between"><span>Total Promo Savings</span><strong class="text-forest">${formatRp(totalSaved)}</strong></div>
        <div class="flex justify-between pt-2 border-t border-stone-200 text-sm"><span>Delivered Total (excl. shipping)</span><strong>${formatRp(totalSpend)}</strong></div>
      </div>
    </div>
  `);
}

// ---------------- APP BOOTSTRAP ----------------
function initApp() {
  applyTheme(state.theme);
  injectHeaderControls();
  applyStaticTranslations();

  // Wire search & filter pills
  const searchEl = document.getElementById('search-input');
  if (searchEl) {
    searchEl.value = state.search || '';
    searchEl.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderShop();
    });
  }
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter || 'all';
      renderShop();
    });
  });

  // Support deep link e.g. ?tab=activity
  const params = new URLSearchParams(window.location.search);
  const startTab = params.get('tab') || state.tab || 'shop';
  switchTab(startTab);

  // Silent background sync on startup if customer already has identifiers
  if (state.profile.email || state.profile.phone || state.member.cardNo) {
    syncFromCloud(true);
  }

  // Schedule funny reminder banner after natural delay
  scheduleAutoNudge();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
