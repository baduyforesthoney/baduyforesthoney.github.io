/* --------------------------------------------------------------------------
   1. BRAND & SYSTEM CONFIGURATION
   -------------------------------------------------------------------------- */
const BFH_CONFIG = {
  APP_VERSION: '15.0.0',
  BRAND_NAME: 'Baduy Forest Honey',
  TAGLINE_EN: 'Wild-Harvested Raw Forest Honey from Baduy, Banten',
  TAGLINE_ID: 'Madu Hutan Liar Murni dari Hutan Baduy, Banten',
  SHOP_ADDRESS: 'Jl. Solontongan I No.1, Turangga, Kec. Lengkong, Kota Bandung, Jawa Barat 40264',
  // Reference center for Kec. Lengkong (-6.928, 107.623). Replace with your exact
  // Google Maps pin coordinates for No.1 for meter-accurate distance estimates.
  SHOP_COORDS: { lat: -6.928, lng: 107.623 },
  PHONE_DISPLAY: '0813-2161-5334',
  WHATSAPP_NUMBER: '6281321615334',
  // Update with your full Linktree slug when ready (e.g. https://linktr.ee/baduyforesthoney)
  LINKTREE_URL: 'https://linktr.ee',
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyTlsLBclfoD4OxAqa9_WS78mvDr9QH8hEt0hcPkGfz1EMw6JWblfe8V9MOiI0xnucU/exec',
  CURRENCY: 'IDR',
  TIMEZONE: 'Asia/Jakarta',

  // Delivery subsidy rules (Rp 25.000 cap as requested)
  FREE_DELIVERY_CAP: 25000,
  FREE_DELIVERY_MIN_ORDER: 250000, // Standard threshold; Forest Guardian & Royal Patron auto-qualify
  GLASS_INSURANCE_THRESHOLD: 500000,
  ROAD_WINDING_FACTOR: 1.32, // Converts straight-line Haversine km -> est. road km
  PACKAGING_BUFFER_GRAMS: 250, // Bubble wrap + box buffer for safe glass jar shipping

  // NOTE: Client-side PIN is convenience locking only (readable in browser DevTools).
  // Move sensitive admin actions to Apps Script server validation for full security.
  SELLER_PIN: '2846',

  // Notification politeness guardrails
  NOTIF_MAX_PER_DAY: 1,
  NOTIF_QUIET_START_HOUR: 21, // 21:00 WIB
  NOTIF_QUIET_END_HOUR: 7,    // 07:00 WIB
  NOTIF_SNOOZE_DAYS: 7,

  STORAGE_KEYS: {
    STATE: 'bfh_v15_state',
    CART: 'bfh_v15_cart',
    USER: 'bfh_v15_user',
    ORDERS: 'bfh_v15_orders',
    RECYCLING: 'bfh_v15_recycling',
    NOTIF_META: 'bfh_v15_notif_meta',
    STAFF_UNLOCK: 'bfh_v15_staff_unlocked'
  },

  GOOGLE_CLIENT_ID: '' // Optional: paste your Google OAuth Web Client ID if using GIS
};

/* --------------------------------------------------------------------------
   2. DELIVERY ZONES & 2026 COURIER ENGINE (ORIGIN: BANDUNG 40264)
   Editable reference tables — verify final live tariff in each courier app
   or shipping aggregator (e.g. Biteship / Everpro / Shipper) before dispatch.
   -------------------------------------------------------------------------- */
const DELIVERY_ZONES = [
  { id: 'bdg_near',   labelEn: 'Bandung — Near (≤ 5 km: Lengkong, Batununggal, Regol)', labelId: 'Bandung — Dekat (≤ 5 km: Lengkong, Batununggal, Regol)', defaultKm: 4,  instantEligible: true },
  { id: 'bdg_mid',    labelEn: 'Bandung — Central/North/East (6–12 km: Dago, Braga, Buahbatu, Antapani)', labelId: 'Bandung — Pusat/Utara/Timur (6–12 km: Dago, Braga, Buahbatu, Antapani)', defaultKm: 9,  instantEligible: true },
  { id: 'bdg_outer',  labelEn: 'Bandung Raya — Outer (13–25 km: Cimahi, Lembang, Padalarang, KBP)', labelId: 'Bandung Raya — Sekitar (13–25 km: Cimahi, Lembang, Padalarang, KBP)', defaultKm: 18, instantEligible: true },
  { id: 'jabodetabek',labelEn: 'Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi)', labelId: 'Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi)', defaultKm: 150, instantEligible: false },
  { id: 'west_java',  labelEn: 'Other West Java & Banten (Cirebon, Garut, Serang, etc.)', labelId: 'Jawa Barat Lain & Banten (Cirebon, Garut, Serang, dll.)', defaultKm: 140, instantEligible: false },
  { id: 'java_other', labelEn: 'Central Java, DIY & East Java (Semarang, Jogja, Surabaya)', labelId: 'Jateng, DIY & Jatim (Semarang, Jogja, Surabaya)', defaultKm: 520, instantEligible: false },
  { id: 'bali',       labelEn: 'Bali & Lombok (Denpasar, Badung, Ubud, Mataram)', labelId: 'Bali & Lombok (Denpasar, Badung, Ubud, Mataram)', defaultKm: 1050, instantEligible: false },
  { id: 'sumatra',    labelEn: 'Sumatra (Lampung, Palembang, Medan, Pekanbaru, Padang)', labelId: 'Sumatra (Lampung, Palembang, Medan, Pekanbaru, Padang)', defaultKm: 1200, instantEligible: false },
  { id: 'kal_sul',    labelEn: 'Kalimantan & Sulawesi (Balikpapan, Pontianak, Makassar)', labelId: 'Kalimantan & Sulawesi (Balikpapan, Pontianak, Makassar)', defaultKm: 1800, instantEligible: false },
  { id: 'east_id',    labelEn: 'Eastern Indonesia (NTT, Maluku, Papua)', labelId: 'Indonesia Timur (NTT, Maluku, Papua)', defaultKm: 2800, instantEligible: false }
];

const COURIER_SERVICES = [
  {
    id: 'pickup',
    group: 'pickup',
    name: 'Self Pickup (Turangga Shop)',
    shortName: 'Pickup',
    icon: '🏪',
    billingType: 'flat',
    etaEn: 'Ready in 1–2 hrs (confirm via WA)',
    etaId: 'Siap 1–2 jam (konfirmasi via WA)',
    maxKg: 999,
    maxKm: 9999,
    openHourWib: 9,
    closeHourWib: 20,
    isEstimate: false,
    noteEn: 'Jl. Solontongan I No.1, Turangga, Kec. Lengkong, Bandung 40264',
    noteId: 'Jl. Solontongan I No.1, Turangga, Kec. Lengkong, Bandung 40264',
    flatFee: 0
  },
  {
    id: 'gosend_muraaah',
    group: 'instant',
    name: 'GoSend MURAAAH (Motor)',
    shortName: 'GoSend MURAAAH',
    icon: '🛵',
    billingType: 'distance',
    etaEn: '3–4 hrs after pickup (Bandung)',
    etaId: '3–4 jam setelah pickup (Bandung)',
    maxKg: 15,
    maxKm: 40,
    openHourWib: 7,
    closeHourWib: 21, // Official Bandung operating window (Dec 2026)
    isEstimate: true,
    baseKm: 3,
    baseFare: 7000, // Official "starting from Rp 7.000" floor
    perKmAfter: 2000,
    noteEn: 'Est. fare — live rate confirmed in Gojek app before booking.',
    noteId: 'Estimasi ongkir — tarif aktual dikonfirmasi di aplikasi Gojek.'
  },
  {
    id: 'gosend_cepaaat',
    group: 'instant',
    name: 'GoSend CEPAAAT / Instant (Motor)',
    shortName: 'GoSend CEPAAAT',
    icon: '⚡',
    billingType: 'distance',
    etaEn: '1–2 hrs direct delivery',
    etaId: '1–2 jam langsung antar',
    maxKg: 20,
    maxKm: 75, // Official GoSend Motor max distance
    openHourWib: 0,
    closeHourWib: 24, // 24h while drivers available
    isEstimate: true,
    baseKm: 5,
    baseFare: 15000, // Reference estimate (2026 third-party midpoint)
    perKmAfter: 3000,
    noteEn: 'Est. fare (2026 midpoint). Optional Jaminan 1 Jam from Rp 1.000.',
    noteId: 'Estimasi (acuan 2026). Opsional Jaminan 1 Jam mulai Rp 1.000.'
  },
  {
    id: 'gosend_car',
    group: 'instant',
    name: 'GoSend Mobil (Car — Hampers/Bulk)',
    shortName: 'GoSend Car',
    icon: '🚗',
    billingType: 'distance',
    etaEn: '1–2 hrs (safe for glass hampers)',
    etaId: '1–2 jam (aman untuk hamper kaca)',
    maxKg: 150,
    maxKm: 150,
    openHourWib: 0,
    closeHourWib: 24,
    isEstimate: true,
    baseKm: 5,
    baseFare: 32000, // Editable Bandung car reference
    perKmAfter: 5500,
    noteEn: 'Est. fare. Best for ≥3 hampers or glass orders >15 kg.',
    noteId: 'Estimasi. Paling aman untuk ≥3 hamper atau pesanan >15 kg.'
  },
  {
    id: 'jnt_ez',
    group: 'parcel',
    name: 'J&T Express — EZ (Reguler)',
    shortName: 'J&T EZ',
    icon: '📦',
    billingType: 'weight_zone',
    etaEn: '2–3 business days',
    etaId: '2–3 hari kerja',
    maxKg: 30,
    isEstimate: true,
    noteEn: 'Billed by max(actual, P×L×T ÷ 6000) kg. Editable reference rate.',
    noteId: 'Dihitung berat terbesar (aktual vs P×L×T ÷ 6000) per kg.',
    zoneRatesPerKg: {
      bdg_near: 7000, bdg_mid: 7000, bdg_outer: 8000,
      jabodetabek: 11000, west_java: 11000, java_other: 16000,
      bali: 20000, sumatra: 28000, kal_sul: 38000, east_id: 58000
    }
  },
  {
    id: 'jnt_eco',
    group: 'parcel',
    name: 'J&T Express — ECO (Hemat)',
    shortName: 'J&T ECO',
    icon: '🐢',
    billingType: 'weight_zone',
    etaEn: '5–14 business days',
    etaId: '5–14 hari kerja',
    maxKg: 30,
    isEstimate: true,
    noteEn: 'Budget option for non-urgent shipments. Confirm lane availability.',
    noteId: 'Pilihan hemat untuk kiriman santai. Cek ketersediaan rute.',
    zoneRatesPerKg: {
      bdg_near: 6000, bdg_mid: 6000, bdg_outer: 7000,
      jabodetabek: 9500, west_java: 9500, java_other: 14000,
      bali: 18000, sumatra: 23000, kal_sul: 31000, east_id: 48000
    }
  },
  {
    id: 'jnt_cargo',
    group: 'cargo',
    name: 'J&T Cargo (Bulk ≥ 10 kg)',
    shortName: 'J&T Cargo',
    icon: '🚛',
    billingType: 'weight_zone',
    minChargeableKg: 10,
    etaEn: '3–7 business days',
    etaId: '3–7 hari kerja',
    maxKg: 500,
    isEstimate: true,
    noteEn: 'Ideal for corporate hampers & reseller restocks (min 10 kg billed).',
    noteId: 'Cocok untuk hamper kantor & restock reseller (min hitung 10 kg).',
    zoneRatesPerKg: {
      bdg_near: 3000, bdg_mid: 3000, bdg_outer: 3500,
      jabodetabek: 3500, west_java: 4000, java_other: 5000,
      bali: 7000, sumatra: 9000, kal_sul: 13000, east_id: 22000
    }
  },
  {
    id: 'jne_reg',
    group: 'parcel',
    name: 'JNE — REG (Reguler)',
    shortName: 'JNE REG',
    icon: '📮',
    billingType: 'weight_zone',
    etaEn: '2–4 business days',
    etaId: '2–4 hari kerja',
    maxKg: 50,
    isEstimate: true,
    noteEn: 'Widest reach across Indonesia. Insurance/packing kayu billed extra.',
    noteId: 'Jangkauan paling luas. Asuransi/packing kayu dihitung terpisah.',
    zoneRatesPerKg: {
      bdg_near: 8000, bdg_mid: 8000, bdg_outer: 9000,
      jabodetabek: 11000, west_java: 11000, java_other: 16000,
      bali: 18000, sumatra: 32000, kal_sul: 42000, east_id: 65000
    }
  },
  {
    id: 'jne_yes',
    group: 'parcel',
    name: 'JNE — YES (Next Day)',
    shortName: 'JNE YES',
    icon: '🚀',
    billingType: 'weight_zone',
    etaEn: '1 business day (selected cities)',
    etaId: '1 hari kerja (kota terpilih)',
    maxKg: 20,
    isEstimate: true,
    noteEn: 'Priority air delivery; cut-off usually before 15:00 WIB.',
    noteId: 'Pengiriman prioritas; batas order biasanya sebelum 15:00 WIB.',
    zoneRatesPerKg: {
      bdg_near: 14000, bdg_mid: 14000, bdg_outer: 16000,
      jabodetabek: 20000, west_java: 22000, java_other: 30000,
      bali: 36000, sumatra: 52000, kal_sul: 68000, east_id: 95000
    }
  },
  {
    id: 'spx_std',
    group: 'parcel',
    name: 'SPX Express — Standard',
    shortName: 'SPX Standard',
    icon: '🧡',
    billingType: 'weight_zone',
    etaEn: '2–7 business days',
    etaId: '2–7 hari kerja',
    maxKg: 30,
    isEstimate: true,
    noteEn: 'Dynamic/contract pricing via SPX/aggregator (non-Shopee orders).',
    noteId: 'Tarif dinamis via SPX/agregator (pesanan luar Shopee).',
    zoneRatesPerKg: {
      bdg_near: 7000, bdg_mid: 7000, bdg_outer: 8000,
      jabodetabek: 10500, west_java: 10500, java_other: 15000,
      bali: 19000, sumatra: 27000, kal_sul: 37000, east_id: 56000
    }
  },
  {
    id: 'spx_hemat',
    group: 'parcel',
    name: 'SPX Express — Hemat',
    shortName: 'SPX Hemat',
    icon: '💸',
    billingType: 'weight_zone',
    etaEn: '4–10 business days',
    etaId: '4–10 hari kerja',
    maxKg: 30,
    isEstimate: true,
    noteEn: 'Economical SPX lane; confirm availability in Everpro/SPX app.',
    noteId: 'Layanan ekonomis SPX; cek ketersediaan di Everpro/aplikasi SPX.',
    zoneRatesPerKg: {
      bdg_near: 6000, bdg_mid: 6000, bdg_outer: 6500,
      jabodetabek: 9000, west_java: 9000, java_other: 13000,
      bali: 17000, sumatra: 22000, kal_sul: 30000, east_id: 46000
    }
  }
];

/* --------------------------------------------------------------------------
   3. CREATIVE & FUNNY NOTIFICATION LIBRARY (EN / ID, PERSONALIZED WITH {name})
   -------------------------------------------------------------------------- */
const NOTIFICATIONS_CONFIG = {
  // Estimated jar lifespan before a reorder reminder feels helpful (in days)
  REORDER_DAYS_BY_WEIGHT: {
    140: 14,
    280: 21,
    460: 35,
    600: 45,
    900: 60,
    1300: 85
  },
  templates: {
    morning: {
      en: [
        { title: 'Good morning, {name}!', body: "{name}, it's morning — want some sweet wild honey before life gets spicy?" },
        { title: 'Coffee called. It wants help.', body: "{name}, toast without raw Baduy honey is just warm cardboard. Fix that today?" },
        { title: 'Morning plot twist', body: "Good news, {name}: bees worked overtime in Baduy forest so your morning tea doesn't have to be boring." },
        { title: 'Sweet alarm clock', body: "Rise and drizzle, {name}. One spoon of Red Honey and suddenly you're a morning person." }
      ],
      id: [
        { title: 'Selamat pagi, {name}!', body: "{name}, pagi nih — butuh yang manis dari madu hutan asli sebelum hari makin sibuk?" },
        { title: 'Pesan penting dari roti panggangmu', body: "{name}, sarapan tanpa madu hutan Baduy tuh kayak chat dibalas 'ok'. Yuk upgrade pagi ini!" },
        { title: 'Kopi hitam bilang kangen', body: "Pagi, {name}! Lebah Hutan Baduy udah lembur buat bikin pagimu lebih berenergi. Mau restock?" }
      ]
    },
    midday: {
      en: [
        { title: 'Afternoon slump alert', body: "{name}, 3 PM brain fog? Skip the mystery sugar bomb. Wild forest honey hits different." },
        { title: 'A tiny nudge from the hive', body: "Quick check, {name}: have you hydrated and had something genuinely good for you today?" },
        { title: 'Sweet productivity hack', body: "Warm lemon + Baduy honey > your fourth iced coffee, {name}. (Your nervous system agrees.)" }
      ],
      id: [
        { title: 'Sinyal ngantuk jam 3 sore', body: "{name}, mulai oleng? Ganti gula berlebih dengan sesendok madu hutan asli — lebih mantap!" },
        { title: 'Cek energi harian', body: "Hai {name}, udah minum hangat hari ini? Madu Hitam Baduy siap nemenin fokusmu sampai sore." },
        { title: 'Bisikan lembut dari sarang', body: "Kerja keras boleh, lupa jaga imun jangan ya, {name}. Stok madu masih aman?" }
      ]
    },
    evening: {
      en: [
        { title: 'Wind-down mode, {name}', body: "Warm water + Black Honey = main-character evening energy. Sweet dreams pending." },
        { title: 'Late-night honey thoughts', body: "{name}, we checked with the bees: midnight tea tastes 400% wiser with real raw honey." },
        { title: 'Bandung evening breeze', body: "Chilly night, {name}? Pour a spoon of wild honey into ginger tea and call it self-care." }
      ],
      id: [
        { title: 'Mode santai malam, {name}', body: "Air hangat + Madu Hitam Baduy = kombinasi adem buat tutup hari. Selamat istirahat!" },
        { title: 'Malam Bandung makin dingin', body: "{name}, jahe hangat + madu hutan asli tuh definisi self-care tanpa drama. Mau pesan buat besok?" },
        { title: 'Tips tidur nyenyak', body: "Sebelum scroll tanpa ujung, {name}, segelas teh hangat pakai madu dulu yuk." }
      ]
    },
    reorder: {
      en: [
        { title: 'Jar wellness check!', body: "Plot twist, {name}: your honey jar is probably staring up from the bottom right now. Refill before it gets awkward!" },
        { title: 'Missing spoon alert', body: "Hey {name}, our math says your last Baduy jar might be running low. Save your empty glass for Circle points!" },
        { title: 'Time flies when honey is good', body: "{name}, your pantry called — it says the honey shelf feels lonely. Ready for round two?" }
      ],
      id: [
        { title: 'Cek isi toples madumu!', body: "Kayaknya botol madu {name} udah mulai bunyi nyendok dasar nih. Restock sebelum habis total yuk!" },
        { title: 'Kangen manisnya Hutan Baduy?', body: "Hai {name}, menurut hitungan kami stok terakhirmu hampir habis. Simpan botol kacanya buat tukar poin!" },
        { title: 'Rak dapurmu kirim surat', body: "{name}, katanya bagian madu lagi kosong melompong. Mau isi ulang Red atau Black Honey?" }
      ]
    },
    abandoned_bag: {
      en: [
        { title: 'Your bag is waiting', body: "Hey {name}, that jar in your bag is staring at us. Adopt it before someone else claims the batch!" },
        { title: 'Don’t ghost your honey', body: "{name}, you left {count} item(s) in your bag. Even the bees are refreshing the page." }
      ],
      id: [
        { title: 'Tas belanjamu masih nunggu', body: "Hai {name}, ada {count} produk manis yang lagi nunggu di-checkout nih. Jangan di-ghosting ya!" },
        { title: 'Lebah-lebah lagi penasaran', body: "{name}, pesananmu belum selesai — takutnya keburu dilirik orang lain!" }
      ]
    },
    weekend: {
      en: [
        { title: 'Weekend gifting rescue', body: "Visiting someone this weekend, {name}? Showing up empty-handed is illegal in 47 group chats. Grab a hamper!" },
        { title: 'Instant favorite-guest status', body: "{name}, skip the generic snacks. A Baduy Forest Honey box says 'I have great taste.'" }
      ],
      id: [
        { title: 'Penyelamat tamu akhir pekan', body: "Mau main ke rumah keluarga atau teman, {name}? Jangan datang tangan kosong — bawa hamper Baduy!" },
        { title: 'Auto jadi tamu favorit', body: "{name}, hamper madu hutan jauh lebih berkesan daripada kue standar. Cek koleksinya yuk!" }
      ]
    },
    promo_nudge: {
      en: [
        { title: 'So close to extra perks!', body: "{name}, you're only {gap} away from leveling up your Baduy Circle discount + delivery perks!" },
        { title: 'Loyalty glow-up waiting', body: "Just {gap} more to unlock your next Baduy Circle tier, {name}. Your pantry deserves a promotion." }
      ],
      id: [
        { title: 'Dikit lagi naik level!', body: "{name}, tinggal {gap} lagi buat naik tier Baduy Circle dan dapet diskon lebih besar!" },
        { title: 'Bonus menanti di depan', body: "Kurang {gap} lagi nih, {name}. Sekalian restock biar langsung nikmati potongan ongkir!" }
      ]
    }
  }
};

/* --------------------------------------------------------------------------
   4. PRODUCT CATALOG & HAMPERS
   Glass jar prices (280g / 460g / 900g) & Hamper A/B match your saved records.
   Entries flagged [VERIFY] should be checked against your latest pricelist.
   -------------------------------------------------------------------------- */
const PRODUCTS = [
  {
    id: 'red-280',
    sku: 'BFH-RED-280G',
    category: 'red',
    packaging: 'glass',
    weightGrams: 280,
    dimsCm: { l: 10, w: 10, h: 16 },
    price: 75000,
    nameEn: 'Wild Red Honey — Small Glass Jar (280g)',
    nameId: 'Madu Merah Liar — Botol Kaca Kecil (280g)',
    shortEn: 'Sweet, floral amber wild honey from Hutan Baduy.',
    shortId: 'Madu hutan amber manis & harum langsung dari Baduy.',
    notesEn: 'Warm floral aroma, naturally rich sweetness. Ideal daily jar for tea, toast, and ginger drinks.',
    notesId: 'Aroma bunga alami dengan rasa manis lembut. Cocok untuk teh, roti panggang, dan minuman jahe.',
    badge: 'Bestseller',
    inStock: true,
    isLabTested: true,
    image: 'images/red-280g.jpg'
  },
  {
    id: 'black-280',
    sku: 'BFH-BLK-280G',
    category: 'black',
    packaging: 'glass',
    weightGrams: 280,
    dimsCm: { l: 10, w: 10, h: 16 },
    price: 85000,
    nameEn: 'Wild Black Honey — Small Glass Jar (280g)',
    nameId: 'Madu Hitam Liar — Botol Kaca Kecil (280g)',
    shortEn: 'Bold, bittersweet raw forest honey — dark & earthy.',
    shortId: 'Madu hutan hitam pekat, rasa manis-pahit khas alami.',
    notesEn: 'Deep dark hue with distinctive herbal bitterness. Popular evening wellness tonic.',
    notesId: 'Warna gelap pekat dengan sensasi pahit herbal alami. Favorit untuk konsumsi malam hari.',
    badge: 'Classic',
    inStock: true,
    isLabTested: true,
    image: 'images/black-280g.jpg'
  },
  {
    id: 'red-460',
    sku: 'BFH-RED-460G',
    category: 'red',
    packaging: 'glass',
    weightGrams: 460,
    dimsCm: { l: 11, w: 11, h: 19 },
    price: 100000,
    nameEn: 'Wild Red Honey — Medium Glass Jar (460g)',
    nameId: 'Madu Merah Liar — Botol Kaca Sedang (460g)',
    shortEn: 'Most popular household size of sweet Baduy amber honey.',
    shortId: 'Ukuran rumah tangga terfavorit, manis alami Hutan Baduy.',
    notesEn: 'Unheated, unfiltered raw harvest. Great value per gram for daily family routines.',
    notesId: 'Madu mentah tanpa pemanasan & tanpa campuran. Hemat per gram untuk rutin sekeluarga.',
    badge: 'Most Popular',
    inStock: true,
    isLabTested: true,
    image: 'images/red-460g.jpg'
  },
  {
    id: 'black-460',
    sku: 'BFH-BLK-460G',
    category: 'black',
    packaging: 'glass',
    weightGrams: 460,
    dimsCm: { l: 11, w: 11, h: 19 },
    price: 125000,
    nameEn: 'Wild Black Honey — Medium Glass Jar (460g)',
    nameId: 'Madu Hitam Liar — Botol Kaca Sedang (460g)',
    shortEn: 'Deep bittersweet wild honey for regular vitality rituals.',
    shortId: 'Madu hitam manis-pahit untuk rutinitas jaga daya tahan.',
    notesEn: 'Harvested from wild forest blossoms; naturally darker color and complex herbal finish.',
    notesId: 'Dipanen dari nektar hutan liar dengan warna gelap alami dan rasa herbal yang khas.',
    badge: 'Top Rated',
    inStock: true,
    isLabTested: true,
    image: 'images/black-460g.jpg'
  },
  {
    id: 'red-900',
    sku: 'BFH-RED-900G',
    category: 'red',
    packaging: 'glass',
    weightGrams: 900,
    dimsCm: { l: 13, w: 13, h: 25 },
    price: 180000,
    nameEn: 'Wild Red Honey — Large Glass Jar (900g)',
    nameId: 'Madu Merah Liar — Botol Kaca Besar (900g)',
    shortEn: 'Full family reserve jar — best glass-jar value.',
    shortId: 'Ukuran stok keluarga besar — paling hemat di varian kaca.',
    notesEn: 'Eligible for the Baduy Circle bottle return program upon finish.',
    notesId: 'Bisa ditukar poin lewat program daur ulang botol Baduy Circle.',
    badge: 'Best Value',
    inStock: true,
    isLabTested: true,
    image: 'images/red-900g.jpg'
  },
  {
    id: 'black-900',
    sku: 'BFH-BLK-900G',
    category: 'black',
    packaging: 'glass',
    weightGrams: 900,
    dimsCm: { l: 13, w: 13, h: 25 },
    price: 220000,
    nameEn: 'Wild Black Honey — Large Glass Jar (900g)',
    nameId: 'Madu Hitam Liar — Botol Kaca Besar (900g)',
    shortEn: 'Large reserve of signature wild Baduy black honey.',
    shortId: 'Stok besar madu hitam liar khas Baduy untuk keluarga.',
    notesEn: 'Raw dark forest harvest bottled clean with tamper-evident seal.',
    notesId: 'Panen hutan murni dikemas rapi dengan segel pengaman higienis.',
    badge: 'Family Reserve',
    inStock: true,
    isLabTested: true,
    image: 'images/black-900g.jpg'
  },
  {
    id: 'red-600-p',
    sku: 'BFH-RED-600P',
    category: 'red',
    packaging: 'bottle',
    weightGrams: 600,
    dimsCm: { l: 9, w: 9, h: 22 },
    price: 130000, // [VERIFY PRICE]
    nameEn: 'Wild Red Honey — Travel Bottle (600g)',
    nameId: 'Madu Merah Liar — Botol Praktis (600g)',
    shortEn: 'Lightweight shatter-safe bottle for shipping out of town.',
    shortId: 'Botol ringan anti-pecah, praktis untuk kirim luar kota.',
    notesEn: 'Same pure wild Red Honey in a lighter shipping-friendly bottle.',
    notesId: 'Kualitas madu merah murni sama, lebih ringan di ongkir luar kota.',
    badge: 'Ship-Safe',
    inStock: true,
    isLabTested: true,
    image: 'images/red-600g.jpg'
  },
  {
    id: 'black-600-p',
    sku: 'BFH-BLK-600P',
    category: 'black',
    packaging: 'bottle',
    weightGrams: 600,
    dimsCm: { l: 9, w: 9, h: 22 },
    price: 155000, // [VERIFY PRICE]
    nameEn: 'Wild Black Honey — Travel Bottle (600g)',
    nameId: 'Madu Hitam Liar — Botol Praktis (600g)',
    shortEn: 'Lightweight shatter-safe bottle of dark wild honey.',
    shortId: 'Botol ringan anti-pecah untuk madu hitam hutan liar.',
    notesEn: 'Reduces parcel weight & breakage risk on nationwide deliveries.',
    notesId: 'Mengurangi berat paket & risiko pecah untuk pengiriman nasional.',
    badge: 'Ship-Safe',
    inStock: true,
    isLabTested: true,
    image: 'images/black-600g.jpg'
  },
  {
    id: 'red-1300-p',
    sku: 'BFH-RED-1300P',
    category: 'red',
    packaging: 'bottle',
    weightGrams: 1300,
    dimsCm: { l: 12, w: 12, h: 27 },
    price: 265000, // [VERIFY PRICE]
    nameEn: 'Wild Red Honey — Pantry Pack (1300g)',
    nameId: 'Madu Merah Liar — Kemasan Jumbo (1300g)',
    shortEn: 'Bulk pantry size for loyal households & cafés.',
    shortId: 'Ukuran jumbo untuk stok rumah tangga & kebutuhan kafe.',
    notesEn: 'Maximum value per gram for heavy honey drinkers.',
    notesId: 'Nilai paling hemat per gram untuk pecinta madu sejati.',
    badge: 'Jumbo',
    inStock: true,
    isLabTested: true,
    image: 'images/red-1300g.jpg'
  },
  {
    id: 'black-1300-p',
    sku: 'BFH-BLK-1300P',
    category: 'black',
    packaging: 'bottle',
    weightGrams: 1300,
    dimsCm: { l: 12, w: 12, h: 27 },
    price: 315000, // [VERIFY PRICE] — matches earlier max Rp 315.000
    nameEn: 'Wild Black Honey — Pantry Pack (1300g)',
    nameId: 'Madu Hitam Liar — Kemasan Jumbo (1300g)',
    shortEn: 'Bulk pantry pack of signature wild Black Honey.',
    shortId: 'Kemasan jumbo madu hitam liar asli Hutan Baduy.',
    notesEn: 'Designed for long-term daily use or gifting refills.',
    notesId: 'Pas untuk pemakaian rutin jangka panjang atau refill di rumah.',
    badge: 'Jumbo',
    inStock: true,
    isLabTested: true,
    image: 'images/black-1300g.jpg'
  }
];
 const HAMPERS = [
  {
    id: 'hamper-a',
    sku: 'BFH-HMP-A',
    weightGrams: 1600,
    dimsCm: { l: 28, w: 22, h: 12 },
    price: 500000, // Verified from corporate quote records
    nameEn: 'Corporate Hamper A',
    nameId: 'Hamper Korporat A',
    badge: 'Corporate Favorite',
    contentsEn: ['Wild Red Honey (280g)', 'Wild Black Honey (280g)', 'Artisan Gourmet Cookies', 'Botanical Tea & Dried Citrus', 'Wooden Honey Dipper', 'Gift Box & Custom Card'],
    contentsId: ['Madu Merah Liar (280g)', 'Madu Hitam Liar (280g)', 'Kukis Artisan Pilihan', 'Teh Botanikal & Jeruk Kering', 'Sendok Madu Kayu', 'Kotak Hadiah & Kartu Ucapan'],
    inStock: true,
    image: 'images/hamper-a.jpg'
  },
  {
    id: 'hamper-b',
    sku: 'BFH-HMP-B',
    weightGrams: 2200,
    dimsCm: { l: 32, w: 25, h: 13 },
    price: 650000, // Verified from corporate quote records
    nameEn: 'Corporate Hamper B',
    nameId: 'Hamper Korporat B',
    badge: 'Executive Pick',
    contentsEn: ['Wild Red Honey (460g)', 'Wild Black Honey (460g)', 'Artisan Gourmet Cookies', 'Botanical Tea & Dried Citrus', 'Wooden Honey Dipper', 'Luxury Ribboned Box & Card'],
    contentsId: ['Madu Merah Liar (460g)', 'Madu Hitam Liar (460g)', 'Kukis Artisan Pilihan', 'Teh Botanikal & Jeruk Kering', 'Sendok Madu Kayu', 'Kotak Pita Mewah & Kartu Ucapan'],
    inStock: true,
    image: 'images/hamper-b.jpg'
  },
  {
    id: 'hamper-delisha',
    sku: 'BFH-HMP-DEL',
    weightGrams: 2800,
    dimsCm: { l: 35, w: 27, h: 15 },
    price: 990000, // Verified from Drive pricelist
    nameEn: 'Delisha Gift Collection',
    nameId: 'Koleksi Hamper Delisha',
    badge: 'Signature Gift',
    contentsEn: ['Curated Wild Red & Black Honey Jars', 'Handcrafted Treats Pairing', 'Premium Rigid Keepsake Box', 'Personalized Greeting Card'],
    contentsId: ['Kurasi Botol Madu Merah & Hitam Liar', 'Pelengkap Kudapan Artisan', 'Kotak Eksklusif Keras', 'Kartu Ucapan Personal'],
    inStock: true,
    image: 'images/hamper-delisha.jpg'
  },
  {
    id: 'hamper-aqeela',
    sku: 'BFH-HMP-AQL',
    weightGrams: 3500,
    dimsCm: { l: 38, w: 30, h: 16 },
    price: 1490000, // Verified from Drive pricelist
    nameEn: 'Aqeela Luxury Edition',
    nameId: 'Edisi Mewah Aqeela',
    badge: 'Prestige',
    contentsEn: ['Full Red & Black Honey Pairing', 'Artisan Tea, Citrus & Gourmet Cookies', 'Wooden Dipper Set & Keepsake Box', 'Custom Corporate/VIP Card'],
    contentsId: ['Pasangan Lengkap Madu Merah & Hitam', 'Teh Artisan, Jeruk Kering & Kukis', 'Set Sendok Kayu & Kotak Eksklusif', 'Kartu Ucapan VIP/Korporat'],
    inStock: true,
    image: 'images/hamper-aqeela.jpg'
  },
  {
    id: 'hamper-legacy',
    sku: 'BFH-HMP-LEG',
    weightGrams: 4800,
    dimsCm: { l: 42, w: 34, h: 18 },
    price: 2800000, // [VERIFY PRICE] Drive lists Rp 2.800.000; earlier chat noted Rp 3.199.000
    nameEn: 'The Legacy Edition',
    nameId: 'The Legacy Edition',
    badge: 'Private Collection',
    contentsEn: ['Flagship Multi-Jar Baduy Honey Reserve', 'Curated Luxury Accompaniments', 'Rigid Presentation Chest', 'Certificate of Origin & VIP Note'],
    contentsId: ['Koleksi Utama Botol Madu Hutan Baduy', 'Pelengkap Kurasi Mewah', 'Kotak Presentasi Eksklusif', 'Kartu Asal Panen & Pesan VIP'],
    inStock: true,
    image: 'images/hamper-legacy.jpg'
  },
  {
    id: 'hamper-feast',
    sku: 'BFH-HMP-GFE',
    weightGrams: 6000,
    dimsCm: { l: 46, w: 36, h: 20 },
    price: 4000000, // [VERIFY PRICE] Drive lists Rp 4.000.000; earlier chat noted Rp 2.299.000
    nameEn: 'The Grand Feast Edition',
    nameId: 'The Grand Feast Edition',
    badge: 'Ultimate Gift',
    contentsEn: ['Full Family & Executive Honey Selection', 'Complete Tea, Cookie & Citrus Pairing', 'Grand Keepsake Trunk', 'White-Glove Ribbon & Custom Card'],
    contentsId: ['Seleksi Lengkap Keluarga & Eksekutif', 'Paket Teh, Kukis & Jeruk Kering Lengkap', 'Kotak Koleksi Besar', 'Pita Khusus & Kartu Personal'],
    inStock: true,
    image: 'images/hamper-feast.jpg'
  }
];

/* --------------------------------------------------------------------------
   5. LOYALTY TIERS (BADUY CIRCLE) & PROMO CODES
   -------------------------------------------------------------------------- */
const LOYALTY_TIERS = [
  { id: 'explorer', nameEn: 'Forest Explorer', nameId: 'Penjelajah Rimba', minSpend: 0,       discountPct: 0,  freeDelivery: false, icon: '🌱' },
  { id: 'rimba',    nameEn: 'Rimba Starter',   nameId: 'Rimba Starter',    minSpend: 300000,  discountPct: 10, freeDelivery: false, icon: '🍃' },
  { id: 'guardian', nameEn: 'Forest Guardian', nameId: 'Penjaga Hutan',    minSpend: 1000000, discountPct: 15, freeDelivery: true,  icon: '🛡️' },
  { id: 'royal',    nameEn: 'Royal Patron',    nameId: 'Patron Utama',     minSpend: 2500000, discountPct: 20, freeDelivery: true,  icon: '👑' }
];

// Client-side promo table — migrate validation to Apps Script for secret codes
const PROMO_CODES = {
  BADUYFH10:   { discountPct: 10, minOrder: 0,       freeDelivery: false, labelEn: '10% Member Welcome Discount', labelId: 'Diskon 10% Sambutan Member' },
  REDBLACK15:  { discountPct: 15, minOrder: 180000,  freeDelivery: false, labelEn: '15% Red & Black Pairing Offer', labelId: 'Diskon 15% Duet Merah & Hitam' },
  FORESTRED15: { discountPct: 15, minOrder: 150000,  freeDelivery: false, labelEn: '15% Wild Forest Special', labelId: 'Diskon 15% Spesial Hutan Baduy' },
  RUBFH20:     { discountPct: 20, minOrder: 500000,  freeDelivery: true,  labelEn: '20% VIP Discount + Rp 25k Shipping Subsidy', labelId: 'Diskon 20% VIP + Subsidi Ongkir Rp 25rb' }
};

/* --------------------------------------------------------------------------
   6. BILINGUAL DICTIONARY (EN / ID)
   -------------------------------------------------------------------------- */
const I18N = {
  en: {
    brandSub: 'Pure Wild Harvest • Bandung',
    navShop: 'Shop',
    navHampers: 'Hampers',
    navClub: 'Circle',
    navActivity: 'Activity',
    navAccount: 'Account',
    addToBag: 'Add to Bag',
    addedToBag: 'Added to your bag',
    outOfStock: 'Sold Out',
    viewDetails: 'Details',
    bagTitle: 'Your Bag',
    emptyBag: 'Your bag is feeling oddly light. Add a jar of wild honey!',
    subtotal: 'Subtotal',
    discount: 'Discount',
    delivery: 'Delivery',
    subsidy: 'Delivery Subsidy (max Rp 25k)',
    total: 'Total',
    free: 'FREE',
    estimateBadge: 'Est. fare — confirm live tariff before dispatch',
    pickupAddress: 'Pickup: Jl. Solontongan I No.1, Turangga, Kec. Lengkong, Bandung 40264',
    checkoutBtn: 'Confirm Order via WhatsApp',
    applyPromo: 'Apply',
    promoPlaceholder: 'Enter promo code',
    promoApplied: 'Promo applied!',
    promoInvalid: 'Invalid code or minimum order not met.',
    notifTitle: 'Honey Reminders',
    notifDesc: 'Cheeky morning, evening & reorder nudges (max 1/day, never after 21:00 WIB).',
    notifEnable: 'Enable Reminders',
    notifDisable: 'Pause Reminders',
    notifTest: 'Preview a Funny Reminder',
    notifSnooze: 'Snooze 7 Days',
    notifEnabledToast: 'Reminders active! Quiet hours: 21:00–07:00 WIB.',
    notifBlockedToast: 'Notifications blocked in browser settings — in-app nudges stay active.',
    notifUnsupported: 'Browser pop-ups unavailable here — in-app witty banners stay active.',
    saveSuccess: 'Saved!',
    copied: 'Copied to clipboard!',
    copyFailed: 'Could not copy automatically.',
    offlineQueued: 'Saved locally — will sync when connection returns.',
    insuranceHint: 'Order ≥ Rp 500k with glass: consider GoSend insurance (Silver Rp 1k / Gold Rp 2k) or JNE/J&T packing kayu.',
    carSuggested: 'Heavy/large order detected — GoSend Mobil or J&T Cargo recommended for safe transport.',
    closedNow: 'Outside operating window',
    clearFilters: 'All',
    filterRed: 'Red Honey',
    filterBlack: 'Black Honey',
    filterGlass: 'Glass Jars',
    filterBottle: 'Travel/Jumbo'
  },
  id: {
    brandSub: 'Panen Liar Murni • Bandung',
    navShop: 'Belanja',
    navHampers: 'Hamper',
    navClub: 'Circle',
    navActivity: 'Aktivitas',
    navAccount: 'Akun',
    addToBag: 'Tambah ke Tas',
    addedToBag: 'Masuk ke tas belanja',
    outOfStock: 'Habis',
    viewDetails: 'Detail',
    bagTitle: 'Tas Belanja',
    emptyBag: 'Tas belanjamu masih kosong nih. Yuk isi madu hutan asli!',
    subtotal: 'Subtotal',
    discount: 'Diskon',
    delivery: 'Ongkos Kirim',
    subsidy: 'Subsidi Ongkir (maks Rp 25rb)',
    total: 'Total',
    free: 'GRATIS',
    estimateBadge: 'Estimasi ongkir — tarif aktual dikonfirmasi sebelum kirim',
    pickupAddress: 'Ambil: Jl. Solontongan I No.1, Turangga, Kec. Lengkong, Bandung 40264',
    checkoutBtn: 'Konfirmasi Pesanan via WhatsApp',
    applyPromo: 'Pakai',
    promoPlaceholder: 'Masukkan kode promo',
    promoApplied: 'Kode promo aktif!',
    promoInvalid: 'Kode tidak valid atau belum memenuhi minimal belanja.',
    notifTitle: 'Pengingat Madu',
    notifDesc: 'Sapaan pagi, malam & pengingat restock seru (maks 1×/hari, tenang 21:00–07:00 WIB).',
    notifEnable: 'Aktifkan Pengingat',
    notifDisable: 'Nonaktifkan',
    notifTest: 'Coba Lihat Contoh Pesan',
    notifSnooze: 'Tunda 7 Hari',
    notifEnabledToast: 'Pengingat aktif! Jam tenang: 21:00–07:00 WIB.',
    notifBlockedToast: 'Izin notifikasi browser ditolak — banner seru di aplikasi tetap aktif.',
    notifUnsupported: 'Pop-up browser tidak tersedia — banner pengingat di aplikasi tetap aktif.',
    saveSuccess: 'Tersimpan!',
    copied: 'Disalin!',
    copyFailed: 'Gagal menyalin otomatis.',
    offlineQueued: 'Disimpan di perangkat — sinkron otomatis saat online.',
    insuranceHint: 'Pesanan kaca ≥ Rp 500rb: pertimbangkan asuransi GoSend (Silver Rp 1rb / Gold Rp 2rb) atau packing kayu.',
    carSuggested: 'Pesanan besar/berat — GoSend Mobil atau J&T Cargo disarankan agar lebih aman.',
    closedNow: 'Di luar jam layanan',
    clearFilters: 'Semua',
    filterRed: 'Madu Merah',
    filterBlack: 'Madu Hitam',
    filterGlass: 'Botol Kaca',
    filterBottle: 'Botol/Jumbo'
  }
};
  /* --------------------------------------------------------------------------
   7. SAFE STORAGE & APP STATE
   -------------------------------------------------------------------------- */
const safeStorage = {
  get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  },
  remove(key) {
    try { window.localStorage.removeItem(key); } catch (_) {}
  }
};

const state = {
  tab: 'shop',
  lang: 'en',
  theme: 'light',
  shopFilter: 'all',
  searchQuery: '',
  zoneId: 'bdg_near',
  courierId: 'gosend_muraaah',
  customDistanceKm: null, // Optional GPS-measured road km
  promoCode: '',
  promoError: '',
  bag: [],
  user: {
    name: '',
    email: '',
    phone: '',
    address: '',
    note: '',
    lifetimeSpend: 0,
    bottlesReturned: 0,
    points: 0,
    verifiedWa: false,
    googleLinked: false
  },
  orders: [],
  recyclingLogs: [],
  notifMeta: {
    enabled: false,
    lastShownDate: '',
    lastTemplateIdx: -1,
    snoozeUntil: 0,
    history: []
  },
  staffUnlocked: false,
  customBox: { items: [], note: '' },
  corpQuote: { hamperA: 10, hamperB: 0, company: '', contact: '', deliveryCity: 'Bandung' },
  syncBusy: false,
  lastSyncAt: null,
  activeBannerNotif: null
};

function loadState() {
  const saved = safeStorage.get(BFH_CONFIG.STORAGE_KEYS.STATE, {});
  if (saved && typeof saved === 'object') {
    state.lang = saved.lang === 'id' ? 'id' : 'en';
    state.theme = saved.theme === 'dark' ? 'dark' : 'light';
    state.zoneId = DELIVERY_ZONES.some(z => z.id === saved.zoneId) ? saved.zoneId : 'bdg_near';
    state.courierId = COURIER_SERVICES.some(c => c.id === saved.courierId) ? saved.courierId : 'gosend_muraaah';
    state.promoCode = typeof saved.promoCode === 'string' ? saved.promoCode : '';
    state.lastSyncAt = saved.lastSyncAt || null;
  }
  const cart = safeStorage.get(BFH_CONFIG.STORAGE_KEYS.CART, []);
  state.bag = Array.isArray(cart) ? cart.filter(i => i && i.id && Number(i.qty) > 0) : [];
  const user = safeStorage.get(BFH_CONFIG.STORAGE_KEYS.USER, null);
  if (user && typeof user === 'object') state.user = { ...state.user, ...user };
  const orders = safeStorage.get(BFH_CONFIG.STORAGE_KEYS.ORDERS, []);
  state.orders = Array.isArray(orders) ? orders : [];
  const rec = safeStorage.get(BFH_CONFIG.STORAGE_KEYS.RECYCLING, []);
  state.recyclingLogs = Array.isArray(rec) ? rec : [];
  const nm = safeStorage.get(BFH_CONFIG.STORAGE_KEYS.NOTIF_META, null);
  if (nm && typeof nm === 'object') state.notifMeta = { ...state.notifMeta, ...nm };
  state.staffUnlocked = Boolean(safeStorage.get(BFH_CONFIG.STORAGE_KEYS.STAFF_UNLOCK, false));
}

function saveState() {
  safeStorage.set(BFH_CONFIG.STORAGE_KEYS.STATE, {
    lang: state.lang,
    theme: state.theme,
    zoneId: state.zoneId,
    courierId: state.courierId,
    promoCode: state.promoCode,
    lastSyncAt: state.lastSyncAt
  });
  safeStorage.set(BFH_CONFIG.STORAGE_KEYS.CART, state.bag);
  safeStorage.set(BFH_CONFIG.STORAGE_KEYS.USER, state.user);
  safeStorage.set(BFH_CONFIG.STORAGE_KEYS.ORDERS, state.orders);
  safeStorage.set(BFH_CONFIG.STORAGE_KEYS.RECYCLING, state.recyclingLogs);
  safeStorage.set(BFH_CONFIG.STORAGE_KEYS.NOTIF_META, state.notifMeta);
  safeStorage.set(BFH_CONFIG.STORAGE_KEYS.STAFF_UNLOCK, state.staffUnlocked);
}

/* --------------------------------------------------------------------------
   8. CORE UTILITY, TIMEZONE (WIB), SHIPPING & NOTIFICATION HELPERS
   -------------------------------------------------------------------------- */
function t(key) {
  const dict = I18N[state.lang] || I18N.en;
  return dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
}

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRupiah(amount) {
  const num = Number(amount);
  const safe = Number.isFinite(num) ? Math.round(num) : 0;
  return 'Rp ' + safe.toLocaleString('id-ID');
}

function normalizeIdPhone(raw) {
  let digits = String(raw || '').replace(/[^\d]/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) digits = '62' + digits.slice(1);
  else if (digits.startsWith('8')) digits = '62' + digits;
  return digits;
}

function getWibParts(date = new Date()) {
  try {
    const fmt = new Intl.DateTimeFormat('en-CA', {
      timeZone: BFH_CONFIG.TIMEZONE,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false
    });
    const parts = Object.fromEntries(fmt.formatToParts(date).map(p => [p.type, p.value]));
    return {
      dateKey: `${parts.year}-${parts.month}-${parts.day}`,
      hour: Number(parts.hour) % 24,
      minute: Number(parts.minute),
      weekday: parts.weekday
    };
  } catch (_) {
    // Fallback UTC+7 calculation
    const wib = new Date(date.getTime() + 7 * 3600 * 1000);
    const pad = n => String(n).padStart(2, '0');
    return {
      dateKey: `${wib.getUTCFullYear()}-${pad(wib.getUTCMonth() + 1)}-${pad(wib.getUTCDate())}`,
      hour: wib.getUTCHours(),
      minute: wib.getUTCMinutes(),
      weekday: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][wib.getUTCDay()]
    };
  }
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = d => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function estimateRoadKm(straightKm) {
  if (!Number.isFinite(straightKm) || straightKm <= 0) return 0;
  return Math.max(1, Math.round(straightKm * BFH_CONFIG.ROAD_WINDING_FACTOR * 10) / 10);
}

function findCatalogItem(id) {
  return PRODUCTS.find(p => p.id === id) || HAMPERS.find(h => h.id === id) || null;
}

function getLoyaltyTier(spend = state.user.lifetimeSpend) {
  const safeSpend = Math.max(0, Number(spend) || 0);
  let active = LOYALTY_TIERS[0];
  for (const tier of LOYALTY_TIERS) {
    if (safeSpend >= tier.minSpend) active = tier;
  }
  const idx = LOYALTY_TIERS.findIndex(x => x.id === active.id);
  const next = idx < LOYALTY_TIERS.length - 1 ? LOYALTY_TIERS[idx + 1] : null;
  return { ...active, next, gapToNext: next ? Math.max(0, next.minSpend - safeSpend) : 0 };
}

function getBagSummary() {
  let subtotal = 0;
  let count = 0;
  let actualGrams = 0;
  let maxL = 12, maxW = 12, totalH = 0;
  let hasGlass = false;
  let maxJarGrams = 0;

  for (const entry of state.bag) {
    const item = entry.isCustom ? entry : findCatalogItem(entry.id);
    if (!item) continue;
    const qty = Math.max(0, Math.floor(Number(entry.qty) || 0));
    if (!qty) continue;
    subtotal += item.price * qty;
    count += qty;
    actualGrams += (item.weightGrams || 400) * qty;
    const d = item.dimsCm || { l: 14, w: 14, h: 16 };
    maxL = Math.max(maxL, d.l);
    maxW = Math.max(maxW, d.w);
    totalH += Math.min(d.h, 12) * Math.min(qty, 4) + (qty > 4 ? Math.ceil((qty - 4) / 2) * 8 : 0);
    if (item.packaging === 'glass' || item.sku?.startsWith('BFH-HMP')) hasGlass = true;
    if (item.weightGrams) maxJarGrams = Math.max(maxJarGrams, item.weightGrams);
  }

  if (count > 0) actualGrams += BFH_CONFIG.PACKAGING_BUFFER_GRAMS;
  const actualKg = count > 0 ? Math.max(0.5, actualGrams / 1000) : 0;
  const volumetricRaw = count > 0 ? (maxL * maxW * Math.max(12, totalH)) / 6000 : 0;
  const chargeableKg = count > 0 ? Math.max(1, Math.ceil(Math.max(actualKg, volumetricRaw))) : 0;

  return {
    count,
    subtotal,
    actualGrams,
    actualKg: Math.round(actualKg * 100) / 100,
    volumetricKg: Math.round(volumetricRaw * 100) / 100,
    chargeableKg,
    hasGlass,
    maxJarGrams
  };
}

function getCourierById(id) {
  return COURIER_SERVICES.find(c => c.id === id) || COURIER_SERVICES[0];
}

function isCourierOpenNow(courier) {
  if (!courier || courier.openHourWib === undefined) return true;
  if (courier.openHourWib === 0 && courier.closeHourWib === 24) return true;
  const { hour } = getWibParts();
  return hour >= courier.openHourWib && hour < courier.closeHourWib;
}

function getPromoEvaluation(codeRaw, subtotal) {
  const code = String(codeRaw || '').trim().toUpperCase();
  if (!code) return { valid: false, code: '', pct: 0, freeDelivery: false, label: '' };
  const rule = PROMO_CODES[code];
  if (!rule || subtotal < rule.minOrder) {
    return { valid: false, code, pct: 0, freeDelivery: false, label: '' };
  }
  return {
    valid: true,
    code,
    pct: rule.discountPct,
    freeDelivery: Boolean(rule.freeDelivery),
    label: state.lang === 'id' ? rule.labelId : rule.labelEn
  };
}

function calculateTotals() {
  const bag = getBagSummary();
  const tier = getLoyaltyTier();
  const promo = getPromoEvaluation(state.promoCode, bag.subtotal);
  const zone = DELIVERY_ZONES.find(z => z.id === state.zoneId) || DELIVERY_ZONES[0];
  const courier = getCourierById(state.courierId);

  // Best non-stacking discount % between loyalty tier and promo code
  const appliedDiscountPct = Math.max(tier.discountPct, promo.valid ? promo.pct : 0);
  const discountSource = promo.valid && promo.pct >= tier.discountPct ? `Promo ${promo.code}` : (tier.discountPct > 0 ? (state.lang === 'id' ? tier.nameId : tier.nameEn) : '');
  const discountAmount = Math.round((bag.subtotal * appliedDiscountPct) / 100);
  const afterDiscount = Math.max(0, bag.subtotal - discountAmount);

  // Delivery calculation
  const distKm = Number.isFinite(state.customDistanceKm) && state.customDistanceKm > 0 && zone.instantEligible
    ? state.customDistanceKm
    : zone.defaultKm;

  let rawDelivery = 0;
  let unavailableReason = '';
  let billedKg = bag.chargeableKg;

  if (courier.billingType === 'flat') {
    rawDelivery = courier.flatFee || 0;
  } else if (courier.billingType === 'distance') {
    if (!zone.instantEligible) {
      unavailableReason = state.lang === 'id' ? 'Hanya area Bandung Raya' : 'Bandung Metro only';
    } else if (distKm > courier.maxKm) {
      unavailableReason = state.lang === 'id' ? `Maks jarak ${courier.maxKm} km` : `Max distance ${courier.maxKm} km`;
    } else if (bag.actualKg > courier.maxKg) {
      unavailableReason = state.lang === 'id' ? `Maks ${courier.maxKg} kg — pilih GoSend Car` : `Max ${courier.maxKg} kg — pick GoSend Car`;
    } else {
      const extraKm = Math.max(0, Math.ceil(distKm - courier.baseKm));
      rawDelivery = courier.baseFare + extraKm * courier.perKmAfter;
    }
  } else if (courier.billingType === 'weight_zone') {
    billedKg = Math.max(courier.minChargeableKg || 1, bag.chargeableKg || 1);
    const rate = (courier.zoneRatesPerKg && courier.zoneRatesPerKg[zone.id]) || 15000;
    rawDelivery = bag.count > 0 ? billedKg * rate : 0;
  }

  const openNow = isCourierOpenNow(courier);
  const freeEligible =
    courier.id !== 'pickup' &&
    bag.count > 0 &&
    !unavailableReason &&
    (tier.freeDelivery || (promo.valid && promo.freeDelivery) || afterDiscount >= BFH_CONFIG.FREE_DELIVERY_MIN_ORDER);

  const deliverySubsidy = freeEligible ? Math.min(rawDelivery, BFH_CONFIG.FREE_DELIVERY_CAP) : 0;
  const finalDelivery = Math.max(0, rawDelivery - deliverySubsidy);
  const grandTotal = afterDiscount + finalDelivery;

  const suggestCar = (bag.actualKg > 15 || bag.subtotal >= 1500000) && courier.group === 'instant' && courier.id !== 'gosend_car';
  const showInsuranceHint = bag.hasGlass && bag.subtotal >= BFH_CONFIG.GLASS_INSURANCE_THRESHOLD && courier.id !== 'pickup';

  return {
    bag,
    tier,
    promo,
    zone,
    courier,
    distKm,
    billedKg,
    openNow,
    unavailableReason,
    appliedDiscountPct,
    discountSource,
    discountAmount,
    afterDiscount,
    rawDelivery,
    freeEligible,
    deliverySubsidy,
    finalDelivery,
    grandTotal,
    suggestCar,
    showInsuranceHint
  };
}

function getCustomerFirstName() {
  const full = String(state.user.name || '').trim();
  if (!full) return state.lang === 'id' ? 'Sahabat' : 'Friend';
  return full.split(/\s+/)[0].slice(0, 20);
}

function pickNotificationMessage(categoryOverride = null) {
  const wib = getWibParts();
  const bag = getBagSummary();
  const tier = getLoyaltyTier();
  let category = categoryOverride;

  if (!category) {
    if (bag.count > 0) {
      category = 'abandoned_bag';
    } else if (state.orders.length > 0) {
      const last = state.orders[0];
      const elapsedDays = last?.createdAt ? (Date.now() - new Date(last.createdAt).getTime()) / 86400000 : 0;
      const targetDays = NOTIFICATIONS_CONFIG.REORDER_DAYS_BY_WEIGHT[last?.maxJarGrams || 460] || 30;
      if (elapsedDays >= targetDays) category = 'reorder';
    }
    if (!category) {
      if (tier.next && tier.gapToNext > 0 && tier.gapToNext <= 250000 && Math.random() < 0.45) category = 'promo_nudge';
      else if ((wib.weekday === 'Fri' || wib.weekday === 'Sat') && Math.random() < 0.45) category = 'weekend';
      else if (wib.hour >= 7 && wib.hour < 11) category = 'morning';
      else if (wib.hour >= 11 && wib.hour < 17) category = 'midday';
      else category = 'evening';
    }
  }

  const langKey = state.lang === 'id' ? 'id' : 'en';
  const pool = NOTIFICATIONS_CONFIG.templates[category]?.[langKey] || NOTIFICATIONS_CONFIG.templates.morning[langKey];
  const nextIdx = (state.notifMeta.lastTemplateIdx + 1) % pool.length;
  state.notifMeta.lastTemplateIdx = nextIdx;
  const tpl = pool[nextIdx];

  const repl = {
    '{name}': getCustomerFirstName(),
    '{count}': String(bag.count || 1),
    '{gap}': formatRupiah(tier.gapToNext || 100000)
  };
  let title = tpl.title;
  let body = tpl.body;
  for (const [k, v] of Object.entries(repl)) {
    title = title.split(k).join(v);
    body = body.split(k).join(v);
  }
  return { category, title, body, createdAt: new Date().toISOString() };
}

function canShowPoliteNotification(ignoreDailyCap = false) {
  const wib = getWibParts();
  if (!ignoreDailyCap) {
    if (Date.now() < Number(state.notifMeta.snoozeUntil || 0)) return false;
    if (wib.hour >= BFH_CONFIG.NOTIF_QUIET_START_HOUR || wib.hour < BFH_CONFIG.NOTIF_QUIET_END_HOUR) return false;
    if (state.notifMeta.lastShownDate === wib.dateKey) return false;
  }
  return true;
}

function showToast(message, type = 'info') {
  let host = document.getElementById('bfh-toast-host');
  if (!host) {
    host = document.createElement('div');
    host.id = 'bfh-toast-host';
    host.setAttribute('role', 'status');
    host.setAttribute('aria-live', 'polite');
    host.style.cssText = 'position:fixed;bottom:84px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:8px;max-width:92vw;pointer-events:none;';
    document.body.appendChild(host);
  }
  const el = document.createElement('div');
  const palette = type === 'error' ? '#8B2E2E' : (type === 'success' ? '#2A5C43' : '#2C332E');
  el.style.cssText = `background:${palette};color:#FAF7F2;padding:10px 16px;border-radius:12px;font-size:13px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.22);text-align:center;transition:opacity 0.25s ease;`;
  el.textContent = String(message || '');
  host.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 280);
  }, 2800);
}

async function copyText(value) {
  const txt = String(value || '');
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(txt);
      showToast(t('copied'), 'success');
      return true;
    }
  } catch (_) {}
  try {
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    showToast(ok ? t('copied') : t('copyFailed'), ok ? 'success' : 'error');
    return ok;
  } catch (_) {
    showToast(t('copyFailed'), 'error');
    return false;
  }
}
async function apiPost(action, payload = {}, timeoutMs = 12000) {
  if (!BFH_CONFIG.APPS_SCRIPT_URL) return { ok: false, offline: true, error: 'Missing endpoint' };
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try {
    const res = await fetch(BFH_CONFIG.APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // Avoids CORS preflight on Apps Script
      body: JSON.stringify({ action, version: BFH_CONFIG.APP_VERSION, ...payload }),
      signal: ctrl ? ctrl.signal : undefined
    });
    const text = await res.text();
    let json = {};
    try { json = JSON.parse(text); } catch (_) { json = { raw: text }; }
    return { ok: res.ok, status: res.status, data: json };
  } catch (err) {
    return { ok: false, offline: true, error: err?.name === 'AbortError' ? 'Timeout' : String(err?.message || err) };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function triggerHoneyNotification(categoryOverride = null, force = false) {
  if (!canShowPoliteNotification(force)) return null;
  const msg = pickNotificationMessage(categoryOverride);
  state.activeBannerNotif = msg;
  state.notifMeta.lastShownDate = getWibParts().dateKey;
  state.notifMeta.history = [msg, ...(state.notifMeta.history || [])].slice(0, 12);
  saveState();

  if (force || state.notifMeta.enabled) {
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        new Notification(msg.title, {
          body: msg.body,
          tag: 'bfh-reminder',
          renotify: true
        });
      } catch (_) {}
    }
  }
  return msg;
      }

/* --------------------------------------------------------------------------
   9. SELF-CONTAINED CALMING BOTANICAL STYLESHEET (LIGHT & DARK THEMES)
   -------------------------------------------------------------------------- */
function injectStyles() {
  if (document.getElementById('bfh-v15-styles')) return;
  const css = `
:root, [data-theme="light"] {
  --bfh-bg: #F6F4EE;
  --bfh-surface: #FFFFFF;
  --bfh-surface-2: #EFECE4;
  --bfh-border: #E2DDD2;
  --bfh-text: #222B25;
  --bfh-muted: #5F6B62;
  --bfh-primary: #375B47;
  --bfh-primary-hover: #2C4A39;
  --bfh-primary-soft: #E5EFE8;
  --bfh-accent: #9A6B39;
  --bfh-accent-soft: #F5ECE0;
  --bfh-danger: #9B3A3A;
  --bfh-danger-soft: #FBEAEA;
  --bfh-shadow: 0 4px 20px rgba(34, 43, 37, 0.06);
  --bfh-shadow-lg: 0 12px 36px rgba(34, 43, 37, 0.14);
}
[data-theme="dark"] {
  --bfh-bg: #131815;
  --bfh-surface: #1B221E;
  --bfh-surface-2: #242D28;
  --bfh-border: #2F3A33;
  --bfh-text: #ECE9E1;
  --bfh-muted: #9FA9A1;
  --bfh-primary: #7FA890;
  --bfh-primary-hover: #93B9A3;
  --bfh-primary-soft: #213027;
  --bfh-accent: #D2A56B;
  --bfh-accent-soft: #31261B;
  --bfh-danger: #E08282;
  --bfh-danger-soft: #382020;
  --bfh-shadow: 0 4px 20px rgba(0, 0, 0, 0.28);
  --bfh-shadow-lg: 0 14px 40px rgba(0, 0, 0, 0.48);
}
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0; padding: 0;
  background: var(--bfh-bg); color: var(--bfh-text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  line-height: 1.5; -webkit-font-smoothing: antialiased;
  transition: background-color 0.2s ease, color 0.2s ease;
}
#bfh-app {
  max-width: 600px; min-height: 100vh; margin: 0 auto;
  padding-bottom: 92px; position: relative; background: var(--bfh-bg);
}
@media (min-width: 820px) {
  #bfh-app { max-width: 960px; }
}
/* Header */
.bfh-header {
  position: sticky; top: 0; z-index: 40;
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 12px 16px;
  background: color-mix(in srgb, var(--bfh-surface) 92%, transparent);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--bfh-border);
}
.bfh-brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
.bfh-logo-mark {
  width: 36px; height: 36px; border-radius: 11px; flex-shrink: 0;
  background: linear-gradient(145deg, var(--bfh-primary), #233C2F);
  color: #F6F4EE; display: grid; place-items: center; font-weight: 800; font-size: 14px;
  letter-spacing: -0.03em; box-shadow: var(--bfh-shadow);
}
.bfh-brand-text { min-width: 0; }
.bfh-brand-title { font-size: 15px; font-weight: 750; letter-spacing: -0.015em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bfh-brand-sub { font-size: 11px; color: var(--bfh-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bfh-header-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
.bfh-icon-btn {
  position: relative; border: 1px solid var(--bfh-border); background: var(--bfh-surface-2);
  color: var(--bfh-text); border-radius: 10px; padding: 7px 10px; min-width: 36px; height: 36px;
  font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  transition: transform 0.12s ease, background-color 0.15s ease, border-color 0.15s ease;
}
.bfh-icon-btn:hover { border-color: var(--bfh-primary); }
.bfh-icon-btn:active { transform: scale(0.95); }
.bfh-bag-badge {
  position: absolute; top: -5px; right: -5px; min-width: 18px; height: 18px; padding: 0 4px;
  border-radius: 999px; background: var(--bfh-accent); color: #FFF; font-size: 10px; font-weight: 800;
  display: grid; place-items: center; border: 2px solid var(--bfh-surface);
}
/* Main container */
.bfh-main { padding: 14px 16px 20px; display: flex; flex-direction: column; gap: 14px; }
/* Witty notification banner */
.bfh-notif-banner {
  margin: 12px 16px 0; padding: 12px 14px; border-radius: 14px;
  background: var(--bfh-accent-soft); border: 1px solid color-mix(in srgb, var(--bfh-accent) 30%, var(--bfh-border));
  display: flex; gap: 10px; align-items: flex-start; box-shadow: var(--bfh-shadow);
}
.bfh-notif-emoji { font-size: 20px; line-height: 1.2; flex-shrink: 0; }
.bfh-notif-content { flex: 1; min-width: 0; }
.bfh-notif-title { font-size: 13px; font-weight: 750; color: var(--bfh-text); margin-bottom: 2px; }
.bfh-notif-body { font-size: 12.5px; color: var(--bfh-muted); line-height: 1.4; }
.bfh-notif-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
/* Cards & typography */
.bfh-card {
  background: var(--bfh-surface); border: 1px solid var(--bfh-border);
  border-radius: 16px; padding: 14px; box-shadow: var(--bfh-shadow);
}
.bfh-hero {
  background: linear-gradient(135deg, var(--bfh-primary-soft) 0%, var(--bfh-surface) 65%, var(--bfh-accent-soft) 100%);
  border: 1px solid var(--bfh-border); border-radius: 18px; padding: 18px 16px;
}
.bfh-eyebrow {
  display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.06em; color: var(--bfh-primary); margin-bottom: 6px;
}
.bfh-h1 { font-size: 21px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 6px; line-height: 1.22; }
.bfh-h2 { font-size: 16px; font-weight: 750; letter-spacing: -0.015em; margin: 0; }
.bfh-h3 { font-size: 14px; font-weight: 700; margin: 0; }
.bfh-muted { color: var(--bfh-muted); font-size: 12.5px; }
.bfh-small { font-size: 11.5px; color: var(--bfh-muted); }
.bfh-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.bfh-row-wrap { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.bfh-stack { display: flex; flex-direction: column; gap: 10px; }
/* Buttons */
.bfh-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  border: 1px solid transparent; border-radius: 11px; padding: 10px 14px;
  font-size: 13px; font-weight: 700; cursor: pointer; text-decoration: none;
  transition: transform 0.1s ease, background-color 0.15s ease, opacity 0.15s ease;
}
.bfh-btn:active { transform: scale(0.97); }
.bfh-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.bfh-btn-primary { background: var(--bfh-primary); color: #F7F5F0; }
[data-theme="dark"] .bfh-btn-primary { color: #121814; }
.bfh-btn-primary:hover:not(:disabled) { background: var(--bfh-primary-hover); }
.bfh-btn-soft { background: var(--bfh-surface-2); color: var(--bfh-text); border-color: var(--bfh-border); }
.bfh-btn-accent { background: var(--bfh-accent); color: #FFF; }
.bfh-btn-danger { background: var(--bfh-danger-soft); color: var(--bfh-danger); border-color: color-mix(in srgb, var(--bfh-danger) 30%, transparent); }
.bfh-btn-sm { padding: 6px 10px; font-size: 12px; border-radius: 9px; }
.bfh-btn-block { width: 100%; }
/* Inputs */
.bfh-input, .bfh-select, .bfh-textarea {
  width: 100%; padding: 10px 12px; border-radius: 11px; font-size: 13.5px;
  background: var(--bfh-surface-2); color: var(--bfh-text);
  border: 1px solid var(--bfh-border); outline: none; font-family: inherit;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.bfh-input:focus, .bfh-select:focus, .bfh-textarea:focus {
  border-color: var(--bfh-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--bfh-primary) 20%, transparent);
}
.bfh-label { display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; color: var(--bfh-text); }
/* Pills */
.bfh-pills { display: flex; gap: 7px; overflow-x: auto; padding-bottom: 2px; scrollbar-width: none; }
.bfh-pills::-webkit-scrollbar { display: none; }
.bfh-pill {
  flex-shrink: 0; border: 1px solid var(--bfh-border); background: var(--bfh-surface);
  color: var(--bfh-muted); padding: 7px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; cursor: pointer;
}
.bfh-pill.active { background: var(--bfh-primary); border-color: var(--bfh-primary); color: #F7F5F0; }
[data-theme="dark"] .bfh-pill.active { color: #121814; }
/* Product & Hamper grids */
.bfh-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
@media (min-width: 820px) { .bfh-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; } }
.bfh-grid-hampers { display: grid; grid-template-columns: 1fr; gap: 12px; }
@media (min-width: 720px) { .bfh-grid-hampers { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.bfh-product-card {
  background: var(--bfh-surface); border: 1px solid var(--bfh-border); border-radius: 16px;
  overflow: hidden; display: flex; flex-direction: column; box-shadow: var(--bfh-shadow);
}
.bfh-media {
  position: relative; width: 100%; aspect-ratio: 4 / 3; overflow: hidden;
  display: grid; place-items: center; cursor: pointer;
}
.bfh-media.is-red { background: linear-gradient(155deg, #F3E2CA 0%, #DFBC90 100%); }
.bfh-media.is-black { background: linear-gradient(155deg, #3D352E 0%, #24221F 100%); }
.bfh-media.is-hamper { background: linear-gradient(155deg, #E7EEE9 0%, #D5DFD8 100%); }
[data-theme="dark"] .bfh-media.is-red { background: linear-gradient(155deg, #4B3622 0%, #2B2118 100%); }
[data-theme="dark"] .bfh-media.is-hamper { background: linear-gradient(155deg, #223027 0%, #19221D 100%); }
.bfh-media img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 2;
}
.bfh-media-fallback { display: flex; flex-direction: column; align-items: center; gap: 4px; z-index: 1; opacity: 0.88; padding: 8px; text-align: center; }
.bfh-badge {
  position: absolute; top: 8px; left: 8px; z-index: 3;
  font-size: 10px; font-weight: 800; padding: 3px 8px; border-radius: 999px;
  background: color-mix(in srgb, var(--bfh-surface) 92%, transparent); color: var(--bfh-primary);
  border: 1px solid var(--bfh-border);
}
.bfh-tag {
  display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 700;
  padding: 3px 8px; border-radius: 999px; background: var(--bfh-primary-soft); color: var(--bfh-primary);
}
.bfh-tag-amber { background: var(--bfh-accent-soft); color: var(--bfh-accent); }
.bfh-card-body { padding: 11px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
.bfh-product-title { font-size: 13px; font-weight: 750; line-height: 1.3; cursor: pointer; }
.bfh-price { font-size: 14.5px; font-weight: 800; color: var(--bfh-primary); }
.bfh-card-foot { margin-top: auto; padding-top: 6px; display: flex; flex-direction: column; gap: 6px; }
/* Loyalty card & progress bar */
.bfh-member-card {
  background: linear-gradient(135deg, #2D4B3B 0%, #3F6450 60%, #6B5335 100%);
  color: #F8F6F1; border-radius: 18px; padding: 18px; box-shadow: var(--bfh-shadow-lg);
}
.bfh-progress { width: 100%; height: 8px; border-radius: 999px; background: rgba(255,255,255,0.22); overflow: hidden; margin-top: 8px; }
.bfh-progress > div { height: 100%; border-radius: 999px; background: #E9C897; transition: width 0.35s ease; }
.bfh-tier-table { width: 100%; border-collapse: collapse; font-size: 12px; }
.bfh-tier-table th, .bfh-tier-table td { text-align: left; padding: 8px 6px; border-bottom: 1px solid var(--bfh-border); }
.bfh-tier-table tr.is-active { background: var(--bfh-primary-soft); font-weight: 700; }
/* Stepper */
.bfh-stepper {
  display: inline-flex; align-items: center; border: 1px solid var(--bfh-border);
  border-radius: 10px; overflow: hidden; background: var(--bfh-surface-2);
}
.bfh-stepper button {
  border: 0; background: transparent; color: var(--bfh-text); width: 32px; height: 32px;
  font-size: 16px; font-weight: 700; cursor: pointer;
}
.bfh-stepper span { min-width: 28px; text-align: center; font-size: 13px; font-weight: 700; }
/* Courier option row (used in Part 3) */
.bfh-courier-opt {
  border: 1px solid var(--bfh-border); border-radius: 12px; padding: 10px 12px;
  display: flex; align-items: flex-start; gap: 10px; cursor: pointer; background: var(--bfh-surface);
}
.bfh-courier-opt.selected { border-color: var(--bfh-primary); background: var(--bfh-primary-soft); }
.bfh-courier-opt.disabled { opacity: 0.56; }
/* Hint boxes */
.bfh-hint {
  font-size: 12px; padding: 9px 11px; border-radius: 11px;
  background: var(--bfh-accent-soft); color: var(--bfh-text);
  border: 1px solid color-mix(in srgb, var(--bfh-accent) 28%, var(--bfh-border));
}
.bfh-hint-danger { background: var(--bfh-danger-soft); color: var(--bfh-danger); border-color: color-mix(in srgb, var(--bfh-danger) 30%, transparent); }
/* Bottom Nav */
.bfh-bottom-nav {
  position: fixed; bottom: 0; left: 50%; transform: translateX(-50%);
  width: 100%; max-width: 600px; z-index: 45;
  display: grid; grid-template-columns: repeat(5, 1fr);
  background: color-mix(in srgb, var(--bfh-surface) 95%, transparent);
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  border-top: 1px solid var(--bfh-border); padding: 6px 6px calc(6px + env(safe-area-inset-bottom, 0px));
}
@media (min-width: 820px) { .bfh-bottom-nav { max-width: 960px; border-radius: 16px 16px 0 0; border-left: 1px solid var(--bfh-border); border-right: 1px solid var(--bfh-border); } }
.bfh-nav-btn {
  border: 0; background: transparent; color: var(--bfh-muted); padding: 6px 4px;
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  font-size: 11px; font-weight: 650; cursor: pointer; border-radius: 10px;
}
.bfh-nav-btn .ico { font-size: 18px; line-height: 1.1; }
.bfh-nav-btn.active { color: var(--bfh-primary); background: var(--bfh-primary-soft); font-weight: 750; }
/* Modal */
.bfh-modal-backdrop {
  position: fixed; inset: 0; z-index: 80;
  background: rgba(15, 22, 18, 0.56); backdrop-filter: blur(3px);
  display: flex; align-items: flex-end; justify-content: center; padding: 0;
}
@media (min-width: 640px) { .bfh-modal-backdrop { align-items: center; padding: 18px; } }
.bfh-modal {
  width: 100%; max-width: 560px; max-height: 90vh; display: flex; flex-direction: column;
  background: var(--bfh-surface); color: var(--bfh-text);
  border-radius: 20px 20px 0 0; border: 1px solid var(--bfh-border); box-shadow: var(--bfh-shadow-lg);
  overflow: hidden;
}
@media (min-width: 640px) { .bfh-modal { border-radius: 20px; } }
.bfh-modal-head {
  padding: 14px 16px; border-bottom: 1px solid var(--bfh-border);
  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0;
}
.bfh-modal-body { padding: 16px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 12px; }
.bfh-modal-foot { padding: 12px 16px; border-top: 1px solid var(--bfh-border); background: var(--bfh-surface); flex-shrink: 0; }
.bfh-divider { border: 0; border-top: 1px solid var(--bfh-border); margin: 4px 0; }
.bfh-empty { text-align: center; padding: 28px 16px; color: var(--bfh-muted); }
.bfh-list-item {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;
  padding: 10px 0; border-bottom: 1px solid var(--bfh-border);
}
.bfh-list-item:last-child { border-bottom: 0; }
.bfh-status-pill {
  font-size: 11px; font-weight: 750; padding: 3px 9px; border-radius: 999px;
  background: var(--bfh-surface-2); color: var(--bfh-text); display: inline-block;
}
.bfh-status-confirmed, .bfh-status-completed { background: var(--bfh-primary-soft); color: var(--bfh-primary); }
.bfh-status-pending { background: var(--bfh-accent-soft); color: var(--bfh-accent); }
.bfh-status-cancelled { background: var(--bfh-danger-soft); color: var(--bfh-danger); }
`;
  const style = document.createElement('style');
  style.id = 'bfh-v15-styles';
  style.textContent = css;
  document.head.appendChild(style);
    }

/* --------------------------------------------------------------------------
   10. APP SHELL & VISUAL HELPERS
   -------------------------------------------------------------------------- */
function ensureAppShell() {
  document.documentElement.setAttribute('data-theme', state.theme);
  let root = document.getElementById('bfh-app');
  if (!root) {
    root = document.createElement('div');
    root.id = 'bfh-app';
    document.body.appendChild(root);
  }
  if (!document.getElementById('bfh-main')) {
    root.innerHTML = `
      <header id="bfh-header" class="bfh-header"></header>
      <div id="bfh-banner-host"></div>
      <main id="bfh-main" class="bfh-main" role="main"></main>
      <nav id="bfh-bottom-nav" class="bfh-bottom-nav" aria-label="Primary navigation"></nav>
      <div id="bfh-modal-host"></div>
    `;
  }
}

function renderMediaBlock(item, kind = 'product') {
  const isHamper = kind === 'hamper';
  const cls = isHamper ? 'is-hamper' : (item.category === 'black' ? 'is-black' : 'is-red');
  const label = isHamper
    ? (state.lang === 'id' ? 'Koleksi Hamper' : 'Gift Hamper')
    : `${item.weightGrams}g ${item.packaging === 'glass' ? (state.lang === 'id' ? 'Kaca' : 'Glass') : (state.lang === 'id' ? 'Botol' : 'Bottle')}`;
  const fgColor = (!isHamper && item.category === 'black') ? '#EDE7DD' : '#3C2F22';
  const jarColor = (!isHamper && item.category === 'black') ? '#2C221A' : (isHamper ? '#375B47' : '#A66C2E');

  const svg = isHamper
    ? `<svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
         <rect x="8" y="18" width="32" height="22" rx="4" fill="${jarColor}" fill-opacity="0.88"/>
         <rect x="6" y="13" width="36" height="7" rx="2.5" fill="${jarColor}"/>
         <rect x="21" y="13" width="6" height="27" fill="#E6C99B"/>
         <path d="M24 13C19 7 14 9 16 13H24ZM24 13C29 7 34 9 32 13H24Z" fill="#E6C99B"/>
       </svg>`
    : `<svg width="44" height="48" viewBox="0 0 44 48" fill="none" aria-hidden="true">
         <rect x="13" y="4" width="18" height="6" rx="2" fill="#8B755E"/>
         <path d="M14 10H30L33 16V39C33 41.8 30.8 44 28 44H16C13.2 44 11 41.8 11 39V16L14 10Z" fill="${jarColor}"/>
         <rect x="13" y="21" width="18" height="13" rx="2" fill="#F6F4EE" fill-opacity="0.9"/>
         <circle cx="22" cy="27.5" r="2.2" fill="${jarColor}"/>
       </svg>`;

  const safeImg = item.image ? escapeHtml(item.image) : '';
  const badgeHtml = item.badge ? `<span class="bfh-badge">${escapeHtml(item.badge)}</span>` : '';
  return `
    <div class="bfh-media ${cls}" ${kind === 'product' ? `data-action="open-product" data-id="${escapeHtml(item.id)}"` : `data-action="open-hamper" data-id="${escapeHtml(item.id)}"`}>
      ${badgeHtml}
      ${safeImg ? `<img src="${safeImg}" alt="${escapeHtml(state.lang === 'id' ? item.nameId : item.nameEn)}" loading="lazy" onerror="this.style.display='none'">` : ''}
      <div class="bfh-media-fallback" style="color:${fgColor}">
        ${svg}
        <span style="font-size:11px;font-weight:750;">${escapeHtml(label)}</span>
      </div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   11. HEADER, WITTY NOTIFICATION BANNER & BOTTOM NAV
   -------------------------------------------------------------------------- */
function renderHeader() {
  const el = document.getElementById('bfh-header');
  if (!el) return;
  const bag = getBagSummary();
  el.innerHTML = `
    <div class="bfh-brand">
      <div class="bfh-logo-mark" aria-hidden="true">BF</div>
      <div class="bfh-brand-text">
        <div class="bfh-brand-title">${escapeHtml(BFH_CONFIG.BRAND_NAME)}</div>
        <div class="bfh-brand-sub">${escapeHtml(t('brandSub'))}</div>
      </div>
    </div>
    <div class="bfh-header-actions">
      <button type="button" class="bfh-icon-btn" data-action="open-notifs" title="${escapeHtml(t('notifTitle'))}" aria-label="${escapeHtml(t('notifTitle'))}">🔔</button>
      <button type="button" class="bfh-icon-btn" data-action="toggle-lang" aria-label="Switch language">${state.lang === 'id' ? 'EN' : 'ID'}</button>
      <button type="button" class="bfh-icon-btn" data-action="toggle-theme" aria-label="Toggle theme">${state.theme === 'dark' ? '☀️' : '🌙'}</button>
      <button type="button" class="bfh-icon-btn" data-action="open-bag" aria-label="${escapeHtml(t('bagTitle'))}">
        🛍️
        ${bag.count > 0 ? `<span class="bfh-bag-badge">${bag.count}</span>` : ''}
      </button>
    </div>
  `;
        }

function renderNotifBanner() {
  const host = document.getElementById('bfh-banner-host');
  if (!host) return;
  const msg = state.activeBannerNotif;
  if (!msg) {
    host.innerHTML = '';
    return;
  }
  const emojis = {
    morning: '🌅', midday: '🍯', evening: '🍵',
    reorder: '🫙', abandoned_bag: '🛍️', weekend: '🎁', promo_nudge: '✨'
  };
  const ctaLabel = msg.category === 'abandoned_bag'
    ? (state.lang === 'id' ? 'Buka Tas' : 'Open Bag')
    : (msg.category === 'weekend'
      ? (state.lang === 'id' ? 'Lihat Hamper' : 'Browse Hampers')
      : (state.lang === 'id' ? 'Lihat Madu' : 'Shop Honey'));

  host.innerHTML = `
    <div class="bfh-notif-banner" role="region" aria-label="Reminder">
      <div class="bfh-notif-emoji" aria-hidden="true">${emojis[msg.category] || '🍯'}</div>
      <div class="bfh-notif-content">
        <div class="bfh-notif-title">${escapeHtml(msg.title)}</div>
        <div class="bfh-notif-body">${escapeHtml(msg.body)}</div>
        <div class="bfh-notif-actions">
          <button type="button" class="bfh-btn btn-xs bfh-btn-primary bfh-btn-sm" data-action="notif-cta" data-category="${escapeHtml(msg.category)}">${escapeHtml(ctaLabel)}</button>
          <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="snooze-notif">${escapeHtml(t('notifSnooze'))}</button>
          <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="dismiss-notif" aria-label="Dismiss">✕</button>
        </div>
      </div>
    </div>
  `;
}

function renderBottomNav() {
  const nav = document.getElementById('bfh-bottom-nav');
  if (!nav) return;
  const tabs = [
    { id: 'shop',     icon: '🍯', label: t('navShop') },
    { id: 'hampers',  icon: '🎁', label: t('navHampers') },
    { id: 'club',     icon: '🌿', label: t('navClub') },
    { id: 'activity', icon: '🧾', label: t('navActivity') },
    { id: 'account',  icon: '👤', label: t('navAccount') }
  ];
  nav.innerHTML = tabs.map(tab => `
    <button type="button" class="bfh-nav-btn ${state.tab === tab.id ? 'active' : ''}" data-action="set-tab" data-tab="${tab.id}" aria-current="${state.tab === tab.id ? 'page' : 'false'}">
      <span class="ico" aria-hidden="true">${tab.icon}</span>
      <span>${escapeHtml(tab.label)}</span>
    </button>
  `).join('');
}

/* --------------------------------------------------------------------------
   12. MODAL SYSTEM & PRODUCT / HAMPER / PURITY / BUILDER MODALS
   -------------------------------------------------------------------------- */
let modalQtyState = 1;

function openModal(title, bodyHtml, footHtml = '') {
  const host = document.getElementById('bfh-modal-host');
  if (!host) return;
  host.innerHTML = `
    <div class="bfh-modal-backdrop" data-action="close-modal-backdrop">
      <div class="bfh-modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
        <div class="bfh-modal-head">
          <h2 class="bfh-h2">${escapeHtml(title)}</h2>
          <button type="button" class="bfh-icon-btn" data-action="close-modal" aria-label="Close">✕</button>
        </div>
        <div class="bfh-modal-body">${bodyHtml}</div>
        ${footHtml ? `<div class="bfh-modal-foot">${footHtml}</div>` : ''}
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const host = document.getElementById('bfh-modal-host');
  if (host) host.innerHTML = '';
  document.body.style.overflow = '';
}

function openProductModal(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  modalQtyState = 1;
  const name = state.lang === 'id' ? p.nameId : p.nameEn;
  const notes = state.lang === 'id' ? p.notesId : p.notesEn;
  const body = `
    ${renderMediaBlock(p, 'product')}
    <div class="bfh-row-wrap">
      <span class="bfh-tag">✓ ${state.lang === 'id' ? 'Uji Lab Murni' : 'Lab-Tested Raw'}</span>
      <span class="bfh-tag bfh-tag-amber">${p.weightGrams}g</span>
      <span class="bfh-tag">${escapeHtml(p.sku)}</span>
    </div>
    <div>
      <div class="bfh-price" style="font-size:20px;">${formatRupiah(p.price)}</div>
      <p class="bfh-muted" style="margin:6px 0 0;">${escapeHtml(notes)}</p>
    </div>
    <div class="bfh-hint">
      ${state.lang === 'id'
        ? 'Madu hutan liar asli dapat mengkristal secara alami. Simpan di suhu ruang, tutup rapat, dan gunakan sendok kering.'
        : 'Raw wild honey may naturally crystallize over time. Store tightly sealed at room temperature with a dry spoon.'}
    </div>
    <div class="bfh-row">
      <span class="bfh-label" style="margin:0;">${state.lang === 'id' ? 'Jumlah' : 'Quantity'}</span>
      <div class="bfh-stepper">
        <button type="button" data-action="modal-qty-dec" aria-label="Decrease">−</button>
        <span id="bfh-modal-qty">1</span>
        <button type="button" data-action="modal-qty-inc" aria-label="Increase">+</button>
      </div>
    </div>
  `;
  const foot = `
    <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-block" data-action="modal-add-item" data-id="${escapeHtml(p.id)}" ${!p.inStock ? 'disabled' : ''}>
      ${escapeHtml(p.inStock ? t('addToBag') : t('outOfStock'))} — <span id="bfh-modal-total" data-unit-price="${p.price}">${formatRupiah(p.price)}</span>
    </button>
  `;
  openModal(name, body, foot);
}

function openHamperModal(hamperId) {
  const h = HAMPERS.find(x => x.id === hamperId);
  if (!h) return;
  modalQtyState = 1;
  const name = state.lang === 'id' ? h.nameId : h.nameEn;
  const list = state.lang === 'id' ? h.contentsId : h.contentsEn;
  const body = `
    ${renderMediaBlock(h, 'hamper')}
    <div class="bfh-row">
      <span class="bfh-price" style="font-size:20px;">${formatRupiah(h.price)}</span>
      <span class="bfh-tag bfh-tag-amber">${(h.weightGrams / 1000).toFixed(1)} kg • ${h.dimsCm.l}×${h.dimsCm.w}×${h.dimsCm.h} cm</span>
    </div>
    <div>
      <div class="bfh-label">${state.lang === 'id' ? 'Isi dalam kotak' : 'Included in this box'}</div>
      <ul style="margin:4px 0 0 18px;padding:0;font-size:13px;color:var(--bfh-muted);">
        ${list.map(line => `<li style="margin-bottom:4px;">${escapeHtml(line)}</li>`).join('')}
      </ul>
    </div>
    <div class="bfh-hint">
      ${state.lang === 'id'
        ? 'Pengiriman area Bandung disarankan memakai GoSend Mobil untuk pesanan ≥3 hamper kaca agar aman.'
        : 'For Bandung orders of 3+ glass hampers, GoSend Car is recommended for safer transport.'}
    </div>
    <div class="bfh-row">
      <span class="bfh-label" style="margin:0;">${state.lang === 'id' ? 'Jumlah' : 'Quantity'}</span>
      <div class="bfh-stepper">
        <button type="button" data-action="modal-qty-dec" aria-label="Decrease">−</button>
        <span id="bfh-modal-qty">1</span>
        <button type="button" data-action="modal-qty-inc" aria-label="Increase">+</button>
      </div>
    </div>
  `;
  const foot = `
    <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-block" data-action="modal-add-item" data-id="${escapeHtml(h.id)}">
      ${escapeHtml(t('addToBag'))} — <span id="bfh-modal-total" data-unit-price="${h.price}">${formatRupiah(h.price)}</span>
    </button>
  `;
  openModal(name, body, foot);
}

function openPurityHalalModal() {
  const isId = state.lang === 'id';
  const body = `
    <div class="bfh-card" style="background:var(--bfh-primary-soft);">
      <div class="bfh-h3">${isId ? '🧪 Murni & Teruji Laboratorium' : '🧪 Lab-Tested Raw Purity'}</div>
      <p class="bfh-muted" style="margin:6px 0 0;">
        ${isId
          ? 'Madu dipanen liar dari Hutan Baduy, Banten tanpa pemanasan tinggi maupun campuran gula. Ringkasan hasil uji lab tersedia atas permintaan melalui WhatsApp.'
          : 'Wild-harvested from Hutan Baduy, Banten without high-heat pasteurization or added sugar. Purity lab test documentation is available on request via WhatsApp.'}
      </p>
    </div>
    <div class="bfh-card">
      <div class="bfh-h3">${isId ? '🌿 Bahan Alami & Penanganan Higienis' : '🌿 Natural Origin & Clean Bottling'}</div>
      <p class="bfh-muted" style="margin:6px 0 0;">
        ${isId
          ? 'Murni satu bahan: 100% madu hutan alami. Dikemas higienis di Bandung dengan segel pengaman sebelum pengiriman.'
          : 'Single-ingredient raw forest honey, bottled hygienically in Bandung with tamper-evident seals before dispatch.'}
      </p>
    </div>
    <div class="bfh-card">
      <div class="bfh-h3">${isId ? '♻️ Baduy Circle Bottle Return' : '♻️ Baduy Circle Bottle Return'}</div>
      <p class="bfh-muted" style="margin:6px 0 0;">
        ${isId
          ? 'Botol kaca kosong (280g, 460g, 900g) dapat dikembalikan ke toko Turangga untuk dicatat sebagai poin hijau Baduy Circle.'
          : 'Return clean empty glass jars (280g, 460g, 900g) to our Turangga shop to log Baduy Circle sustainability points.'}
      </p>
    </div>
    <div class="bfh-small">
      📍 ${escapeHtml(BFH_CONFIG.SHOP_ADDRESS)}<br>
      📞 ${escapeHtml(BFH_CONFIG.PHONE_DISPLAY)}
    </div>
  `;
  const foot = `
    <a class="bfh-btn bfh-btn-primary bfh-btn-block" href="https://wa.me/${BFH_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(isId ? 'Halo Baduy Forest Honey, boleh info dokumen uji lab madunya?' : 'Hello Baduy Forest Honey, may I see the latest honey purity lab report?')}" target="_blank" rel="noopener">
      ${isId ? 'Tanya Dokumen Lab via WhatsApp' : 'Request Lab Sheet via WhatsApp'}
    </a>
  `;
  openModal(isId ? 'Kualitas, Asal Panen & Perawatan' : 'Purity, Origin & Care', body, foot);
}

function getCustomBoxSummary() {
  const wrapFee = 35000;
  let itemsSubtotal = 0;
  let totalGrams = 350; // Empty rigid gift box
  let totalQty = 0;
  for (const entry of state.customBox.items) {
    const p = PRODUCTS.find(x => x.id === entry.id);
    if (!p) continue;
    itemsSubtotal += p.price * entry.qty;
    totalGrams += p.weightGrams * entry.qty;
    totalQty += entry.qty;
  }
  return {
    wrapFee: totalQty > 0 ? wrapFee : 0,
    totalQty,
    totalGrams,
    totalPrice: itemsSubtotal + (totalQty > 0 ? wrapFee : 0)
  };
}

function openCustomBoxModal() {
  const isId = state.lang === 'id';
  const eligible = PRODUCTS.filter(p => p.packaging === 'glass' && p.inStock);
  const rows = eligible.map(p => {
    const found = state.customBox.items.find(x => x.id === p.id);
    const qty = found ? found.qty : 0;
    return `
      <div class="bfh-list-item">
        <div style="min-width:0;">
          <div class="bfh-h3">${escapeHtml(isId ? p.nameId : p.nameEn)}</div>
          <div class="bfh-small">${formatRupiah(p.price)} • ${p.weightGrams}g</div>
        </div>
        <div class="bfh-stepper">
          <button type="button" data-action="custom-box-step" data-id="${escapeHtml(p.id)}" data-delta="-1">−</button>
          <span id="bfh-cbox-qty-${escapeHtml(p.id)}">${qty}</span>
          <button type="button" data-action="custom-box-step" data-id="${escapeHtml(p.id)}" data-delta="1">+</button>
        </div>
      </div>
    `;
  }).join('');

  const s = getCustomBoxSummary();
  const body = `
    <p class="bfh-muted" style="margin:0;">
      ${isId
        ? 'Susun sendiri kombinasi botol kaca favoritmu. Biaya kotak kado eksklusif + pita + kartu ucapan: Rp 35.000.'
        : 'Build your own glass-jar gift pairing. Rigid gift box, ribbon & printed greeting card: Rp 35.000.'}
    </p>
    <div class="bfh-card" style="padding:4px 12px;">${rows}</div>
    <div>
      <label class="bfh-label" for="bfh-cbox-note">${isId ? 'Pesan di kartu ucapan (opsional)' : 'Greeting card note (optional)'}</label>
      <textarea id="bfh-cbox-note" class="bfh-textarea" rows="2" maxlength="180" placeholder="${isId ? 'Contoh: Semoga sehat selalu...' : 'e.g., Wishing you warmth and wellness...'}">${escapeHtml(state.customBox.note || '')}</textarea>
    </div>
    <div class="bfh-row">
      <span class="bfh-small">${isId ? 'Estimasi kotak + isi' : 'Box + selected jars'}</span>
      <strong id="bfh-cbox-total">${formatRupiah(s.totalPrice)}</strong>
    </div>
  `;
  const foot = `
    <button type="button" id="bfh-cbox-add-btn" class="bfh-btn bfh-btn-primary bfh-btn-block" data-action="custom-box-add" ${s.totalQty === 0 ? 'disabled' : ''}>
      ${isId ? 'Masukkan Kotak Kustom ke Tas' : 'Add Custom Gift Box to Bag'}
    </button>
  `;
  openModal(isId ? 'Rakit Kotak Hadiah Sendiri' : 'Build a Custom Gift Box', body, foot);
}

function getCorpQuoteTotals() {
  const aQty = Math.max(0, Math.floor(Number(state.corpQuote.hamperA) || 0));
  const bQty = Math.max(0, Math.floor(Number(state.corpQuote.hamperB) || 0));
  const pA = HAMPERS.find(h => h.id === 'hamper-a')?.price || 500000;
  const pB = HAMPERS.find(h => h.id === 'hamper-b')?.price || 650000;
  const units = aQty + bQty;
  const raw = aQty * pA + bQty * pB;
  const volDiscPct = units >= 50 ? 12 : (units >= 25 ? 8 : (units >= 10 ? 5 : 0));
  const discAmt = Math.round((raw * volDiscPct) / 100);
  return { aQty, bQty, pA, pB, units, raw, volDiscPct, discAmt, total: raw - discAmt };
}

function buildCorpQuoteText() {
  const q = getCorpQuoteTotals();
  const c = state.corpQuote;
  return [
    `Baduy Forest Honey — Corporate Quote Request`,
    c.company ? `Company: ${c.company}` : null,
    c.contact ? `Contact: ${c.contact}` : null,
    `Destination City: ${c.deliveryCity || 'Bandung'}`,
    `Hamper A (${formatRupiah(q.pA)}): ${q.aQty} pcs`,
    `Hamper B (${formatRupiah(q.pB)}): ${q.bQty} pcs`,
    `Total Units: ${q.units}`,
    `Est. Subtotal: ${formatRupiah(q.raw)}`,
    q.volDiscPct > 0 ? `Est. Volume Tier (${q.volDiscPct}%): -${formatRupiah(q.discAmt)}` : null,
    `Est. Total (excl. shipping): ${formatRupiah(q.total)}`
  ].filter(Boolean).join('\n');
}

function openCorporateQuoteModal() {
  const isId = state.lang === 'id';
  const q = getCorpQuoteTotals();
  const body = `
    <p class="bfh-muted" style="margin:0;">
      ${isId
        ? 'Hitung estimasi cepat hamper kantor. Diskon volume indikatif: 5% (≥10 unit), 8% (≥25 unit), 12% (≥50 unit). Harga final dikonfirmasi via invoice.'
        : 'Instant corporate hamper estimate. Indicative volume tiers: 5% (≥10 units), 8% (≥25), 12% (≥50). Final pricing confirmed on invoice.'}
    </p>
    <div class="bfh-card bfh-stack">
      <div class="bfh-row">
        <div>
          <div class="bfh-h3">Hamper A</div>
          <div class="bfh-small">${formatRupiah(q.pA)} / unit</div>
        </div>
        <div class="bfh-stepper">
          <button type="button" data-action="corp-quote-step" data-field="hamperA" data-delta="-1">−</button>
          <span id="bfh-cq-a">${q.aQty}</span>
          <button type="button" data-action="corp-quote-step" data-field="hamperA" data-delta="1">+</button>
        </div>
      </div>
      <div class="bfh-row">
        <div>
          <div class="bfh-h3">Hamper B</div>
          <div class="bfh-small">${formatRupiah(q.pB)} / unit</div>
        </div>
        <div class="bfh-stepper">
          <button type="button" data-action="corp-quote-step" data-field="hamperB" data-delta="-1">−</button>
          <span id="bfh-cq-b">${q.bQty}</span>
          <button type="button" data-action="corp-quote-step" data-field="hamperB" data-delta="1">+</button>
        </div>
      </div>
    </div>
    <div class="bfh-stack">
      <div>
        <label class="bfh-label" for="bfh-cq-company">${isId ? 'Nama Perusahaan / Instansi' : 'Company / Organization'}</label>
        <input id="bfh-cq-company" class="bfh-input" type="text" value="${escapeHtml(state.corpQuote.company)}" placeholder="e.g., PT Nusantara Karya">
      </div>
      <div class="bfh-row" style="gap:10px;">
        <div style="flex:1;">
          <label class="bfh-label" for="bfh-cq-contact">${isId ? 'PIC / Kontak' : 'Contact Person'}</label>
          <input id="bfh-cq-contact" class="bfh-input" type="text" value="${escapeHtml(state.corpQuote.contact)}" placeholder="Name / WA">
        </div>
        <div style="flex:1;">
          <label class="bfh-label" for="bfh-cq-city">${isId ? 'Kota Kirim' : 'Delivery City'}</label>
          <input id="bfh-cq-city" class="bfh-input" type="text" value="${escapeHtml(state.corpQuote.deliveryCity)}" placeholder="Bandung">
        </div>
      </div>
    </div>
    <div class="bfh-card" id="bfh-cq-summary" style="background:var(--bfh-primary-soft);">
      <div class="bfh-row"><span class="bfh-small">${isId ? 'Total Unit' : 'Total Units'}</span><strong id="bfh-cq-units">${q.units}</strong></div>
      <div class="bfh-row"><span class="bfh-small">Subtotal</span><span id="bfh-cq-raw">${formatRupiah(q.raw)}</span></div>
      <div class="bfh-row"><span class="bfh-small">${isId ? 'Estimasi Diskon Volume' : 'Est. Volume Tier'} (<span id="bfh-cq-pct">${q.volDiscPct}</span>%)</span><span id="bfh-cq-disc">-${formatRupiah(q.discAmt)}</span></div>
      <hr class="bfh-divider">
      <div class="bfh-row"><strong>${isId ? 'Estimasi Total (belum ongkir)' : 'Est. Total (excl. shipping)'}</strong><strong class="bfh-price" id="bfh-cq-total">${formatRupiah(q.total)}</strong></div>
    </div>
  `;
  const foot = `
    <div class="bfh-row" style="gap:8px;">
      <button type="button" class="bfh-btn bfh-btn-soft" style="flex:1;" data-action="corp-quote-copy">${isId ? 'Salin Penawaran' : 'Copy Quote'}</button>
      <button type="button" class="bfh-btn bfh-btn-primary" style="flex:1.4;" data-action="corp-quote-wa">${isId ? 'Kirim ke WhatsApp' : 'Send via WhatsApp'}</button>
    </div>
  `;
  openModal(isId ? 'Penawaran Hamper Korporat' : 'Corporate Bulk Quote', body, foot);
}

/* --------------------------------------------------------------------------
   13. MAIN VIEWS: SHOP, HAMPERS & BADUY CIRCLE CLUB
   -------------------------------------------------------------------------- */
function getFilteredProducts() {
  const q = String(state.searchQuery || '').trim().toLowerCase();
  return PRODUCTS.filter(p => {
    if (state.shopFilter === 'red' && p.category !== 'red') return false;
    if (state.shopFilter === 'black' && p.category !== 'black') return false;
    if (state.shopFilter === 'glass' && p.packaging !== 'glass') return false;
    if (state.shopFilter === 'bottle' && p.packaging !== 'bottle') return false;
    if (q) {
      const hay = `${p.nameEn} ${p.nameId} ${p.shortEn} ${p.shortId} ${p.sku} ${p.weightGrams}g`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderProductCardsHtml(list) {
  if (!list.length) {
    return `<div class="bfh-empty" style="grid-column:1/-1;">${state.lang === 'id' ? 'Produk tidak ditemukan. Coba kata kunci lain.' : 'No matching jars found. Try a different filter.'}</div>`;
  }
  return list.map(p => `
    <article class="bfh-product-card">
      ${renderMediaBlock(p, 'product')}
      <div class="bfh-card-body">
        <div class="bfh-product-title" data-action="open-product" data-id="${escapeHtml(p.id)}">${escapeHtml(state.lang === 'id' ? p.nameId : p.nameEn)}</div>
        <div class="bfh-small">${escapeHtml(state.lang === 'id' ? p.shortId : p.shortEn)}</div>
        <div class="bfh-card-foot">
          <div class="bfh-row">
            <span class="bfh-price">${formatRupiah(p.price)}</span>
            <span class="bfh-small">${p.weightGrams}g</span>
          </div>
          <div class="bfh-row" style="gap:6px;">
            <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="open-product" data-id="${escapeHtml(p.id)}">${escapeHtml(t('viewDetails'))}</button>
            <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-sm" style="flex:1;" data-action="add-item" data-id="${escapeHtml(p.id)}" data-qty="1" ${!p.inStock ? 'disabled' : ''}>+ ${state.lang === 'id' ? 'Tas' : 'Bag'}</button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

function updateProductGridOnly() {
  const grid = document.getElementById('bfh-product-grid');
  if (grid) grid.innerHTML = renderProductCardsHtml(getFilteredProducts());
}

function renderShop() {
  const isId = state.lang === 'id';
  const filters = [
    { id: 'all',    label: t('clearFilters') },
    { id: 'red',    label: t('filterRed') },
    { id: 'black',  label: t('filterBlack') },
    { id: 'glass',  label: t('filterGlass') },
    { id: 'bottle', label: t('filterBottle') }
  ];
  const zone = DELIVERY_ZONES.find(z => z.id === state.zoneId) || DELIVERY_ZONES[0];

  return `
    <section class="bfh-hero">
      <div class="bfh-eyebrow">🌿 ${escapeHtml(isId ? 'Hutan Baduy, Banten' : 'Hutan Baduy, Banten')}</div>
      <h1 class="bfh-h1">${escapeHtml(isId ? 'Madu hutan liar murni, langsung ke meja makanmu.' : 'Raw wild forest honey, bottled honest in Bandung.')}</h1>
      <p class="bfh-muted" style="margin:0 0 12px;">
        ${escapeHtml(isId
          ? 'Pilihan Red & Black Honey murni tanpa campuran. Subsidi ongkir hingga Rp 25.000 untuk pesanan yang memenuhi syarat.'
          : 'Unfiltered Red & Black wild honey. Enjoy up to Rp 25.000 delivery subsidy on eligible orders across Bandung & Indonesia.')}
      </p>
      <div class="bfh-row-wrap">
        <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-sm" data-action="open-purity">✓ ${escapeHtml(isId ? 'Info Uji Lab & Asal' : 'Purity & Lab Info')}</button>
        <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="open-bag">🚚 ${escapeHtml(zone.labelEn.split('—')[0].trim())} • ${escapeHtml(isId ? 'Cek Ongkir' : 'Estimate Fee')}</button>
      </div>
    </section>

    <section class="bfh-stack">
      <input id="bfh-search-input" class="bfh-input" type="search" value="${escapeHtml(state.searchQuery)}" placeholder="${escapeHtml(isId ? 'Cari madu (mis. 460g, hitam, botol)...' : 'Search honey (e.g., 460g, black, glass)...')}">
      <div class="bfh-pills" role="tablist" aria-label="Filters">
        ${filters.map(f => `
          <button type="button" class="bfh-pill ${state.shopFilter === f.id ? 'active' : ''}" data-action="set-filter" data-filter="${f.id}">${escapeHtml(f.label)}</button>
        `).join('')}
      </div>
    </section>

    <section id="bfh-product-grid" class="bfh-grid">
      ${renderProductCardsHtml(getFilteredProducts())}
    </section>

    <section class="bfh-card">
      <div class="bfh-row" style="align-items:flex-start;">
        <div>
          <div class="bfh-h3">📍 ${escapeHtml(isId ? 'Toko Turangga — Bandung' : 'Turangga Shop — Bandung')}</div>
          <div class="bfh-small" style="margin-top:3px;">${escapeHtml(BFH_CONFIG.SHOP_ADDRESS)}</div>
          <div class="bfh-small" style="margin-top:2px;">📞 ${escapeHtml(BFH_CONFIG.PHONE_DISPLAY)}</div>
        </div>
        <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="copy-text" data-copy="${escapeHtml(BFH_CONFIG.SHOP_ADDRESS)}">${isId ? 'Salin' : 'Copy'}</button>
      </div>
    </section>
  `;
}

function renderHampers() {
  const isId = state.lang === 'id';
  return `
    <section class="bfh-hero">
      <div class="bfh-eyebrow">🎁 ${isId ? 'Hadiah & Korporat' : 'Gifting & Corporate'}</div>
      <h1 class="bfh-h1">${isId ? 'Hamper yang berkesan, bukan sekadar basa-basi.' : 'Thoughtful hampers people actually finish.'}</h1>
      <p class="bfh-muted" style="margin:0 0 12px;">
        ${isId ? 'Cocok untuk ucapan klien, keluarga, atau momen spesial dengan kartu personal.' : 'Crafted for client appreciation, family milestones, and corporate gifting with custom cards.'}
      </p>
      <div class="bfh-row-wrap">
        <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-sm" data-action="open-custom-box">✨ ${isId ? 'Rakit Kotak Sendiri' : 'Build Custom Box'}</button>
        <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="open-corp-quote">🏢 ${isId ? 'Hitung Quote Kantor' : 'Corporate Bulk Quote'}</button>
      </div>
    </section>

    <section id="bfh-hampers-list" class="bfh-grid-hampers">
      ${HAMPERS.map(h => `
        <article class="bfh-product-card">
          ${renderMediaBlock(h, 'hamper')}
          <div class="bfh-card-body">
            <div class="bfh-product-title" data-action="open-hamper" data-id="${escapeHtml(h.id)}">${escapeHtml(isId ? h.nameId : h.nameEn)}</div>
            <div class="bfh-small">${escapeHtml((isId ? h.contentsId : h.contentsEn).slice(0, 3).join(' • '))}...</div>
            <div class="bfh-card-foot">
              <div class="bfh-row">
                <span class="bfh-price">${formatRupiah(h.price)}</span>
                <span class="bfh-small">${(h.weightGrams / 1000).toFixed(1)} kg</span>
              </div>
              <div class="bfh-row" style="gap:6px;">
                <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="open-hamper" data-id="${escapeHtml(h.id)}">${escapeHtml(t('viewDetails'))}</button>
                <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-sm" style="flex:1;" data-action="add-item" data-id="${escapeHtml(h.id)}" data-qty="1">${escapeHtml(t('addToBag'))}</button>
              </div>
            </div>
          </div>
        </article>
      `).join('')}
    </section>
  `;
}

function renderClub() {
  const isId = state.lang === 'id';
  const tier = getLoyaltyTier();
  const nextMin = tier.next ? tier.next.minSpend : tier.minSpend || 1;
  const pct = tier.next ? Math.min(100, Math.round((state.user.lifetimeSpend / nextMin) * 100)) : 100;

  return `
    <section class="bfh-member-card">
      <div class="bfh-row">
        <div>
          <div style="font-size:11px;opacity:0.8;text-transform:uppercase;letter-spacing:0.06em;">Baduy Circle Card</div>
          <div style="font-size:20px;font-weight:800;margin-top:2px;">${tier.icon} ${escapeHtml(isId ? tier.nameId : tier.nameEn)}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:11px;opacity:0.8;">${isId ? 'Poin Hijau' : 'Green Points'}</div>
          <div style="font-size:20px;font-weight:800;">${Number(state.user.points || 0)}</div>
        </div>
      </div>
      <div style="margin-top:14px;font-size:12.5px;opacity:0.92;">
        ${escapeHtml(state.user.name || (isId ? 'Member Tamu' : 'Guest Member'))} • ${isId ? 'Total Belanja' : 'Lifetime Spend'}: <strong>${formatRupiah(state.user.lifetimeSpend)}</strong>
      </div>
      <div class="bfh-progress" aria-label="Tier progress"><div style="width:${pct}%;"></div></div>
      <div style="margin-top:6px;font-size:11.5px;opacity:0.88;">
        ${tier.next
          ? (isId
              ? `Kurang ${formatRupiah(tier.gapToNext)} lagi menuju ${tier.next.nameId} (${tier.next.discountPct}% off${tier.next.freeDelivery ? ' + subsidi ongkir Rp 25rb' : ''}).`
              : `${formatRupiah(tier.gapToNext)} away from ${tier.next.nameEn} (${tier.next.discountPct}% off${tier.next.freeDelivery ? ' + Rp 25k delivery subsidy' : ''}).`)
          : (isId ? 'Kamu sudah mencapai level tertinggi Royal Patron!' : 'Top Royal Patron tier unlocked!')}
      </div>
    </section>

    <section class="bfh-card">
      <h2 class="bfh-h2" style="margin-bottom:8px;">${isId ? 'Tingkatan Member' : 'Membership Tiers'}</h2>
      <table class="bfh-tier-table">
        <thead>
          <tr>
            <th>Tier</th>
            <th>${isId ? 'Min Belanja' : 'Min Spend'}</th>
            <th>${isId ? 'Benefit' : 'Perk'}</th>
          </tr>
        </thead>
        <tbody>
          ${LOYALTY_TIERS.map(item => `
            <tr class="${item.id === tier.id ? 'is-active' : ''}">
              <td>${item.icon} ${escapeHtml(isId ? item.nameId : item.nameEn)}</td>
              <td>${formatRupiah(item.minSpend)}</td>
              <td>${item.discountPct}%${item.freeDelivery ? (isId ? ' + Subsidi Rp 25rb' : ' + Rp 25k Ship') : ''}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </section>

    <section class="bfh-card bfh-stack">
      <div>
        <h2 class="bfh-h2">♻️ ${isId ? 'Setor Botol Kaca Kosong' : 'Return Empty Glass Jars'}</h2>
        <p class="bfh-muted" style="margin:4px 0 0;">
          ${isId
            ? 'Catat botol kaca kosong (280g / 460g / 900g) yang akan kamu kembalikan ke Jl. Solontongan I No.1 (+10 poin per botol).'
            : 'Log empty glass jars (280g / 460g / 900g) returning to Jl. Solontongan I No.1 (+10 points per jar).'}
        </p>
      </div>
      <form id="bfh-recycle-form" class="bfh-row" style="gap:8px;align-items:flex-end;">
        <div style="flex:1;">
          <label class="bfh-label" for="bfh-recycle-size">${isId ? 'Ukuran' : 'Jar Size'}</label>
          <select id="bfh-recycle-size" class="bfh-select">
            <option value="280g">280g Glass Jar</option>
            <option value="460g">460g Glass Jar</option>
            <option value="900g">900g Glass Jar</option>
          </select>
        </div>
        <div style="width:90px;">
          <label class="bfh-label" for="bfh-recycle-qty">${isId ? 'Jumlah' : 'Qty'}</label>
          <input id="bfh-recycle-qty" class="bfh-input" type="number" min="1" max="50" value="1">
        </div>
        <button type="submit" class="bfh-btn bfh-btn-primary">${isId ? 'Catat' : 'Log'}</button>
      </form>
      <div class="bfh-small">${isId ? 'Total botol tercatat:' : 'Total jars logged:'} <strong>${Number(state.user.bottlesReturned || 0)}</strong></div>
    </section>
  `;
    }

/* --------------------------------------------------------------------------
   14. BAG HELPERS & SHARED COURIER QUOTE CALCULATOR
   -------------------------------------------------------------------------- */
function addItemToBag(itemId, qty = 1) {
  const item = findCatalogItem(itemId);
  if (!item) return;
  if (!item.inStock) {
    showToast(t('outOfStock'), 'error');
    return;
  }
  const addQty = Math.min(99, Math.max(1, Math.floor(Number(qty) || 1)));
  const existing = state.bag.find(e => !e.isCustom && e.id === item.id);
  if (existing) {
    existing.qty = Math.min(99, (Number(existing.qty) || 0) + addQty);
  } else {
    state.bag.push({ id: item.id, qty: addQty, isCustom: false });
  }
  saveState();
  renderHeader();
  showToast(`${t('addedToBag')}: ${state.lang === 'id' ? item.nameId : item.nameEn}`, 'success');
}

function updateBagQty(itemId, delta) {
  const idx = state.bag.findIndex(e => e.id === itemId);
  if (idx === -1) return;
  const next = (Number(state.bag[idx].qty) || 0) + Number(delta || 0);
  if (next <= 0) {
    state.bag.splice(idx, 1);
  } else {
    state.bag[idx].qty = Math.min(99, next);
  }
  saveState();
  renderHeader();
  refreshBagModal();
}

function estimateCourierQuote(courier, bag, zone, distKm) {
  let rawDelivery = 0;
  let unavailableReason = '';
  let billedKg = bag.chargeableKg;

  if (courier.billingType === 'flat') {
    rawDelivery = courier.flatFee || 0;
  } else if (courier.billingType === 'distance') {
    if (!zone.instantEligible) {
      unavailableReason = state.lang === 'id' ? 'Hanya area Bandung Raya' : 'Bandung Metro only';
    } else if (distKm > courier.maxKm) {
      unavailableReason = state.lang === 'id' ? `Maks jarak ${courier.maxKm} km` : `Max ${courier.maxKm} km`;
    } else if (bag.actualKg > courier.maxKg) {
      unavailableReason = state.lang === 'id' ? `Maks ${courier.maxKg} kg — pilih GoSend Car` : `Max ${courier.maxKg} kg — pick GoSend Car`;
    } else {
      const extraKm = Math.max(0, Math.ceil(distKm - courier.baseKm));
      rawDelivery = courier.baseFare + extraKm * courier.perKmAfter;
    }
  } else if (courier.billingType === 'weight_zone') {
    billedKg = Math.max(courier.minChargeableKg || 1, bag.chargeableKg || 1);
    const rate = (courier.zoneRatesPerKg && courier.zoneRatesPerKg[zone.id]) || 15000;
    rawDelivery = bag.count > 0 ? billedKg * rate : 0;
  }

  return {
    rawDelivery,
    billedKg,
    unavailableReason,
    openNow: isCourierOpenNow(courier)
  };
}

function measureGpsDistance() {
  const isId = state.lang === 'id';
  if (!navigator.geolocation) {
    showToast(isId ? 'GPS browser tidak tersedia — pilih zona manual.' : 'Geolocation unavailable — select a zone manually.', 'error');
    return;
  }
  const btn = document.getElementById('bfh-gps-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = isId ? 'Mengukur jarak...' : 'Measuring...';
  }
  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude } = pos.coords;
      const straight = haversineKm(BFH_CONFIG.SHOP_COORDS.lat, BFH_CONFIG.SHOP_COORDS.lng, latitude, longitude);
      const roadKm = estimateRoadKm(straight);
      state.customDistanceKm = roadKm;
      if (roadKm <= 5) state.zoneId = 'bdg_near';
      else if (roadKm <= 12) state.zoneId = 'bdg_mid';
      else if (roadKm <= 75) state.zoneId = 'bdg_outer';
      else state.zoneId = 'jabodetabek';

      if (roadKm > 75 && getCourierById(state.courierId).group === 'instant') {
        state.courierId = 'jnt_ez';
      }
      saveState();
      showToast(
        isId
          ? `Estimasi jarak jalan: ~${roadKm} km dari Turangga.`
          : `Estimated road distance: ~${roadKm} km from Turangga.`,
        'success'
      );
      refreshBagModal();
    },
    () => {
      showToast(
        isId ? 'Izin lokasi ditolak — silakan pilih zona secara manual.' : 'Location denied — please pick your zone manually.',
        'error'
      );
      if (btn) {
        btn.disabled = false;
        btn.textContent = isId ? '📍 Ukur jarak dari toko (GPS)' : '📍 Measure distance (GPS)';
      }
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
  );
}

/* --------------------------------------------------------------------------
   15. BAG & MULTI-COURIER CHECKOUT MODAL
   -------------------------------------------------------------------------- */
function buildBagModalContent() {
  const isId = state.lang === 'id';
  const totals = calculateTotals();
  const { bag, tier, promo, zone, courier, distKm } = totals;

  if (bag.count === 0) {
    return {
      title: t('bagTitle'),
      body: `
        <div class="bfh-empty">
          <div style="font-size:38px;margin-bottom:8px;">🛍️</div>
          <div class="bfh-h3" style="margin-bottom:4px;">${escapeHtml(t('emptyBag'))}</div>
          <div class="bfh-small" style="margin-bottom:14px;">
            ${isId ? 'Mulai dari botol 280g atau susun hamper custom.' : 'Start with a 280g glass jar or build a custom gift box.'}
          </div>
          <div class="bfh-row-wrap" style="justify-content:center;">
            <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-sm" data-action="bag-go-tab" data-tab="shop">${escapeHtml(t('navShop'))}</button>
            <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="bag-go-tab" data-tab="hampers">${escapeHtml(t('navHampers'))}</button>
          </div>
        </div>
      `,
      foot: ''
    };
  }

  const itemsHtml = state.bag.map(entry => {
    const item = entry.isCustom ? entry : findCatalogItem(entry.id);
    if (!item) return '';
    const title = isId ? (item.nameId || item.nameEn) : (item.nameEn || item.nameId);
    const meta = entry.isCustom && item.contentsSummary
      ? escapeHtml(item.contentsSummary)
      : `${item.weightGrams || 0}g • ${formatRupiah(item.price)}`;
    return `
      <div class="bfh-list-item">
        <div style="min-width:0;flex:1;">
          <div class="bfh-h3">${escapeHtml(title)}</div>
          <div class="bfh-small">${meta}</div>
          <div class="bfh-price" style="font-size:13px;margin-top:2px;">${formatRupiah(item.price * entry.qty)}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
          <div class="bfh-stepper">
            <button type="button" data-action="bag-qty" data-id="${escapeHtml(entry.id)}" data-delta="-1" aria-label="Decrease">−</button>
            <span>${entry.qty}</span>
            <button type="button" data-action="bag-qty" data-id="${escapeHtml(entry.id)}" data-delta="1" aria-label="Increase">+</button>
          </div>
          <button type="button" class="bfh-small" style="border:0;background:none;color:var(--bfh-danger);cursor:pointer;padding:2px 4px;" data-action="bag-remove" data-id="${escapeHtml(entry.id)}">${isId ? 'Hapus' : 'Remove'}</button>
        </div>
      </div>
    `;
  }).join('');

  const courierGroups = [
    { key: 'pickup',  title: isId ? 'Ambil Sendiri' : 'Pickup' },
    { key: 'instant', title: isId ? 'Instan Bandung (Berdasarkan Jarak)' : 'Instant Bandung (Distance-Based)' },
    { key: 'parcel',  title: isId ? 'Ekspedisi Nasional (Aktual vs Volumetrik)' : 'Parcel Couriers (Actual vs Volumetric)' },
    { key: 'cargo',   title: isId ? 'Kargo Besar (≥ 10 kg)' : 'Bulk Cargo (≥ 10 kg)' }
  ];

  const couriersHtml = courierGroups.map(g => {
    const list = COURIER_SERVICES.filter(c => c.group === g.key);
    const rows = list.map(c => {
      const q = estimateCourierQuote(c, bag, zone, distKm);
      const selected = c.id === state.courierId;
      const subsidy = (c.id !== 'pickup' && !q.unavailableReason && totals.freeEligible)
        ? Math.min(q.rawDelivery, BFH_CONFIG.FREE_DELIVERY_CAP)
        : 0;
      const finalFee = Math.max(0, q.rawDelivery - subsidy);
      const billingNote = c.billingType === 'distance'
        ? (zone.instantEligible ? `~${distKm} km` : '')
        : (c.billingType === 'weight_zone' ? `${q.billedKg} kg` : '');

      let priceLabel = '';
      if (q.unavailableReason) {
        priceLabel = `<span class="bfh-small" style="color:var(--bfh-danger);font-weight:700;">${escapeHtml(q.unavailableReason)}</span>`;
      } else if (c.id === 'pickup' || finalFee === 0) {
        priceLabel = `<strong style="color:var(--bfh-primary);font-size:12.5px;">${escapeHtml(t('free'))}</strong>${subsidy > 0 ? `<div class="bfh-small" style="text-decoration:line-through;">${formatRupiah(q.rawDelivery)}</div>` : ''}`;
      } else {
        priceLabel = `<strong style="font-size:12.5px;">${formatRupiah(finalFee)}</strong>${subsidy > 0 ? `<div class="bfh-small" style="text-decoration:line-through;">${formatRupiah(q.rawDelivery)}</div>` : ''}`;
      }

      return `
        <label class="bfh-courier-opt ${selected ? 'selected' : ''} ${q.unavailableReason ? 'disabled' : ''}" data-action="select-courier" data-courier="${escapeHtml(c.id)}">
          <input type="radio" name="bfh-courier" value="${escapeHtml(c.id)}" ${selected ? 'checked' : ''} style="margin-top:3px;accent-color:var(--bfh-primary);">
          <div style="flex:1;min-width:0;">
            <div class="bfh-row" style="align-items:flex-start;">
              <div style="font-size:12.5px;font-weight:750;">${c.icon} ${escapeHtml(c.name)}</div>
              <div style="text-align:right;flex-shrink:0;">${priceLabel}</div>
            </div>
            <div class="bfh-small">${escapeHtml(isId ? c.etaId : c.etaEn)}${billingNote ? ` • ${escapeHtml(billingNote)}` : ''}</div>
            ${!q.openNow ? `<div class="bfh-small" style="color:var(--bfh-accent);font-weight:700;">⏰ ${escapeHtml(t('closedNow'))} (${c.openHourWib}:00–${c.closeHourWib}:00 WIB)</div>` : ''}
            <div class="bfh-small" style="opacity:0.86;">${escapeHtml(isId ? c.noteId : c.noteEn)}</div>
          </div>
        </label>
      `;
    }).join('');
    return `
      <div class="bfh-stack" style="gap:6px;">
        <div class="bfh-small" style="font-weight:800;text-transform:uppercase;letter-spacing:0.05em;">${escapeHtml(g.title)}</div>
        ${rows}
      </div>
    `;
  }).join('');

  const hints = [];
  if (totals.unavailableReason) {
    hints.push(`<div class="bfh-hint bfh-hint-danger">⚠️ ${escapeHtml(totals.unavailableReason)} — ${isId ? 'pilih kurir lain untuk melanjutkan.' : 'please select another courier to continue.'}</div>`);
  }
  if (!totals.openNow && !totals.unavailableReason) {
    hints.push(`<div class="bfh-hint">⏰ ${isId ? `Saat ini di luar jam layanan ${courier.shortName} (${courier.openHourWib}:00–${courier.closeHourWib}:00 WIB). Pesanan tetap bisa dikirim dan dijadwalkan pada jam layanan berikutnya.` : `Currently outside ${courier.shortName} hours (${courier.openHourWib}:00–${courier.closeHourWib}:00 WIB). You can still order now for the next service window.`}</div>`);
  }
  if (totals.suggestCar) {
    hints.push(`<div class="bfh-hint">🚗 ${escapeHtml(t('carSuggested'))}</div>`);
  }
  if (totals.showInsuranceHint) {
    hints.push(`<div class="bfh-hint">🛡️ ${escapeHtml(t('insuranceHint'))}</div>`);
  }

  const body = `
    <div class="bfh-card" style="padding:2px 12px;">${itemsHtml}</div>

    <div class="bfh-small">
      ${isId
        ? `Berat aktual + packing: <strong>${bag.actualKg} kg</strong> • Volumetrik (÷6000): <strong>${bag.volumetricKg} kg</strong> • Tagih kurir: <strong>${bag.chargeableKg} kg</strong>`
        : `Actual + packing: <strong>${bag.actualKg} kg</strong> • Volumetric (÷6000): <strong>${bag.volumetricKg} kg</strong> • Billed: <strong>${bag.chargeableKg} kg</strong>`}
    </div>

    <div class="bfh-card bfh-stack">
      <div>
        <label class="bfh-label" for="bfh-bag-zone">${isId ? 'Zona / Kota Tujuan' : 'Destination Zone / City'}</label>
        <select id="bfh-bag-zone" class="bfh-select">
          ${DELIVERY_ZONES.map(z => `<option value="${escapeHtml(z.id)}" ${z.id === state.zoneId ? 'selected' : ''}>${escapeHtml(isId ? z.labelId : z.labelEn)}</option>`).join('')}
        </select>
      </div>
      <div class="bfh-row-wrap">
        <button type="button" id="bfh-gps-btn" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="measure-gps">
          ${isId ? '📍 Ukur jarak dari toko (GPS)' : '📍 Measure distance (GPS)'}
        </button>
        ${state.customDistanceKm
          ? `<span class="bfh-tag">~${state.customDistanceKm} km</span>
             <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="clear-gps">✕</button>`
          : ''}
      </div>
      <div class="bfh-small">${escapeHtml(t('pickupAddress'))}</div>
    </div>

    <div class="bfh-stack" style="gap:10px;">
      <div class="bfh-h3">${isId ? 'Pilih Kurir Pengiriman' : 'Choose Delivery Method'}</div>
      ${couriersHtml}
    </div>

    ${hints.join('')}

    <form id="bfh-promo-form" class="bfh-card bfh-stack" style="gap:8px;">
      <label class="bfh-label" for="bfh-promo-input" style="margin:0;">${isId ? 'Kode Promo' : 'Promo Code'}</label>
      <div class="bfh-row" style="gap:8px;">
        <input id="bfh-promo-input" class="bfh-input" type="text" value="${escapeHtml(state.promoCode)}" placeholder="${escapeHtml(t('promoPlaceholder'))}" style="text-transform:uppercase;">
        <button type="submit" class="bfh-btn bfh-btn-soft">${escapeHtml(t('applyPromo'))}</button>
        ${state.promoCode ? `<button type="button" class="bfh-btn bfh-btn-danger bfh-btn-sm" data-action="clear-promo">✕</button>` : ''}
      </div>
      ${promo.valid ? `<div class="bfh-small" style="color:var(--bfh-primary);font-weight:700;">✓ ${escapeHtml(promo.code)} — ${escapeHtml(promo.label)}</div>` : ''}
      ${state.promoError ? `<div class="bfh-small" style="color:var(--bfh-danger);font-weight:700;">${escapeHtml(state.promoError)}</div>` : ''}
      ${tier.discountPct > 0 ? `<div class="bfh-small">${tier.icon} ${isId ? 'Diskon tier aktif:' : 'Active tier perk:'} ${tier.discountPct}% (${isId ? tier.nameId : tier.nameEn}) — ${isId ? 'sistem otomatis pilih diskon terbesar (tidak digabung).' : 'auto-applies the best single discount (non-stacking).'}</div>` : ''}
    </form>

    <div class="bfh-card bfh-stack" style="gap:8px;">
      <div class="bfh-h3">${isId ? 'Detail Penerima' : 'Recipient Details'}</div>
      <div>
        <label class="bfh-label" for="bfh-bag-name">${isId ? 'Nama Lengkap' : 'Full Name'} *</label>
        <input id="bfh-bag-name" class="bfh-input" type="text" value="${escapeHtml(state.user.name)}" placeholder="${isId ? 'Contoh: Sam / Budi' : 'e.g., Sam'}">
      </div>
      <div>
        <label class="bfh-label" for="bfh-bag-phone">WhatsApp *</label>
        <input id="bfh-bag-phone" class="bfh-input" type="tel" value="${escapeHtml(state.user.phone)}" placeholder="0812xxxxxxxx">
      </div>
      <div>
        <label class="bfh-label" for="bfh-bag-address">${isId ? 'Alamat Lengkap & Patokan' : 'Full Delivery Address & Landmark'}${courier.id === 'pickup' ? '' : ' *'}</label>
        <textarea id="bfh-bag-address" class="bfh-textarea" rows="2" placeholder="${isId ? 'Nama jalan, no rumah, kecamatan, kota...' : 'Street, house no., district, city...'}">${escapeHtml(state.user.address)}</textarea>
      </div>
      <div>
        <label class="bfh-label" for="bfh-bag-note">${isId ? 'Catatan Pesanan (opsional)' : 'Order Note (optional)'}</label>
        <input id="bfh-bag-note" class="bfh-input" type="text" value="${escapeHtml(state.user.note || '')}" placeholder="${isId ? 'Contoh: titip di satpam / bungkus kado' : 'e.g., leave at reception / gift note'}">
      </div>
    </div>

    <div class="bfh-card bfh-stack" style="gap:6px;background:var(--bfh-primary-soft);">
      <div class="bfh-row"><span class="bfh-small">${escapeHtml(t('subtotal'))}</span><span>${formatRupiah(bag.subtotal)}</span></div>
      ${totals.discountAmount > 0 ? `<div class="bfh-row"><span class="bfh-small">${escapeHtml(t('discount'))} (${totals.appliedDiscountPct}% • ${escapeHtml(totals.discountSource)})</span><span style="color:var(--bfh-primary);font-weight:700;">−${formatRupiah(totals.discountAmount)}</span></div>` : ''}
      <div class="bfh-row"><span class="bfh-small">${escapeHtml(t('delivery'))} (${escapeHtml(courier.shortName)})</span><span>${totals.unavailableReason ? '—' : (totals.rawDelivery === 0 ? escapeHtml(t('free')) : formatRupiah(totals.rawDelivery))}</span></div>
      ${totals.deliverySubsidy > 0 ? `<div class="bfh-row"><span class="bfh-small">${escapeHtml(t('subsidy'))}</span><span style="color:var(--bfh-primary);font-weight:700;">−${formatRupiah(totals.deliverySubsidy)}</span></div>` : ''}
      ${(!totals.freeEligible && courier.id !== 'pickup' && !totals.unavailableReason)
        ? `<div class="bfh-small" style="color:var(--bfh-accent);">
             ${isId
               ? `Tambah ${formatRupiah(Math.max(0, BFH_CONFIG.FREE_DELIVERY_MIN_ORDER - totals.afterDiscount))} lagi untuk subsidi ongkir hingga Rp 25.000.`
               : `Add ${formatRupiah(Math.max(0, BFH_CONFIG.FREE_DELIVERY_MIN_ORDER - totals.afterDiscount))} more to unlock up to Rp 25.000 delivery subsidy.`}
           </div>`
        : ''}
      <hr class="bfh-divider">
      <div class="bfh-row"><strong>${escapeHtml(t('total'))}</strong><strong class="bfh-price" style="font-size:18px;">${formatRupiah(totals.grandTotal)}</strong></div>
      <div class="bfh-small">${escapeHtml(t('estimateBadge'))}</div>
    </div>
  `;

  const foot = `
    <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-block" data-action="place-order" ${totals.unavailableReason ? 'disabled' : ''}>
      ${escapeHtml(t('checkoutBtn'))} — ${formatRupiah(totals.grandTotal)}
    </button>
  `;
  return { title: `${t('bagTitle')} (${bag.count})`, body, foot };
}

function openBagModal() {
  const view = buildBagModalContent();
  openModal(view.title, view.body, view.foot);
}

function refreshBagModal() {
  const host = document.getElementById('bfh-modal-host');
  if (!host || !host.querySelector('.bfh-modal')) return;
  const bodyEl = host.querySelector('.bfh-modal-body');
  const prevScroll = bodyEl ? bodyEl.scrollTop : 0;
  const view = buildBagModalContent();
  const titleEl = host.querySelector('.bfh-modal-head .bfh-h2');
  const footEl = host.querySelector('.bfh-modal-foot');
  if (titleEl) titleEl.textContent = view.title;
  if (bodyEl) {
    bodyEl.innerHTML = view.body;
    bodyEl.scrollTop = prevScroll;
  }
  if (view.foot) {
    if (footEl) footEl.innerHTML = view.foot;
    else {
      const nf = document.createElement('div');
      nf.className = 'bfh-modal-foot';
      nf.innerHTML = view.foot;
      host.querySelector('.bfh-modal').appendChild(nf);
    }
  } else if (footEl) {
    footEl.remove();
  }
}

function syncBagCustomerInputs() {
  const nameEl = document.getElementById('bfh-bag-name');
  const phoneEl = document.getElementById('bfh-bag-phone');
  const addrEl = document.getElementById('bfh-bag-address');
  const noteEl = document.getElementById('bfh-bag-note');
  if (nameEl) state.user.name = nameEl.value;
  if (phoneEl) state.user.phone = phoneEl.value;
  if (addrEl) state.user.address = addrEl.value;
  if (noteEl) state.user.note = noteEl.value;
}
function buildOrderWhatsAppText(order) {
  const lines = [
    `*NEW ORDER — ${BFH_CONFIG.BRAND_NAME}*`,
    `Order ID: ${order.id}`,
    order.scheduledNextWindow ? `Note: Placed outside courier hours — schedule next window` : null,
    ``,
    `*Items:*`,
    ...order.items.map(i => `• ${i.qty}× ${i.title} — ${formatRupiah(i.lineTotal)}`),
    ``,
    `Subtotal: ${formatRupiah(order.subtotal)}`,
    order.discountAmount > 0 ? `Discount (${order.discountPct}% ${order.discountSource}): -${formatRupiah(order.discountAmount)}` : null,
    `Courier: ${order.courierName} (${order.zoneLabel})`,
    `Est. Delivery: ${formatRupiah(order.rawDelivery)}`,
    order.deliverySubsidy > 0 ? `Delivery Subsidy: -${formatRupiah(order.deliverySubsidy)}` : null,
    `*Est. Total: ${formatRupiah(order.grandTotal)}*`,
    `(Final live shipping rate confirmed before dispatch)`,
    ``,
    `*Recipient:*`,
    `Name: ${order.customer.name}`,
    `WA: ${order.customer.phone}`,
    order.courierId === 'pickup' ? `Pickup: ${BFH_CONFIG.SHOP_ADDRESS}` : `Address: ${order.customer.address}`,
    order.customer.note ? `Note: ${order.customer.note}` : null
  ];
  return lines.filter(l => l !== null).join('\n');
}

async function placeOrder() {
  const isId = state.lang === 'id';
  syncBagCustomerInputs();
  const totals = calculateTotals();
  if (totals.bag.count === 0) return;
  if (totals.unavailableReason) {
    showToast(totals.unavailableReason, 'error');
    return;
  }

  const name = String(state.user.name || '').trim();
  const normPhone = normalizeIdPhone(state.user.phone);
  const address = String(state.user.address || '').trim();

  if (name.length < 2) {
    showToast(isId ? 'Mohon isi nama lengkap.' : 'Please enter your name.', 'error');
    document.getElementById('bfh-bag-name')?.focus();
    return;
  }
  if (normPhone.length < 9) {
    showToast(isId ? 'Mohon isi nomor WhatsApp yang valid.' : 'Please enter a valid WhatsApp number.', 'error');
    document.getElementById('bfh-bag-phone')?.focus();
    return;
  }
  if (totals.courier.id !== 'pickup' && address.length < 8) {
    showToast(isId ? 'Mohon isi alamat pengiriman lengkap.' : 'Please enter your full delivery address.', 'error');
    document.getElementById('bfh-bag-address')?.focus();
    return;
  }

  const wib = getWibParts();
  const stamp = wib.dateKey.replace(/-/g, '').slice(2);
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const orderId = `BFH-${stamp}-${rand}`;

  const itemsSnapshot = state.bag.map(entry => {
    const item = entry.isCustom ? entry : findCatalogItem(entry.id);
    return {
      id: entry.id,
      sku: item?.sku || 'BFH-ITEM',
      title: item?.nameEn || entry.id,
      qty: entry.qty,
      unitPrice: item?.price || 0,
      lineTotal: (item?.price || 0) * entry.qty,
      weightGrams: item?.weightGrams || 0
    };
  });
const order = {
    id: orderId,
    createdAt: new Date().toISOString(),
    status: 'pending',
    spendCounted: false,
    items: itemsSnapshot,
    subtotal: totals.bag.subtotal,
    discountPct: totals.appliedDiscountPct,
    discountSource: totals.discountSource,
    discountAmount: totals.discountAmount,
    zoneId: totals.zone.id,
    zoneLabel: totals.zone.labelEn.split('(')[0].trim(),
    courierId: totals.courier.id,
    courierName: totals.courier.name,
    distKm: totals.zone.instantEligible ? totals.distKm : null,
    billedKg: totals.billedKg,
    rawDelivery: totals.rawDelivery,
    deliverySubsidy: totals.deliverySubsidy,
    finalDelivery: totals.finalDelivery,
    grandTotal: totals.grandTotal,
    maxJarGrams: totals.bag.maxJarGrams || 460,
    scheduledNextWindow: !totals.openNow,
    promoCode: totals.promo.valid ? totals.promo.code : '',
    customer: {
      name,
      phone: state.user.phone.trim(),
      phoneNormalized: normPhone,
      email: state.user.email || '',
      address: totals.courier.id === 'pickup' ? BFH_CONFIG.SHOP_ADDRESS : address,
      note: (state.user.note || '').trim()
    },
    synced: false
  };
  state.orders.unshift(order);
  state.bag = [];
  state.promoCode = '';
  state.promoError = '';
  state.user.note = '';
  state.activeBannerNotif = null;
  saveState();

  const waUrl = `https://wa.me/${BFH_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderWhatsAppText(order))}`;
  window.open(waUrl, '_blank', 'noopener');

  state.tab = 'activity';
  renderApp();

  openModal(
    isId ? 'Pesanan Siap Dikonfirmasi!' : 'Order Saved — Ready to Confirm!',
    `
      <div style="text-align:center;">
        <div style="font-size:40px;">🎉</div>
        <div class="bfh-h2" style="margin-top:6px;">${escapeHtml(order.id)}</div>
        <p class="bfh-muted" style="margin:6px 0 0;">
          ${isId
            ? 'Pesanan tersimpan di menu Aktivitas. Kirim pesan WhatsApp yang terbuka agar tim kami mengonfirmasi stok & tarif ongkir aktual.'
            : 'Saved in your Activity tab. Send the pre-filled WhatsApp message so our team can confirm stock & live courier rates.'}
        </p>
      </div>
      <div class="bfh-card bfh-stack" style="gap:4px;">
        <div class="bfh-row"><span class="bfh-small">${isId ? 'Kurir' : 'Courier'}</span><span style="font-size:12.5px;font-weight:700;">${escapeHtml(order.courierName)}</span></div>
        <div class="bfh-row"><span class="bfh-small">${isId ? 'Estimasi Total' : 'Est. Total'}</span><strong class="bfh-price">${formatRupiah(order.grandTotal)}</strong></div>
      </div>
    `,
    `
      <div class="bfh-stack" style="gap:8px;">
        <a class="bfh-btn bfh-btn-primary bfh-btn-block" href="${waUrl}" target="_blank" rel="noopener">
          ${isId ? 'Buka WhatsApp Lagi' : 'Open WhatsApp Again'}
        </a>
        <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-block" data-action="close-modal">
          ${isId ? 'Lihat Aktivitas' : 'View Activity'}
        </button>
      </div>
    `
  );

  // Sync asynchronously to Google Sheets backend
  const res = await apiPost('createOrder', { order });
  if (res.ok) {
    order.synced = true;
    state.lastSyncAt = new Date().toISOString();
    saveState();
    if (state.tab === 'activity') renderApp();
  } else {
    showToast(t('offlineQueued'), 'info');
  }
}

/* --------------------------------------------------------------------------
   16. ACTIVITY TAB & ORDER DETAIL / REORDER / CANCEL / STAFF STATUS
   -------------------------------------------------------------------------- */
function renderStatusLabel(status) {
  const map = {
    pending: state.lang === 'id' ? 'Menunggu Konfirmasi' : 'Pending',
    confirmed: state.lang === 'id' ? 'Dikonfirmasi' : 'Confirmed',
    completed: state.lang === 'id' ? 'Selesai' : 'Completed',
    cancelled: state.lang === 'id' ? 'Dibatalkan' : 'Cancelled'
  };
  return map[status] || status;
}

function updateOrderStatus(orderId, nextStatus) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  const qualifies = nextStatus === 'confirmed' || nextStatus === 'completed';
  if (qualifies && !order.spendCounted) {
    state.user.lifetimeSpend = Math.max(0, Number(state.user.lifetimeSpend || 0) + Number(order.subtotal - order.discountAmount));
    order.spendCounted = true;
  } else if (!qualifies && order.spendCounted) {
    state.user.lifetimeSpend = Math.max(0, Number(state.user.lifetimeSpend || 0) - Number(order.subtotal - order.discountAmount));
    order.spendCounted = false;
  }
  order.status = nextStatus;
  order.updatedAt = new Date().toISOString();
  order.synced = false;
  saveState();
  apiPost('updateOrderStatus', { orderId: order.id, status: nextStatus });
  showToast(`${order.id} → ${renderStatusLabel(nextStatus)}`, 'success');
  renderApp();
  openOrderDetailModal(order.id);
}

function openOrderDetailModal(orderId) {
  const isId = state.lang === 'id';
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  const waUrl = `https://wa.me/${BFH_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderWhatsAppText(order))}`;
  const dt = new Date(order.createdAt).toLocaleString(isId ? 'id-ID' : 'en-GB', { timeZone: BFH_CONFIG.TIMEZONE });

  const staffControls = state.staffUnlocked
    ? `
      <div class="bfh-card bfh-stack" style="gap:8px;background:var(--bfh-accent-soft);">
        <div class="bfh-h3">🔐 ${isId ? 'Kontrol Staf' : 'Staff Controls'}</div>
        <div class="bfh-row-wrap">
          ${['pending', 'confirmed', 'completed', 'cancelled'].map(st => `
            <button type="button" class="bfh-btn bfh-btn-sm ${order.status === st ? 'bfh-btn-primary' : 'bfh-btn-soft'}" data-action="staff-set-status" data-id="${escapeHtml(order.id)}" data-status="${st}">
              ${escapeHtml(renderStatusLabel(st))}
            </button>
          `).join('')}
        </div>
        <div class="bfh-small">${isId ? 'Mengubah ke Dikonfirmasi/Selesai otomatis memperbarui total belanja Baduy Circle.' : 'Marking Confirmed/Completed automatically updates Baduy Circle lifetime spend.'}</div>
      </div>
    `
    : '';

  const body = `
    <div class="bfh-row">
      <span class="bfh-status-pill bfh-status-${escapeHtml(order.status)}">${escapeHtml(renderStatusLabel(order.status))}</span>
      <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="copy-text" data-copy="${escapeHtml(order.id)}">${escapeHtml(order.id)} 📋</button>
    </div>
    <div class="bfh-small">${escapeHtml(dt)} WIB • ${order.synced ? '☁️ Synced' : '📱 Local'}</div>
    ${order.scheduledNextWindow ? `<div class="bfh-hint">⏰ ${isId ? 'Dipesan di luar jam kurir — jadwal pengiriman pada jam layanan berikutnya.' : 'Placed outside courier hours — scheduled for next service window.'}</div>` : ''}
    <div class="bfh-card" style="padding:2px 12px;">
      ${order.items.map(i => `
        <div class="bfh-list-item">
          <div>
            <div class="bfh-h3">${escapeHtml(i.qty)}× ${escapeHtml(i.title)}</div>
            <div class="bfh-small">${formatRupiah(i.unitPrice)} / unit</div>
          </div>
          <strong>${formatRupiah(i.lineTotal)}</strong>
        </div>
      `).join('')}
    </div>
    <div class="bfh-card bfh-stack" style="gap:4px;">
      <div class="bfh-row"><span class="bfh-small">${escapeHtml(t('subtotal'))}</span><span>${formatRupiah(order.subtotal)}</span></div>
      ${order.discountAmount > 0 ? `<div class="bfh-row"><span class="bfh-small">${escapeHtml(t('discount'))} (${order.discountPct}%)</span><span>−${formatRupiah(order.discountAmount)}</span></div>` : ''}
      <div class="bfh-row"><span class="bfh-small">${escapeHtml(order.courierName)}</span><span>${formatRupiah(order.rawDelivery)}</span></div>
      ${order.deliverySubsidy > 0 ? `<div class="bfh-row"><span class="bfh-small">${escapeHtml(t('subsidy'))}</span><span>−${formatRupiah(order.deliverySubsidy)}</span></div>` : ''}
      <hr class="bfh-divider">
      <div class="bfh-row"><strong>${escapeHtml(t('total'))}</strong><strong class="bfh-price">${formatRupiah(order.grandTotal)}</strong></div>
    </div>
    <div class="bfh-card bfh-stack" style="gap:3px;">
      <div class="bfh-h3">${escapeHtml(order.customer.name)} • ${escapeHtml(order.customer.phone)}</div>
      <div class="bfh-small">${escapeHtml(order.customer.address)}</div>
      ${order.customer.note ? `<div class="bfh-small"><em>“${escapeHtml(order.customer.note)}”</em></div>` : ''}
    </div>
    ${staffControls}
  `;

  const foot = `
    <div class="bfh-stack" style="gap:8px;">
      <div class="bfh-row" style="gap:8px;">
        <a class="bfh-btn bfh-btn-primary" style="flex:1;" href="${waUrl}" target="_blank" rel="noopener">WhatsApp</a>
        <button type="button" class="bfh-btn bfh-btn-soft" style="flex:1;" data-action="reorder" data-id="${escapeHtml(order.id)}">${isId ? 'Pesan Lagi' : 'Reorder'}</button>
      </div>
      ${order.status === 'pending' ? `<button type="button" class="bfh-btn bfh-btn-danger bfh-btn-block" data-action="cancel-order" data-id="${escapeHtml(order.id)}">${isId ? 'Batalkan Pesanan' : 'Cancel Order'}</button>` : ''}
    </div>
  `;
  openModal(isId ? 'Detail Pesanan' : 'Order Details', body, foot);
}
function renderActivity() {
  const isId = state.lang === 'id';
  const filter = state.activityFilter || 'all';
  const filters = ['all', 'pending', 'confirmed', 'completed', 'cancelled'];
  const list = state.orders.filter(o => filter === 'all' || o.status === filter);

  return `
    <section class="bfh-row">
      <div>
        <h1 class="bfh-h1" style="margin:0;">${isId ? 'Aktivitas Pesanan' : 'Order Activity'}</h1>
        <div class="bfh-small">${state.orders.length} ${isId ? 'pesanan tersimpan di perangkat ini' : 'order(s) saved on this device'}</div>
      </div>
      <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="sync-now">${state.syncBusy ? '...' : '🔄 Sync'}</button>
    </section>

    <div class="bfh-pills">
      ${filters.map(f => `
        <button type="button" class="bfh-pill ${filter === f ? 'active' : ''}" data-action="set-activity-filter" data-filter="${f}">
          ${escapeHtml(f === 'all' ? t('clearFilters') : renderStatusLabel(f))}
        </button>
      `).join('')}
    </div>

    ${list.length === 0
      ? `<div class="bfh-card bfh-empty">
           <div style="font-size:34px;margin-bottom:6px;">🧾</div>
           <div class="bfh-h3">${isId ? 'Belum ada pesanan di sini.' : 'No orders here yet.'}</div>
           <div class="bfh-small" style="margin:4px 0 12px;">${isId ? 'Pesanan yang kamu konfirmasi akan tampil rapi di sini.' : 'Orders you confirm via WhatsApp appear right here.'}</div>
           <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-sm" data-action="set-tab" data-tab="shop">${isId ? 'Mulai Belanja' : 'Browse Honey'}</button>
         </div>`
      : list.map(o => {
          const dt = new Date(o.createdAt).toLocaleDateString(isId ? 'id-ID' : 'en-GB', { timeZone: BFH_CONFIG.TIMEZONE, day: 'numeric', month: 'short', year: 'numeric' });
          const summary = o.items.map(i => `${i.qty}× ${i.title}`).join(', ');
          return `
            <article class="bfh-card bfh-stack" style="gap:8px;">
              <div class="bfh-row">
                <span class="bfh-status-pill bfh-status-${escapeHtml(o.status)}">${escapeHtml(renderStatusLabel(o.status))}</span>
                <span class="bfh-small">${escapeHtml(dt)}</span>
              </div>
              <div>
                <div class="bfh-h3">${escapeHtml(o.id)} • ${escapeHtml(o.courierName)}</div>
                <div class="bfh-small" style="margin-top:2px;">${escapeHtml(summary)}</div>
              </div>
              <div class="bfh-row">
                <strong class="bfh-price">${formatRupiah(o.grandTotal)}</strong>
                <div class="bfh-row-wrap" style="gap:6px;">
                  <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="reorder" data-id="${escapeHtml(o.id)}">${isId ? 'Pesan Lagi' : 'Reorder'}</button>
                  <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-sm" data-action="open-order" data-id="${escapeHtml(o.id)}">${escapeHtml(t('viewDetails'))}</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}

        ${state.recyclingLogs.length > 0
      ? `<section class="bfh-card bfh-stack" style="gap:4px;">
           <div class="bfh-h3">♻️ ${isId ? 'Riwayat Setor Botol' : 'Recent Jar Returns'}</div>
           ${state.recyclingLogs.slice(0, 5).map(r => `
             <div class="bfh-list-item">
               <span class="bfh-small">${escapeHtml(r.qty)}× ${escapeHtml(r.size)} Glass Jar</span>
               <span class="bfh-tag">+${r.points} pts</span>
             </div>
           `).join('')}
         </section>`
      : ''}
  `;
}

/* --------------------------------------------------------------------------
   17. NOTIFICATION CENTER MODAL & ACCOUNT / SETTINGS / STAFF ACCESS
   -------------------------------------------------------------------------- */
function getNotificationPermissionState() {
  if (typeof Notification === 'undefined') return 'unsupported';
  return Notification.permission;
}

async function enableNotifications() {
  const perm = getNotificationPermissionState();
  if (perm === 'unsupported') {
    state.notifMeta.enabled = false;
    saveState();
    showToast(t('notifUnsupported'), 'info');
    return;
  }
  try {
    const res = perm === 'granted' ? 'granted' : await Notification.requestPermission();
    if (res === 'granted') {
      state.notifMeta.enabled = true;
      state.notifMeta.snoozeUntil = 0;
      saveState();
      showToast(t('notifEnabledToast'), 'success');
      triggerHoneyNotification('morning', true);
    } else {
      state.notifMeta.enabled = false;
      saveState();
      showToast(t('notifBlockedToast'), 'error');
    }
  } catch (_) {
    showToast(t('notifUnsupported'), 'info');
  }
  renderNotifBanner();
  if (state.tab === 'account') renderApp();
}

function openNotificationCenterModal() {
  const isId = state.lang === 'id';
  const perm = getNotificationPermissionState();
  const statusText = perm === 'granted' && state.notifMeta.enabled
    ? (isId ? 'Aktif (pop-up + banner)' : 'Active (browser + in-app)')
    : (perm === 'denied' ? (isId ? 'Diblokir browser (banner aktif)' : 'Browser blocked (in-app active)') : (isId ? 'Banner dalam aplikasi saja' : 'In-app banner only'));

  const hist = (state.notifMeta.history || []).slice(0, 6);
  const body = `
    <div class="bfh-card bfh-stack" style="gap:8px;background:var(--bfh-accent-soft);">
      <div class="bfh-row">
        <div class="bfh-h3">🔔 ${escapeHtml(t('notifTitle'))}</div>
        <span class="bfh-tag">${escapeHtml(statusText)}</span>
      </div>
      <div class="bfh-small">${escapeHtml(t('notifDesc'))}</div>
      <div class="bfh-row-wrap">
        <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-sm" data-action="notif-toggle">
          ${escapeHtml(state.notifMeta.enabled && perm === 'granted' ? t('notifDisable') : t('notifEnable'))}
        </button>
        <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="snooze-notif">${escapeHtml(t('notifSnooze'))}</button>
      </div>
    </div>

    <div class="bfh-card bfh-stack" style="gap:8px;">
      <label class="bfh-label" for="bfh-notif-test-cat" style="margin:0;">${isId ? 'Coba gaya pesan pengingat' : 'Preview reminder vibe'}</label>
      <div class="bfh-row" style="gap:8px;">
        <select id="bfh-notif-test-cat" class="bfh-select">
          <option value="morning">${isId ? 'Pagi (Morning)' : 'Morning Wake-Up'}</option>
          <option value="midday">${isId ? 'Siang/Sore (Midday)' : '3 PM Energy Slump'}</option>
          <option value="evening">${isId ? 'Malam (Evening)' : 'Evening Wind-Down'}</option>
          <option value="reorder">${isId ? 'Cek Toples Habis (Reorder)' : 'Empty Jar Check'}</option>
          <option value="abandoned_bag">${isId ? 'Tas Belum Checkout' : 'Abandoned Bag'}</option>
          <option value="weekend">${isId ? 'Akhir Pekan / Hamper' : 'Weekend Gifting'}</option>
          <option value="promo_nudge">${isId ? 'Kejar Level Member' : 'Loyalty Tier Nudge'}</option>
        </select>
        <button type="button" class="bfh-btn bfh-btn-accent bfh-btn-sm" data-action="notif-preview">${isId ? 'Kirim Contoh' : 'Preview'}</button>
      </div>
      <div class="bfh-small">
        ${isId
          ? 'Tip: agar notifikasi tetap muncul di layar terkunci saat aplikasi ditutup total (termasuk iOS), nanti bisa ditambah layanan Web Push (mis. OneSignal / Firebase).'
          : 'Note: lock-screen push while the app is fully closed (including iOS) requires a Web Push/VAPID backend such as OneSignal or Firebase.'}
      </div>
    </div>

    <div class="bfh-card bfh-stack" style="gap:4px;">
      <div class="bfh-h3">${isId ? 'Riwayat Sapaan Terakhir' : 'Recent Reminders'}</div>
      ${hist.length === 0
        ? `<div class="bfh-small">${isId ? 'Belum ada riwayat — tekan Kirim Contoh di atas!' : 'None yet — tap Preview above!'}</div>`
        : hist.map(h => `
            <div class="bfh-list-item" style="flex-direction:column;gap:2px;">
              <strong style="font-size:12.5px;">${escapeHtml(h.title)}</strong>
              <span class="bfh-small">${escapeHtml(h.body)}</span>
            </div>
          `).join('')}
    </div>
  `;
  openModal(t('notifTitle'), body);
}

function renderAccount() {
  const isId = state.lang === 'id';
  const perm = getNotificationPermissionState();
  const confirmedOrders = state.orders.filter(o => o.status === 'confirmed' || o.status === 'completed');
  const revenue = confirmedOrders.reduce((acc, o) => acc + Number(o.grandTotal || 0), 0);
  const pendingCount = state.orders.filter(o => o.status === 'pending').length;

  return `
    <h1 class="bfh-h1" style="margin:0;">${isId ? 'Akun & Pengaturan' : 'Account & Settings'}</h1>

    <section class="bfh-card bfh-stack">
      <div class="bfh-row">
        <h2 class="bfh-h2">${isId ? 'Profil Pembeli' : 'Customer Profile'}</h2>
        ${state.user.verifiedWa ? `<span class="bfh-tag">✓ WA Verified</span>` : ''}
      </div>
      <form id="bfh-profile-form" class="bfh-stack" style="gap:10px;">
        <div>
          <label class="bfh-label" for="bfh-prof-name">${isId ? 'Nama Lengkap (untuk sapaan & pesanan)' : 'Full Name (for orders & reminders)'}</label>
          <input id="bfh-prof-name" class="bfh-input" type="text" value="${escapeHtml(state.user.name)}" placeholder="e.g., Sam">
        </div>
        <div>
          <label class="bfh-label" for="bfh-prof-email">Email</label>
          <input id="bfh-prof-email" class="bfh-input" type="email" value="${escapeHtml(state.user.email)}" placeholder="name@email.com">
        </div>
        <div>
          <label class="bfh-label" for="bfh-prof-phone">WhatsApp</label>
          <input id="bfh-prof-phone" class="bfh-input" type="tel" value="${escapeHtml(state.user.phone)}" placeholder="0812xxxxxxxx">
        </div>
        <div>
          <label class="bfh-label" for="bfh-prof-address">${isId ? 'Alamat Pengiriman Default' : 'Default Delivery Address'}</label>
          <textarea id="bfh-prof-address" class="bfh-textarea" rows="2">${escapeHtml(state.user.address)}</textarea>
        </div>
        <div class="bfh-row-wrap">
          <button type="submit" class="bfh-btn bfh-btn-primary">${isId ? 'Simpan Profil' : 'Save Profile'}</button>
          <button type="button" class="bfh-btn bfh-btn-soft" data-action="verify-wa">${isId ? 'Verifikasi WA' : 'Verify via WA'}</button>
        </div>
      </form>
    </section>

    <section class="bfh-card bfh-stack" style="gap:8px;">
      <div class="bfh-row">
        <h2 class="bfh-h2">🔔 ${escapeHtml(t('notifTitle'))}</h2>
        <span class="bfh-tag">${perm === 'granted' && state.notifMeta.enabled ? 'ON' : 'IN-APP'}</span>
      </div>
      <div class="bfh-small">${escapeHtml(t('notifDesc'))}</div>
      <div class="bfh-row-wrap">
        <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-sm" data-action="notif-toggle">${escapeHtml(perm === 'granted' && state.notifMeta.enabled ? t('notifDisable') : t('notifEnable'))}</button>
        <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="open-notifs">${escapeHtml(t('notifTest'))}</button>
      </div>
    </section>

    <section class="bfh-card bfh-stack" style="gap:10px;">
      <h2 class="bfh-h2">${isId ? 'Preferensi & Data' : 'Preferences & Sync'}</h2>
      <div class="bfh-row">
        <span class="bfh-small">${isId ? 'Bahasa' : 'Language'}</span>
        <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="toggle-lang">${state.lang === 'id' ? '🇮🇩 Bahasa Indonesia' : '🇬🇧 English'}</button>
      </div>
      <div class="bfh-row">
        <span class="bfh-small">${isId ? 'Tampilan' : 'Appearance'}</span>
        <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="toggle-theme">${state.theme === 'dark' ? '🌙 Dark' : '☀️ Light'}</button>
      </div>
      <div class="bfh-row">
        <div>
          <div class="bfh-small">Google Sheets Sync</div>
          <div class="bfh-small">${state.lastSyncAt ? escapeHtml(new Date(state.lastSyncAt).toLocaleString(isId ? 'id-ID' : 'en-GB', { timeZone: BFH_CONFIG.TIMEZONE })) : (isId ? 'Belum pernah sinkron' : 'Not synced yet')}</div>
        </div>
        <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="sync-now">${state.syncBusy ? '...' : '🔄 Sync'}</button>
      </div>
      <div class="bfh-row-wrap">
        <a class="bfh-btn bfh-btn-soft bfh-btn-sm" href="${escapeHtml(BFH_CONFIG.LINKTREE_URL)}" target="_blank" rel="noopener">Linktree ↗</a>
        <a class="bfh-btn bfh-btn-soft bfh-btn-sm" href="https://wa.me/${BFH_CONFIG.WHATSAPP_NUMBER}" target="_blank" rel="noopener">WhatsApp Shop ↗</a>
        <button type="button" class="bfh-btn bfh-btn-danger bfh-btn-sm" data-action="reset-local">${isId ? 'Reset Data Lokal' : 'Clear Local Data'}</button>
      </div>
    </section>

    <section class="bfh-card bfh-stack" style="gap:10px;">
      <h2 class="bfh-h2">🔐 ${isId ? 'Akses Staf Toko' : 'Staff Access'}</h2>
      ${!state.staffUnlocked
        ? `<form id="bfh-staff-pin-form" class="bfh-row" style="gap:8px;">
             <input id="bfh-staff-pin" class="bfh-input" type="password" inputmode="numeric" maxlength="6" placeholder="${isId ? 'Masukkan 4-digit PIN staf' : 'Enter 4-digit staff PIN'}">
             <button type="submit" class="bfh-btn bfh-btn-soft">${isId ? 'Buka' : 'Unlock'}</button>
           </form>
           <div class="bfh-small">${isId ? 'Catatan: PIN di app.js hanya pengunci ringan; pindahkan validasi ke Apps Script untuk keamanan penuh.' : 'Note: Client-side PIN is convenience locking only; move admin checks to Apps Script for full security.'}</div>`
        : `<div class="bfh-row-wrap">
             <span class="bfh-tag">Pending: ${pendingCount}</span>
             <span class="bfh-tag">Confirmed/Done: ${confirmedOrders.length}</span>
             <span class="bfh-tag bfh-tag-amber">${formatRupiah(revenue)}</span>
           </div>
           <div class="bfh-row-wrap">
             <button type="button" class="bfh-btn bfh-btn-primary bfh-btn-sm" data-action="set-tab" data-tab="activity">${isId ? 'Kelola Status Pesanan' : 'Manage Orders'}</button>
             <button type="button" class="bfh-btn bfh-btn-soft bfh-btn-sm" data-action="export-orders">${isId ? 'Salin JSON' : 'Copy Orders JSON'}</button>
             <button type="button" class="bfh-btn bfh-btn-danger bfh-btn-sm" data-action="staff-lock">${isId ? 'Kunci' : 'Lock'}</button>
           </div>`}
    </section>

    <div class="bfh-small" style="text-align:center;opacity:0.75;">
      ${escapeHtml(BFH_CONFIG.BRAND_NAME)} • v${BFH_CONFIG.APP_VERSION}<br>
      ${escapeHtml(BFH_CONFIG.SHOP_ADDRESS)}
    </div>
  `;
}

/* --------------------------------------------------------------------------
   18. GOOGLE SHEETS SYNC
   -------------------------------------------------------------------------- */
async function syncWithServer(manual = false) {
  if (state.syncBusy) return;
  state.syncBusy = true;
  if (manual && (state.tab === 'activity' || state.tab === 'account')) renderApp();

  const unsyncedOrders = state.orders.filter(o => !o.synced);
  const res = await apiPost('syncAll', {
    user: {
      name: state.user.name,
      email: state.user.email,
      phone: state.user.phone,
      address: state.user.address,
      lifetimeSpend: state.user.lifetimeSpend,
      bottlesReturned: state.user.bottlesReturned,
      points: state.user.points
    },
    orders: unsyncedOrders,
    recyclingLogs: state.recyclingLogs.filter(r => !r.synced)
  });

  state.syncBusy = false;
  if (res.ok) {
    unsyncedOrders.forEach(o => { o.synced = true; });
    state.recyclingLogs.forEach(r => { r.synced = true; });
    state.lastSyncAt = new Date().toISOString();
    saveState();
    if (manual) showToast(state.lang === 'id' ? 'Sinkronisasi berhasil!' : 'Synced successfully!', 'success');
  } else if (manual) {
    showToast(t('offlineQueued'), 'info');
  }
  if (state.tab === 'activity' || state.tab === 'account') renderApp();
}
/* --------------------------------------------------------------------------
   19. MASTER RENDERER, EVENT DELEGATION & BOOTSTRAP
   -------------------------------------------------------------------------- */
function renderApp() {
  ensureAppShell();
  renderHeader();
  renderNotifBanner();
  const main = document.getElementById('bfh-main');
  if (main) {
    if (state.tab === 'hampers') main.innerHTML = renderHampers();
    else if (state.tab === 'club') main.innerHTML = renderClub();
    else if (state.tab === 'activity') main.innerHTML = renderActivity();
    else if (state.tab === 'account') main.innerHTML = renderAccount();
    else main.innerHTML = renderShop();
  }
  renderBottomNav();
}

function updateCorpQuoteDom() {
  const q = getCorpQuoteTotals();
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('bfh-cq-a', String(q.aQty));
  set('bfh-cq-b', String(q.bQty));
  set('bfh-cq-units', String(q.units));
  set('bfh-cq-raw', formatRupiah(q.raw));
  set('bfh-cq-pct', String(q.volDiscPct));
  set('bfh-cq-disc', `-${formatRupiah(q.discAmt)}`);
  set('bfh-cq-total', formatRupiah(q.total));
}

function syncCorpQuoteInputs() {
  const comp = document.getElementById('bfh-cq-company');
  const cont = document.getElementById('bfh-cq-contact');
  const city = document.getElementById('bfh-cq-city');
  if (comp) state.corpQuote.company = comp.value;
  if (cont) state.corpQuote.contact = cont.value;
  if (city) state.corpQuote.deliveryCity = city.value;
}

function bindEvents() {
  if (window.__bfhEventsBound) return;
  window.__bfhEventsBound = true;

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'close-modal-backdrop') {
      if (e.target === el) closeModal();
      return;
    }
    if (action === 'close-modal') { closeModal(); return; }
    if (action === 'toggle-lang') {
      state.lang = state.lang === 'id' ? 'en' : 'id';
      saveState();
      renderApp();
      return;
    }
    if (action === 'toggle-theme') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      saveState();
      renderHeader();
      return;
    }
    if (action === 'set-tab') {
      state.tab = el.dataset.tab || 'shop';
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (action === 'bag-go-tab') {
      closeModal();
      state.tab = el.dataset.tab || 'shop';
      renderApp();
      return;
    }
if (action === 'open-bag') { openBagModal(); return; }
    if (action === 'open-notifs') { openNotificationCenterModal(); return; }
    if (action === 'open-product') { openProductModal(el.dataset.id); return; }
    if (action === 'open-hamper') { openHamperModal(el.dataset.id); return; }
    if (action === 'open-purity') { openPurityHalalModal(); return; }
    if (action === 'open-custom-box') { openCustomBoxModal(); return; }
    if (action === 'open-corp-quote') { openCorporateQuoteModal(); return; }
    if (action === 'open-order') { openOrderDetailModal(el.dataset.id); return; }
    if (action === 'copy-text') { copyText(el.dataset.copy || ''); return; }
    if (action === 'add-item') { addItemToBag(el.dataset.id, Number(el.dataset.qty || 1)); return; }

    if (action === 'modal-qty-dec' || action === 'modal-qty-inc') {
      modalQtyState = Math.min(99, Math.max(1, modalQtyState + (action === 'modal-qty-inc' ? 1 : -1)));
      const qEl = document.getElementById('bfh-modal-qty');
      const totEl = document.getElementById('bfh-modal-total');
      if (qEl) qEl.textContent = String(modalQtyState);
      if (totEl) {
        const unit = Number(totEl.dataset.unitPrice || 0);
        totEl.textContent = formatRupiah(unit * modalQtyState);
      }
      return;
    }
    if (action === 'modal-add-item') {
      addItemToBag(el.dataset.id, modalQtyState);
      closeModal();
      return;
    }
    if (action === 'set-filter') {
      state.shopFilter = el.dataset.filter || 'all';
      document.querySelectorAll('.bfh-pill[data-action="set-filter"]').forEach(p => {
        p.classList.toggle('active', p.dataset.filter === state.shopFilter);
      });
      updateProductGridOnly();
      return;
    }
    if (action === 'set-activity-filter') {
      state.activityFilter = el.dataset.filter || 'all';
      renderApp();
      return;
    }
    if (action === 'bag-qty') {
      syncBagCustomerInputs();
      updateBagQty(el.dataset.id, Number(el.dataset.delta || 0));
      return;
    }
    if (action === 'bag-remove') {
      syncBagCustomerInputs();
      updateBagQty(el.dataset.id, -9999);
      return;
    }
    if (action === 'select-courier') {
      syncBagCustomerInputs();
      state.courierId = el.dataset.courier || state.courierId;
      saveState();
      refreshBagModal();
      return;
    }
    if (action === 'measure-gps') { syncBagCustomerInputs(); measureGpsDistance(); return; }
    if (action === 'clear-gps') {
      syncBagCustomerInputs();
      state.customDistanceKm = null;
      saveState();
      refreshBagModal();
      return;
    }
    if (action === 'clear-promo') {
      syncBagCustomerInputs();
      state.promoCode = '';
      state.promoError = '';
      saveState();
      refreshBagModal();
      return;
    }
    if (action === 'place-order') { placeOrder(); return; }

    if (action === 'custom-box-step') {
      const id = el.dataset.id;
      const delta = Number(el.dataset.delta || 0);
      const found = state.customBox.items.find(x => x.id === id);
      let next = (found ? found.qty : 0) + delta;
      next = Math.min(20, Math.max(0, next));
      if (next === 0) {
        state.customBox.items = state.customBox.items.filter(x => x.id !== id);
      } else if (found) {
        found.qty = next;
      } else {
        state.customBox.items.push({ id, qty: next });
      }
      const qEl = document.getElementById(`bfh-cbox-qty-${id}`);
      if (qEl) qEl.textContent = String(next);
      const s = getCustomBoxSummary();
      const totEl = document.getElementById('bfh-cbox-total');
      const btn = document.getElementById('bfh-cbox-add-btn');
      if (totEl) totEl.textContent = formatRupiah(s.totalPrice);
      if (btn) btn.disabled = s.totalQty === 0;
      return;
    }
    if (action === 'custom-box-add') {
      const noteEl = document.getElementById('bfh-cbox-note');
      if (noteEl) state.customBox.note = noteEl.value.trim();
      const s = getCustomBoxSummary();
      if (s.totalQty === 0) return;
      const summaryParts = state.customBox.items.map(entry => {
        const p = PRODUCTS.find(x => x.id === entry.id);
        return `${entry.qty}× ${p ? p.weightGrams + 'g ' + (p.category === 'black' ? 'Black' : 'Red') : entry.id}`;
      });
      state.bag.push({
        id: `custom-${Date.now()}`,
        sku: 'BFH-CUST-BOX',
        isCustom: true,
        packaging: 'glass',
        qty: 1,
        price: s.totalPrice,
        weightGrams: s.totalGrams,
        dimsCm: { l: 30, w: 24, h: 13 },
        nameEn: 'Custom Gift Box',
        nameId: 'Kotak Hadiah Kustom',
        contentsSummary: summaryParts.join(', ') + (state.customBox.note ? ` • "${state.customBox.note}"` : '')
      });
      state.customBox = { items: [], note: '' };
      saveState();
      renderHeader();
      closeModal();
      showToast(t('addedToBag'), 'success');
      return;
    }
    if (action === 'corp-quote-step') {
      const field = el.dataset.field;
      const delta = Number(el.dataset.delta || 0);
      if (field === 'hamperA' || field === 'hamperB') {
        state.corpQuote[field] = Math.min(1000, Math.max(0, (Number(state.corpQuote[field]) || 0) + delta));
        updateCorpQuoteDom();
      }
      return;
    }
    if (action === 'corp-quote-copy') { syncCorpQuoteInputs(); copyText(buildCorpQuoteText()); return; }
    if (action === 'corp-quote-wa') {
      syncCorpQuoteInputs();
      const url = `https://wa.me/${BFH_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(buildCorpQuoteText())}`;
      window.open(url, '_blank', 'noopener');
      return;
    }
    if (action === 'reorder') {
      const order = state.orders.find(o => o.id === el.dataset.id);
      if (!order) return;
      let added = 0;
      order.items.forEach(i => {
        if (findCatalogItem(i.id)) {
          addItemToBag(i.id, i.qty);
          added++;
        }
      });
      closeModal();
      if (added > 0) openBagModal();
      else showToast(state.lang === 'id' ? 'Item kustom — silakan susun ulang di menu Hamper.' : 'Custom box — please rebuild in Hampers.', 'info');
      return;
    }
    if (action === 'cancel-order') {
      const msg = state.lang === 'id' ? 'Batalkan pesanan ini?' : 'Cancel this pending order?';
      if (window.confirm(msg)) updateOrderStatus(el.dataset.id, 'cancelled');
      return;
    }
    if (action === 'staff-set-status') {
      if (!state.staffUnlocked) return;
      updateOrderStatus(el.dataset.id, el.dataset.status);
      return;
    }
    if (action === 'staff-lock') {
      state.staffUnlocked = false;
      saveState();
      renderApp();
      return;
    }
    if (action === 'export-orders') {
      copyText(JSON.stringify(state.orders, null, 2));
      return;
    }
    if (action === 'sync-now') { syncWithServer(true); return; }
    if (action === 'verify-wa') {
      const phone = state.user.phone || '';
      const text = `Hi Baduy Forest Honey, verifying my WhatsApp for Baduy Circle (${state.user.name || 'Member'} ${phone}).`;
      window.open(`https://wa.me/${BFH_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      state.user.verifiedWa = true;
      saveState();
      if (state.tab === 'account') renderApp();
      return;
    }
    if (action === 'notif-toggle') {
      if (state.notifMeta.enabled && getNotificationPermissionState() === 'granted') {
        state.notifMeta.enabled = false;
        saveState();
        showToast(state.lang === 'id' ? 'Pengingat pop-up dijeda.' : 'Browser pop-ups paused.', 'info');
        if (state.tab === 'account') renderApp();
        if (document.getElementById('bfh-notif-test-cat')) openNotificationCenterModal();
      } else {
        enableNotifications().then(() => {
          if (document.getElementById('bfh-notif-test-cat')) openNotificationCenterModal();
        });
      }
      return;
    }
    if (action === 'notif-preview') {
      const cat = document.getElementById('bfh-notif-test-cat')?.value || 'morning';
      triggerHoneyNotification(cat, true);
      renderNotifBanner();
      closeModal();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (action === 'notif-cta') {
      const cat = el.dataset.category;
      state.activeBannerNotif = null;
      renderNotifBanner();
      if (cat === 'abandoned_bag') openBagModal();
      else if (cat === 'weekend') { state.tab = 'hampers'; renderApp(); }
      else { state.tab = 'shop'; renderApp(); }
      return;
        }

    if (action === 'snooze-notif') {
      state.notifMeta.snoozeUntil = Date.now() + BFH_CONFIG.NOTIF_SNOOZE_DAYS * 86400000;
      state.activeBannerNotif = null;
      saveState();
      renderNotifBanner();
      showToast(state.lang === 'id' ? `Oke, pengingat istirahat ${BFH_CONFIG.NOTIF_SNOOZE_DAYS} hari.` : `Snoozed for ${BFH_CONFIG.NOTIF_SNOOZE_DAYS} days.`, 'info');
      return;
    }
    if (action === 'dismiss-notif') {
      state.activeBannerNotif = null;
      renderNotifBanner();
      return;
    }
    if (action === 'reset-local') {
      const msg = state.lang === 'id'
        ? 'Hapus seluruh riwayat pesanan, tas, dan profil lokal di perangkat ini?'
        : 'Clear all local orders, bag items, and profile data on this device?';
      if (!window.confirm(msg)) return;
      Object.values(BFH_CONFIG.STORAGE_KEYS).forEach(k => safeStorage.remove(k));
      window.location.reload();
    }
  });

  document.addEventListener('input', e => {
    const id = e.target.id;
    if (id === 'bfh-search-input') {
      state.searchQuery = e.target.value;
      updateProductGridOnly();
    } else if (id === 'bfh-cbox-note') {
      state.customBox.note = e.target.value;
    } else if (id === 'bfh-cq-company' || id === 'bfh-cq-contact' || id === 'bfh-cq-city') {
      syncCorpQuoteInputs();
    } else if (id === 'bfh-bag-name' || id === 'bfh-bag-phone' || id === 'bfh-bag-address' || id === 'bfh-bag-note') {
      syncBagCustomerInputs();
      saveState();
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'bfh-bag-zone') {
      syncBagCustomerInputs();
      state.zoneId = e.target.value;
      state.customDistanceKm = null;
      const zone = DELIVERY_ZONES.find(z => z.id === state.zoneId);
      if (zone && !zone.instantEligible && getCourierById(state.courierId).group === 'instant') {
        state.courierId = 'jnt_ez';
      }
      saveState();
      refreshBagModal();
    }
  });

  document.addEventListener('submit', e => {
    const id = e.target.id;
    if (id === 'bfh-promo-form') {
      e.preventDefault();
      syncBagCustomerInputs();
      const raw = document.getElementById('bfh-promo-input')?.value || '';
      const code = raw.trim().toUpperCase();
      const bag = getBagSummary();
      const check = getPromoEvaluation(code, bag.subtotal);
      if (!code) {
        state.promoCode = '';
        state.promoError = '';
      } else if (check.valid) {
        state.promoCode = code;
        state.promoError = '';
        showToast(t('promoApplied'), 'success');
      } else {
        state.promoCode = code;
        state.promoError = t('promoInvalid');
        showToast(t('promoInvalid'), 'error');
      }
      saveState();
      refreshBagModal();
      return;
    }
    if (id === 'bfh-recycle-form') {
      e.preventDefault();
      const size = document.getElementById('bfh-recycle-size')?.value || '280g';
      const qty = Math.min(50, Math.max(1, Math.floor(Number(document.getElementById('bfh-recycle-qty')?.value || 1))));
      const points = qty * 10;
      const log = { id: `REC-${Date.now()}`, createdAt: new Date().toISOString(), size, qty, points, synced: false };
      state.recyclingLogs.unshift(log);
      state.user.bottlesReturned = Number(state.user.bottlesReturned || 0) + qty;
      state.user.points = Number(state.user.points || 0) + points;
      saveState();
      apiPost('logRecycling', { log, user: { name: state.user.name, phone: state.user.phone } });
      showToast(state.lang === 'id' ? `+${points} poin dicatat!` : `+${points} green points logged!`, 'success');
      renderApp();
      return;
    }
    if (id === 'bfh-profile-form') {
      e.preventDefault();
      state.user.name = (document.getElementById('bfh-prof-name')?.value || '').trim();
      state.user.email = (document.getElementById('bfh-prof-email')?.value || '').trim();
      state.user.phone = (document.getElementById('bfh-prof-phone')?.value || '').trim();
      state.user.address = (document.getElementById('bfh-prof-address')?.value || '').trim();
      saveState();
      showToast(t('saveSuccess'), 'success');
      renderApp();
      return;
    }
    if (id === 'bfh-staff-pin-form') {
      e.preventDefault();
      const entered = (document.getElementById('bfh-staff-pin')?.value || '').trim();
      if (entered === BFH_CONFIG.SELLER_PIN) {
        state.staffUnlocked = true;
        saveState();
        showToast(state.lang === 'id' ? 'Akses staf terbuka.' : 'Staff access unlocked.', 'success');
        renderApp();
      } else {
        showToast(state.lang === 'id' ? 'PIN salah.' : 'Incorrect PIN.', 'error');
      }
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
        }

function initApp() {
  loadState();
  injectStyles();
  ensureAppShell();
  bindEvents();
  renderApp();

  // Gentle daily witty reminder inside app (respects quiet hours 21:00–07:00 WIB & 1/day cap)
  setTimeout(() => {
    if (canShowPoliteNotification(false)) {
      triggerHoneyNotification(null, false);
      renderNotifBanner();
    }
  }, 1500);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}


