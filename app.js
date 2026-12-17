/* =========================================================
 * Baduy Forest Honey — v15 Upgrade (Part 1 of 3: Core)
 * File: bf-v15-core.js
 * ========================================================= */
(function (global) {
  'use strict';

  var CONFIG = {
    version: '15.0',
    appLabel: '2.7',
    brandName: 'Baduy Forest Honey',
    whatsappNumber: '6281321615334',       // Official store WA (no + or spaces)
    pickupLabel: 'Hegarmanah / Cidadap, Bandung',
    freeDeliverySubsidyCap: 20000,         // Margin protection cap (IDR)
    freeDeliveryMinOrder: 500000,          // Min spend for Tier 2+ subsidy
    sellerPin: '2026',                     // CHANGE THIS 4-digit PIN before publishing!
    sheetWebhookUrl: '',                   // Optional: paste your Apps Script URL here for v15 sync/promo check
    packagingWeightGrams: 180,             // Illustrative box + bubble wrap default (weigh 1 packed parcel to fine-tune)
    defaultBoxCm: { l: 20, w: 15, h: 12 }, // Illustrative box dimensions for volumetric calc (cm)
    itemWeightsGrams: {
      // Net honey + glass jar gross estimates (update after weighing on kitchen scale)
      '140g': 310,
      '280g': 540,
      '460g': 820,
      '900g': 1420,
      'single': 750,
      'duo': 1550,
      'feast': 2900,
      'default': 550
    },
    tiers: [
      { id: 'rimba', pct: 10, minSpend: 0, en: 'Rimba Starter', idName: 'Rimba Starter' },
      { id: 'guardian', pct: 15, minSpend: 500000, en: 'Forest Guardian', idName: 'Penjaga Hutan' },
      { id: 'patron', pct: 20, minSpend: 1500000, en: 'Royal Patron', idName: 'Pelindung Utama' }
    ],
    // Encoded promo keys (charCode + 7) so codes are NOT shown in plain text on screen.
    // Note: For unbreakable secrecy later, validate via Google Apps Script sheetWebhookUrl.
    encodedPromos: [
      { k: '73,72,75,92,96,77,79,56,55', pct: 10, freeCap: 0, tier: 'rimba' },
      { k: '89,76,75,73,83,72,74,82,56,60', pct: 15, freeCap: 20000, tier: 'guardian' },
      { k: '89,92,73,77,79,57,55', pct: 20, freeCap: 20000, tier: 'patron' }
    ],
    storageKey: 'bfh_v15_state'
  };

  /* ---------- Safe HTML & Formatting ---------- */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRp(num) {
    var n = Math.round(Number(num) || 0);
    return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function firstName(fullName) {
    var clean = String(fullName || '').trim();
    if (!clean) return getLang() === 'id' ? 'Teman' : 'Friend';
    return clean.split(/\s+/)[0].replace(/[^a-zA-Z0-9\u00C0-\u024F'-]/g, '') || clean.split(/\s+/)[0];
  }

  function encodePromo(input) {
    return String(input || '').trim().toUpperCase().split('').map(function (c) {
      return c.charCodeAt(0) + 7;
    }).join(',');
  }

  function matchPromo(rawCode) {
    var encoded = encodePromo(rawCode);
    for (var i = 0; i < CONFIG.encodedPromos.length; i++) {
      if (CONFIG.encodedPromos[i].k === encoded) return CONFIG.encodedPromos[i];
    }
    return null;
  }

  /* ---------- 2026 Indonesian Courier & Weight Calculator ---------- */
  function calcVolumetricGrams(l, w, h) {
    var L = Number(l) || CONFIG.defaultBoxCm.l;
    var W = Number(w) || CONFIG.defaultBoxCm.w;
    var H = Number(h) || CONFIG.defaultBoxCm.h;
    return Math.round(((L * W * H) / 6000) * 1000);
  }

  function billableKg(actualGrams, courierKey) {
    var tol = 300; // KiriminAja Apr 2026 baseline rounding tolerance above 1,000 g
    if (courierKey === 'jnt') tol = 304;
    else if (courierKey === 'sicepat') tol = 309;
    else if (courierKey === 'anteraja') tol = 300;
    else if (courierKey === 'ninja') tol = 290;
    var g = Math.max(0, Number(actualGrams) || 0);
    if (g <= 1000 + tol) return 1;
    return 1 + Math.ceil((g - (1000 + tol)) / 1000);
  }

  function estimateWeightFromText(itemsText) {
    var txt = String(itemsText || '').toLowerCase();
    if (!txt) return CONFIG.packagingWeightGrams + CONFIG.itemWeightsGrams.default;
    var parts = txt.split(/[,;\n]+/);
    var total = CONFIG.packagingWeightGrams;
    var matchedAny = false;
    parts.forEach(function (part) {
      var qMatch = part.match(/[x×]\s*(\d+)|(\d+)\s*[x×]/i);
      var qty = qMatch ? parseInt(qMatch[1] || qMatch[2], 10) : 1;
      var w = CONFIG.itemWeightsGrams.default;
      if (part.indexOf('900') >= 0) w = CONFIG.itemWeightsGrams['900g'];
      else if (part.indexOf('460') >= 0) w = CONFIG.itemWeightsGrams['460g'];
      else if (part.indexOf('280') >= 0) w = CONFIG.itemWeightsGrams['280g'];
      else if (part.indexOf('140') >= 0) w = CONFIG.itemWeightsGrams['140g'];
      else if (part.indexOf('feast') >= 0) w = CONFIG.itemWeightsGrams.feast;
      else if (part.indexOf('duo') >= 0) w = CONFIG.itemWeightsGrams.duo;
      else if (part.indexOf('single') >= 0 || part.indexOf('box') >= 0) w = CONFIG.itemWeightsGrams.single;
      total += w * Math.max(1, qty);
      matchedAny = true;
    });
    return matchedAny ? total : CONFIG.packagingWeightGrams + CONFIG.itemWeightsGrams.default;
  }

  function getShippingQuoteSummary(actualGrams, dims, courierKey) {
    var d = dims || CONFIG.defaultBoxCm;
    var volG = calcVolumetricGrams(d.l, d.w, d.h);
    var chargeG = Math.max(actualGrams, volG);
    return {
      actualGrams: Math.round(actualGrams),
      volumetricGrams: volG,
      chargedBaseGrams: chargeG,
      billedKg: billableKg(chargeG, courierKey || 'jne'),
      goSendNote: {
        en: 'GoSend bills by distance (km), not weight. Bandung offers GoSend MURAAAH (from Rp 7.000) & GoSend CEPAAAT (~1 hr). Final fee checked on Gojek before payment.',
        id: 'GoSend dihitung per jarak (km), bukan berat. Bandung tersedia GoSend MURAAAH (mulai Rp 7.000) & GoSend CEPAAAT (~1 jam). Ongkir pasti dicek di Gojek sebelum bayar.'
      }
    };
  }

  /* ---------- Full Bilingual Dictionary (EN / ID) ---------- */
  var I18N = {
    en: {
      account: 'Account',
      activity: 'Activity',
      helpCenter: 'Help Center',
      settings: 'Settings',
      edit: 'Edit',
      ongoing: 'Ongoing',
      history: 'History',
      draft: 'Draft',
      all: 'All',
      gosend: 'GoSend',
      courier: 'Regular Courier',
      status: 'Status',
      allStatus: 'All Status',
      savingsBar: 'Savings & Total Spend',
      ordersLabel: 'Orders',
      savedLabel: 'Promo Saved',
      spendLabel: 'Total Spend',
      noOngoing: 'No active orders right now.',
      noHistory: 'Your completed and canceled orders will appear here.',
      noDraft: 'No saved draft hampers yet. Build one in Hampers or Bag!',
      tagStore: 'Online store order',
      tagHamper: 'Gift hamper',
      tagDraft: 'Saved draft',
      deliveryForYou: 'Baduy Forest Honey order',
      stReceived: 'Order received',
      stConfirmed: 'Fee & payment confirmed',
      stPacking: 'Packing fresh jars',
      stOtw: 'On the way (OTW)',
      stDelivered: 'Package delivered',
      stCanceled: 'Order canceled',
      trackLive: 'Track Live on Map',
      askStatus: 'Order Help',
      reorder: 'Reorder',
      cancelBtn: 'Cancel Order',
      cancelTitle: 'Cancel This Order?',
      cancelWarn: 'Only orders not yet dispatched can be canceled. Canceled orders do not count toward spend or loyalty tiers.',
      cancelReasons: ['Change of mind', 'Wrong address or courier', 'Want to change jar size/items', 'Shipping fee too high for location', 'Ordered by mistake'],
      confirmCancel: 'Confirm Cancel',
      keepOrder: 'Keep Order',
      shippingBannerTitle: 'Exact Shipping Confirmed Before Payment',
      shippingBannerBody: 'No surprise charges! GoSend charges per km and JNE/J&T/SiCepat/SPX charge max(actual vs volumetric L×W×H÷6000) rounded past ~1.3 kg. Send your order and we will share the exact fee from Bandung before you pay.',
      freeCapNote: 'Free Delivery Subsidy covers up to Rp 20.000 on qualifying tiers/orders.',
      weightEstLabel: 'Est. packed weight',
      billedAsLabel: 'Courier billing tier',
      calcWeightBtn: 'Check Parcel Weight',
      tierActive: '✓ Active',
      tierUnlocked: '✓ Unlocked',
      tierLockedSpend: 'Unlocks at {amt} spend or private code',
      tierLockedMember: 'Join Apiary Club to unlock',
      promoTitle: 'Private Member Code',
      promoPlaceholder: 'Enter code you already have',
      promoApply: 'Apply',
      promoInvalid: 'Code not recognized. Check spelling and try again.',
      promoOk: 'Nice! Private benefit ({pct}% off) verified.',
      phoneTitle: 'WhatsApp Phone Verification',
      phoneVerifyBtn: 'Verify via WhatsApp (Rp 0)',
      phoneVerified: 'Verified',
      phonePending: 'Awaiting Confirmation',
      phoneUnverified: 'Not Verified',
      googleVerifiedTitle: 'Verified Google Account',
      langTitle: 'Language',
      themeTitle: 'Appearance',
      themeDark: 'Dark Forest',
      themeLight: 'Light Comfort',
      syncTitle: 'Cloud Sync & Restore',
      syncNow: 'Sync Now',
      syncedAt: 'Last synced',
      notSynced: 'Stored safely on this device',
      notifTitle: 'Honey Reminders (Funny & Free)',
      notifEnable: 'Daily Honey Nudges',
      notifTime: 'Favorite Reminder Time',
      notifTest: 'Preview Funny Notification',
      notifAlarm: 'Add Daily Phone Alarm (.ics)',
      notifNote: 'Native reminders ring while the app/tab is open. Tap "Add Daily Phone Alarm" for a 100% free lock-screen reminder on Android & iPhone even when closed!',
      notifTimes: { morning: 'Morning (07:30)', afternoon: 'Afternoon Slump (15:00)', evening: 'Evening Tea (19:30)', random: 'Surprise Me' },
      sellerTools: 'Seller Tools (PIN)',
      sellerPinPrompt: 'Enter 4-digit Seller PIN',
      sellerWrongPin: 'Incorrect PIN.',
      sellerTitle: 'Seller OTW & Status Dispatch',
      sellerSaveSend: 'Update App & Send WhatsApp',
      sellerVerifyPhone: 'Mark Customer Phone Verified',
      signOut: 'Sign Out',
      close: 'Close',
      grabJar: 'Grab a Jar →',
      memberCardRow: 'Apiary Club Membership Card',
      settingsRowSub: 'Language, Reminders, Cloud Sync & Safety',
      activityRowSub: 'Live status, history, receipts & cancellations',
      viewSavingsSub: 'Tap to inspect order totals & savings'
    },
    id: {
      account: 'Akun',
      activity: 'Aktivitas',
      helpCenter: 'Pusat Bantuan',
      settings: 'Pengaturan',
      edit: 'Ubah',
      ongoing: 'Dalam Proses',
      history: 'Riwayat',
      draft: 'Draf',
      all: 'Semua',
      gosend: 'GoSend',
      courier: 'Kurir Reguler',
      status: 'Status',
      allStatus: 'Semua Status',
      savingsBar: 'Hemat Promo & Total Belanja',
      ordersLabel: 'Pesanan',
      savedLabel: 'Hemat Promo',
      spendLabel: 'Total Belanja',
      noOngoing: 'Belum ada pesanan aktif saat ini.',
      noHistory: 'Pesanan selesai & dibatalkan akan muncul di sini.',
      noDraft: 'Belum ada draf hamper tersimpan.',
      tagStore: 'Pesanan toko online',
      tagHamper: 'Hamper kado',
      tagDraft: 'Draf tersimpan',
      deliveryForYou: 'Pesanan Baduy Forest Honey',
      stReceived: 'Pesanan diterima',
      stConfirmed: 'Ongkir & bayar dikonfirmasi',
      stPacking: 'Sedang dikemas rapi',
      stOtw: 'Dalam perjalanan (OTW)',
      stDelivered: 'Paket sudah sampai',
      stCanceled: 'Pesanan dibatalkan',
      trackLive: 'Lacak Live di Peta',
      askStatus: 'Bantuan',
      reorder: 'Pesan Lagi',
      cancelBtn: 'Batalkan',
      cancelTitle: 'Batalkan Pesanan Ini?',
      cancelWarn: 'Hanya pesanan yang belum dikirim yang bisa dibatalkan. Pesanan batal tidak dihitung ke total belanja maupun naik level.',
      cancelReasons: ['Berubah pikiran', 'Salah alamat atau kurir', 'Ingin ganti ukuran/jumlah jar', 'Ongkir terlalu tinggi untuk lokasi', 'Tidak sengaja memesan'],
      confirmCancel: 'Ya, Batalkan',
      keepOrder: 'Jangan Batalkan',
      shippingBannerTitle: 'Ongkir Pasti Dikonfirmasi Sebelum Bayar',
      shippingBannerBody: 'Anti biaya kejutan! GoSend hitung per km, sedangkan JNE/J&T/SiCepat/SPX pakai berat tertinggi (aktual vs volumetrik P×L×T÷6000) dengan pembulatan di atas ~1,3 kg. Kirim pesanan dulu—kami info ongkir asli dari Bandung sebelum transfer.',
      freeCapNote: 'Subsidi Gratis Ongkir berlaku maksimal Rp 20.000 untuk level/pesanan memenuhi syarat.',
      weightEstLabel: 'Est. berat paket',
      billedAsLabel: 'Tarif berat kurir',
      calcWeightBtn: 'Cek Berat Paket',
      tierActive: '✓ Aktif',
      tierUnlocked: '✓ Terbuka',
      tierLockedSpend: 'Terbuka di belanja {amt} atau kode pribadi',
      tierLockedMember: 'Gabung Apiary Club untuk membuka',
      promoTitle: 'Kode Member Pribadi',
      promoPlaceholder: 'Masukkan kode yang kamu punya',
      promoApply: 'Pakai',
      promoInvalid: 'Kode belum dikenali. Cek ejaan dan coba lagi.',
      promoOk: 'Mantap! Benefit pribadi ({pct}% off) terverifikasi.',
      phoneTitle: 'Verifikasi Nomor WhatsApp',
      phoneVerifyBtn: 'Verifikasi via WhatsApp (Rp 0)',
      phoneVerified: 'Terverifikasi',
      phonePending: 'Menunggu Konfirmasi',
      phoneUnverified: 'Belum Diverifikasi',
      googleVerifiedTitle: 'Akun Google Terverifikasi',
      langTitle: 'Bahasa',
      themeTitle: 'Tampilan',
      themeDark: 'Hutan Gelap',
      themeLight: 'Terang Nyaman',
      syncTitle: 'Sinkron Cloud & Pulihkan',
      syncNow: 'Sinkron Sekarang',
      syncedAt: 'Terakhir sinkron',
      notSynced: 'Tersimpan aman di perangkat ini',
      notifTitle: 'Pengingat Madu (Lucu & Gratis)',
      notifEnable: 'Pengingat Harian Madu',
      notifTime: 'Waktu Pengingat Favorit',
      notifTest: 'Lihat Contoh Notifikasi Lucu',
      notifAlarm: 'Pasang Alarm Harian HP (.ics)',
      notifNote: 'Notifikasi web muncul saat aplikasi/tab aktif. Klik "Pasang Alarm Harian HP" agar pengingat tetap bunyi gratis di layar kunci Android & iPhone walau browser tertutup!',
      notifTimes: { morning: 'Pagi (07:30)', afternoon: 'Sore Ngantuk (15:00)', evening: 'Teh Malam (19:30)', random: 'Kejutkan Saya' },
      sellerTools: 'Alat Penjual (PIN)',
      sellerPinPrompt: 'Masukkan PIN Penjual 4 digit',
      sellerWrongPin: 'PIN salah.',
      sellerTitle: 'Update OTW & Status (Penjual)',
      sellerSaveSend: 'Update App & Kirim WhatsApp',
      sellerVerifyPhone: 'Tandai No. HP Pembeli Terverifikasi',
      signOut: 'Keluar Akun',
      close: 'Tutup',
      grabJar: 'Pesan Madu →',
      memberCardRow: 'Kartu Member Apiary Club',
      settingsRowSub: 'Bahasa, Pengingat, Cloud Sync & Keamanan',
      activityRowSub: 'Status live, riwayat, struk & pembatalan',
      viewSavingsSub: 'Ketuk untuk lihat total pesanan & hemat'
    }
  };

  /* ---------- Creative & Funny Honey Reminder Library ---------- */
  var NOTIF_BANK = {
    en: {
      morning: [
        { t: 'Morning, {name}!', b: 'Your toast just filed a formal complaint. One drizzle of wild Red Honey fixes everything.' },
        { t: '{name}, it’s morning — want some sweet honey?', b: 'Be honest: your alarm lied to you, but raw Baduy honey never does. Spoon up!' },
        { t: 'Rise & drizzle, {name}', b: 'Skip the sad plain breakfast. A golden spoon of forest honey = instant main-character energy.' },
        { t: 'Good morning, {name}!', b: 'Bees worked overtime in the Baduy forest so your morning tea wouldn’t taste like warm sadness.' }
      ],
      afternoon: [
        { t: '3 PM crash alert, {name}!', b: 'Coffee borrows tomorrow’s energy. Wild Red Honey actually pays the bill. Sweeten up!' },
        { t: 'Psst… {name}, feeling sleepy?', b: 'Before you stare at your screen for another 20 minutes, one spoon of raw honey wakes you right up.' },
        { t: 'Brain fog check, {name}', b: 'If your energy bar is flashing red, maybe it’s time for real Black Honey—not another random snack.' }
      ],
      evening: [
        { t: 'Evening plot twist, {name}', b: 'Warm ginger water + a slow spoon of dark Black Honey. Cozy level: 1,000.' },
        { t: 'Wind-down time, {name}', b: 'You survived today! Reward yourself with something pure, dark, and harvested straight from Baduy forest.' },
        { t: 'Hey {name}, tea looks lonely', b: 'Add a swirl of raw honey tonight. Zero drama, pure forest sweetness.' }
      ],
      reorder: [
        { t: 'Empty-jar radar, {name}', b: 'If your honey jar makes an echo when you tap it, breakfast is in serious danger. Refill today!' },
        { t: 'Quick check, {name}', b: 'The bees asked if you’re ghosting them. Come grab a fresh jar before stock flies out!' }
      ]
    },
    id: {
      morning: [
        { t: 'Pagi, {name}!', b: 'Roti bakarmu baru saja melayangkan protes resmi. Satu sendok Madu Merah liar langsung bikin damai!' },
        { t: '{name}, sudah pagi — mau madu manis?', b: 'Alarm boleh bikin kaget, tapi Madu Hutan Baduy nggak pernah bikin kecewa. Yuk sesendok dulu!' },
        { t: 'Bangun & tuang, {name}', b: 'Sarapan hambar itu nggak masuk akal. Tambah madu asli hutan biar langsung berasa jadi tokoh utama.' },
        { t: 'Selamat pagi, {name}!', b: 'Lebah hutan Baduy sudah lembur demi teh pagimu biar nggak hambar. Jangan disia-siakan ya!' }
      ],
      afternoon: [
        { t: 'Sinyal ngantuk jam 3, {name}!', b: 'Kopi kadang cuma ngutang energi. Sesendok Madu Merah asli langsung balikin semangat tanpa drama!' },
        { t: 'Ssst… {name}, lagi mager?', b: 'Daripada bengong menatap layar, ambil satu sendok madu murni—lebih sehat dari jajan random!' },
        { t: 'Cek baterai sore, {name}', b: 'Kalau tenaga sudah tinggal 5%, Madu Hitam hutan siap jadi charger alami hari ini.' }
      ],
      evening: [
        { t: 'Saatnya santai, {name}', b: 'Air jahe hangat + satu sendok Madu Hitam pekat. Level nyaman langsung tembus 1.000!' },
        { t: 'Selamat malam, {name}', b: 'Hari ini berhasil dilewati! Kasih hadiah manis yang murni langsung dari hutan Baduy.' },
        { t: '{name}, tehnya kesepian tuh', b: 'Tambahin putaran madu asli malam ini. Tanpa gula tambahan, manisnya bikin tenang.' }
      ],
      reorder: [
        { t: 'Radar toples kosong, {name}', b: 'Kalau sendok sudah bunyi “ting” di dasar botol, artinya bahaya sarapan! Isi ulang yuk.' },
        { t: 'Lebah nitip salam, {name}', b: 'Katanya kangen nih! Stok panen liar cepat habis, amankan botolmu sekarang.' }
      ]
    }
  };

  /* ---------- State & Non-Destructive Legacy Auto-Bridge ---------- */
  var defaultState = {
    lang: 'en',
    theme: 'dark',
    profile: {
      name: '',
      email: '',
      phone: '',
      avatar: '',
      address: '',
      cardNo: '',
      memberSince: 'Dec 2026',
      googleVerified: false,
      phoneStatus: 'unverified', // unverified | pending | verified
      phoneOtp: '',
      lastSyncedAt: ''
    },
    orders: [], // { id, dateLabel, items, subtotal, discount, promoSaved, shippingText, shippingFee, total, courier, status, resi, trackUrl, address, cancelReason, tag }
    drafts: [],
    points: 0,
    unlockedTierPct: 0,
    reminders: {
      enabled: false,
      slot: 'morning',
      lastShownDate: '',
      lastIndex: -1
    },
    bridgedOnce: false
  };

  function deepMerge(base, extra) {
    var out = Object.assign({}, base);
    Object.keys(extra || {}).forEach(function (k) {
      if (extra[k] && typeof extra[k] === 'object' && !Array.isArray(extra[k]) && base[k]) {
        out[k] = Object.assign({}, base[k], extra[k]);
      } else if (extra[k] !== undefined) {
        out[k] = extra[k];
      }
    });
    return out;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(CONFIG.storageKey);
      if (raw) return deepMerge(defaultState, JSON.parse(raw));
    } catch (e) {}
    return deepMerge(defaultState, {});
  }

  var state = loadState();

  function saveState() {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
    } catch (e) {}
  }

  function getLang() {
    return state.lang === 'id' ? 'id' : 'en';
  }

  function t(key) {
    var dict = I18N[getLang()] || I18N.en;
    return dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
  }

  function normalizeStatus(raw) {
    var s = String(raw || '').toLowerCase();
    if (s.indexOf('cancel') >= 0 || s.indexOf('batal') >= 0) return 'canceled';
    if (s.indexOf('deliver') >= 0 || s.indexOf('sampai') >= 0 || s.indexOf('selesai') >= 0 || s.indexOf('done') >= 0) return 'delivered';
    if (s.indexOf('otw') >= 0 || s.indexOf('ship') >= 0 || s.indexOf('kirim') >= 0 || s.indexOf('jalan') >= 0) return 'otw';
    if (s.indexOf('pack') >= 0 || s.indexOf('kemas') >= 0) return 'packing';
    if (s.indexOf('confirm') >= 0 || s.indexOf('konfirm') >= 0) return 'confirmed';
    return 'received';
  }

 /* Scan existing app localStorage + visible DOM safely without deleting anything */
  function bridgeLegacyData() {
    // 1. Scan localStorage for any existing BFH / Baduy JSON blobs
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (!key || key === CONFIG.storageKey) continue;
        var val = localStorage.getItem(key);
        if (!val || (val[0] !== '{' && val[0] !== '[')) continue;
        var lowKey = key.toLowerCase();
        if (lowKey.indexOf('bfh') < 0 && lowKey.indexOf('baduy') < 0 && val.indexOf('BF-') < 0 && val.indexOf('BFH-') < 0) continue;
        var parsed = JSON.parse(val);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          var u = parsed.user || parsed.profile || parsed.account || parsed;
          if (u && u.email && !state.profile.email) state.profile.email = String(u.email);
          if (u && (u.name || u.fullName) && !state.profile.name) state.profile.name = String(u.name || u.fullName);
          if (u && (u.phone || u.whatsapp) && !state.profile.phone) state.profile.phone = String(u.phone || u.whatsapp);
          if (u && (u.picture || u.avatar || u.photo) && !state.profile.avatar) state.profile.avatar = String(u.picture || u.avatar || u.photo);
          if (u && (u.address || u.savedAddress) && !state.profile.address) state.profile.address = String(u.address || u.savedAddress);
          if (u && (u.cardNo || u.memberId) && !state.profile.cardNo) state.profile.cardNo = String(u.cardNo || u.memberId);
          if (u && (u.googleVerified || u.provider === 'google' || String(u.email || '').indexOf('@gmail.com') >= 0)) {
            state.profile.googleVerified = true;
          }
          if (parsed.lang === 'id' || parsed.lang === 'en') {
            if (!state.bridgedOnce) state.lang = parsed.lang;
          }
          var ordList = Array.isArray(parsed.orders) ? parsed.orders : (Array.isArray(parsed.history) ? parsed.history : null);
          if (ordList && ordList.length) mergeOrders(ordList);
        } else if (Array.isArray(parsed) && parsed.length && parsed[0] && (String(parsed[0].id || '').indexOf('BF-') === 0)) {
          mergeOrders(parsed);
        }
      }
    } catch (e) {}

   // 2. Fallback: extract visible profile/orders from DOM if still empty
    var acc = document.getElementById('account-content');
    if (acc && !acc.getAttribute('data-bfv15-rendered')) {
      var txt = acc.innerText || '';
      if (!state.profile.email) {
        var em = txt.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        if (em) {
          state.profile.email = em[0];
          if (/google verified/i.test(txt)) state.profile.googleVerified = true;
        }
      }
      if (!state.profile.phone) {
        var ph = txt.match(/(?:\+?62|0)?8\d{7,12}/);
        if (ph) state.profile.phone = ph[0];
      }
      if (!state.profile.cardNo) {
        var cn = txt.match(/BFH-\d{4}-\d{4}/);
        if (cn) state.profile.cardNo = cn[0];
      }
      var imgEl = acc.querySelector('img[src^="http"], img[src^="data:image"]');
      if (imgEl && !state.profile.avatar && imgEl.src.indexOf('logo') < 0) {
        state.profile.avatar = imgEl.src;
      }
      if (!state.profile.name) {
        var lines = txt.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
        for (var j = 0; j < lines.length; j++) {
          if (state.profile.email && lines[j] === state.profile.email && j > 0 && lines[j - 1].length < 40) {
            state.profile.name = lines[j - 1];
            break;
          }
        }
      }

       if (!state.orders.length) {
        var matches = txt.match(/BF-\d{5,8}[\s\S]{0,280}?(?=BF-\d{5,8}|Baduy Forest Honey|Seller OTW|$)/g);
        if (matches) {
          matches.forEach(function (blk) {
            var idM = blk.match(/(BF-\d{5,8})/);
            var priceM = blk.match(/Rp\s*([\d.]+)/);
            var savedM = blk.match(/Saved\s*Rp\s*([\d.]+)/i);
            var resiM = blk.match(/(?:Resi\s*\/\s*Track|Resi):\s*([^\n]+)/i);
            var linesB = blk.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
            if (!idM) return;
            var itemLine = linesB.find(function (l) { return /honey|box|feast|duo|jar/i.test(l); }) || 'Baduy Forest Honey';
            var addrLine = linesB.find(function (l) { return /bandung|jakarta|bali|jl\.|jalan|city|kota/i.test(l); }) || '';
            var totalNum = priceM ? parseInt(priceM[1].replace(/\./g, ''), 10) : 0;
            var savedNum = savedM ? parseInt(savedM[1].replace(/\./g, ''), 10) : 0;
            var courier = /j&t|jne|sicepat|spx|anteraja/i.test(blk) ? 'courier' : 'gosend';
            mergeOrders([{
              id: idM[1],
              dateLabel: 'Synced order',
              items: itemLine,
              total: totalNum,
              promoSaved: savedNum,
              status: normalizeStatus(blk),
              resi: resiM ? resiM[1].trim() : '',
              address: addrLine.replace(/^[^\w]+/, '').trim(),
              courier: courier,
              tag: /hamper|box|feast|duo/i.test(itemLine) ? 'hamper' : 'store'
            }]);
          });
        }
      }
    }

    if (!state.profile.cardNo) {
      var a = String(Math.floor(1000 + Math.random() * 9000));
      var b = String(Math.floor(1000 + Math.random() * 9000));
      state.profile.cardNo = 'BFH-' + a + '-' + b;
    }

    state.bridgedOnce = true;
    saveState();
  }

 function mergeOrders(incoming) {
    var byId = {};
    state.orders.forEach(function (o) { if (o && o.id) byId[o.id] = o; });
    incoming.forEach(function (raw) {
      if (!raw || !raw.id) return;
      var id = String(raw.id);
      var prev = byId[id] || {};
      byId[id] = {
        id: id,
        dateLabel: raw.dateLabel || raw.date || prev.dateLabel || new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
        items: raw.items || raw.summary || prev.items || 'Baduy Forest Honey',
        total: Number(raw.total !== undefined ? raw.total : (prev.total || 0)),
        promoSaved: Number(raw.promoSaved !== undefined ? raw.promoSaved : (raw.saved || prev.promoSaved || 0)),
        shippingFee: raw.shippingFee !== undefined ? Number(raw.shippingFee) : (prev.shippingFee !== undefined ? prev.shippingFee : null),
        shippingText: raw.shippingText || prev.shippingText || '',
        courier: raw.courier || prev.courier || (/j&t|jne|sicepat|spx|anteraja/i.test(String(raw.courierName || raw.shipping || '')) ? 'courier' : 'gosend'),
        status: normalizeStatus(raw.status || prev.status || 'received'),
        resi: raw.resi !== undefined ? String(raw.resi) : (prev.resi || ''),
        trackUrl: raw.trackUrl || prev.trackUrl || '',
        address: raw.address || prev.address || '',
        cancelReason: raw.cancelReason || prev.cancelReason || '',
        tag: raw.tag || prev.tag || (/hamper|box|feast|duo/i.test(String(raw.items || '')) ? 'hamper' : 'store')
      };
    });
    state.orders = Object.keys(byId).map(function (k) { return byId[k]; }).reverse();
 }

 /* Strictly excludes canceled orders from Spend, Count, Savings & Tier! */
  function computeStats() {
    var activeCount = 0;
    var spend = 0;
    var saved = 0;
    state.orders.forEach(function (o) {
      if (o.status === 'canceled') return;
      activeCount++;
      spend += Number(o.total) || 0;
      saved += Number(o.promoSaved) || 0;
    });
    var tier = CONFIG.tiers[0];
    CONFIG.tiers.forEach(function (tr) {
      if (spend >= tr.minSpend || state.unlockedTierPct >= tr.pct) {
        tier = tr;
      }
    });
    return { activeCount: activeCount, spend: spend, saved: saved, tier: tier };
  }

  function applyThemeClass() {
    var isLight = state.theme === 'light';
    document.documentElement.classList.toggle('bf-v15-light', isLight);
    if (document.body) document.body.classList.toggle('bf-v15-light', isLight);
    if (document.documentElement.getAttribute('data-theme') !== (isLight ? 'light' : 'dark')) {
      document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
    }
  }

  function buildWhatsAppUrl(text) {
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

 global.BF_V15 = {
    CONFIG: CONFIG,
    I18N: I18N,
    NOTIF_BANK: NOTIF_BANK,
    state: state,
    saveState: saveState,
    esc: esc,
    formatRp: formatRp,
    firstName: firstName,
    getLang: getLang,
    t: t,
    matchPromo: matchPromo,
    calcVolumetricGrams: calcVolumetricGrams,
    billableKg: billableKg,
    estimateWeightFromText: estimateWeightFromText,
    getShippingQuoteSummary: getShippingQuoteSummary,
    normalizeStatus: normalizeStatus,
    bridgeLegacyData: bridgeLegacyData,
    mergeOrders: mergeOrders,
    computeStats: computeStats,
    applyThemeClass: applyThemeClass,
    buildWhatsAppUrl: buildWhatsAppUrl
  };
})(window);
/* END OF PART 1: bf-v15-core.js */

/* =========================================================
 * Baduy Forest Honey — v15 Upgrade (Part 2 of 3: UI & CSS)
 * File: bf-v15-ui.js
 * ========================================================= */
(function (global) {
  'use strict';

  var BF = global.BF_V15;
  if (!BF) return;

  var uiState = {
    activityTab: 'ongoing',     // ongoing | history | draft
    courierFilter: 'all',       // all | gosend | courier
    statusFilter: 'all',        // all | received | confirmed | packing | otw | delivered | canceled
    showSavingsDetail: false,
    showActivityPage: false,    // toggle full Gojek-style Activity drawer/section inside Account
    showCardPreview: true
  };

  /* ---------- Scoped Styles (Dark Forest + Light Comfort) ---------- */
  function injectStyles() {
    if (document.getElementById('bf-v15-styles')) return;
    var css = [
      ':root {',
      '  --bf15-bg: #0c1813; --bf15-card: #13241d; --bf15-card2: #172d24;',
      '  --bf15-line: rgba(164, 210, 184, 0.14); --bf15-txt: #eef4f0;',
      '  --bf15-muted: #9eb3a7; --bf15-accent: #38b27c; --bf15-accent-soft: rgba(56,178,124,.15);',
      '  --bf15-warn: #eab308; --bf15-danger: #ef4444; --bf15-danger-soft: rgba(239,68,68,.14);',
      '  --bf15-blue: #1d9bf0; --bf15-gold: #c9a24b;',
      '}',
      'html.bf-v15-light, body.bf-v15-light {',
      '  --bf15-bg: #f3f6f4; --bf15-card: #ffffff; --bf15-card2: #edf2ef;',
      '  --bf15-line: rgba(20, 52, 38, 0.11); --bf15-txt: #15251e;',
      '  --bf15-muted: #566a60; --bf15-accent: #1d7f55; --bf15-accent-soft: rgba(29,127,85,.10);',
      '}',
      /* Hide old EN | ID pill in top header cleanly */
      '.bf15-hide-lang { display: none !important; }',
      '.bf15-wrap { font-family: inherit; color: var(--bf15-txt); display: flex; flex-direction: column; gap: 14px; padding-bottom: 18px; }',
      '.bf15-profile { background: var(--bf15-card); border: 1px solid var(--bf15-line); border-radius: 18px; padding: 16px; display: flex; align-items: center; gap: 14px; }',
      '.bf15-avatar { width: 58px; height: 58px; border-radius: 50%; object-fit: cover; border: 2px solid var(--bf15-accent); background: var(--bf15-card2); flex-shrink: 0; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:20px; color:var(--bf15-accent); }',
      '.bf15-pinfo { flex: 1; min-width: 0; }',
      '.bf15-pname { font-size: 18px; font-weight: 700; line-height: 1.25; margin: 0 0 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
      '.bf15-prow { display: flex; align-items: center; gap: 5px; font-size: 13px; color: var(--bf15-muted); margin-top: 2px; word-break: break-all; }',
      '.bf15-tick { width: 15px; height: 15px; flex-shrink: 0; display: inline-flex; }',
      '.bf15-pbadge { font-size: 11px; padding: 1px 7px; border-radius: 999px; font-weight: 600; flex-shrink: 0; }',
      '.bf15-pbadge.ok { background: var(--bf15-accent-soft); color: var(--bf15-accent); }',
      '.bf15-pbadge.pend { background: rgba(234,179,8,.16); color: var(--bf15-warn); }',
      '.bf15-pbadge.no { background: var(--bf15-card2); color: var(--bf15-muted); border: 1px solid var(--bf15-line); cursor: pointer; }',
      '.bf15-edit-btn { background: var(--bf15-card2); color: var(--bf15-txt); border: 1px solid var(--bf15-line); border-radius: 999px; padding: 7px 14px; font-size: 12.5px; font-weight: 600; cursor: pointer; flex-shrink: 0; }',
      /* Clean single Apiary Club card */
      '.bf15-mcard { background: linear-gradient(135deg, #132e23 0%, #0d2019 60%, #173427 100%); border: 1.5px solid var(--bf15-gold); border-radius: 18px; padding: 18px; color: #f6efe0; position: relative; overflow: hidden; }',
      '.bf15-mcard-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }',
      '.bf15-mcard-brand { font-size: 15px; font-weight: 700; letter-spacing: .3px; color: #e8cfa0; }',
      '.bf15-mcard-tier { font-size: 10.5px; font-weight: 700; padding: 4px 10px; border-radius: 999px; border: 1px solid rgba(201,162,75,.55); color: #f1d9a7; text-transform: uppercase; letter-spacing: .5px; }',
      '.bf15-mcard-grid { display: flex; justify-content: space-between; align-items: flex-end; gap: 10px; }',
      '.bf15-mcard-lbl { font-size: 10px; text-transform: uppercase; letter-spacing: .8px; color: rgba(232,207,160,.72); margin-bottom: 2px; }',
      '.bf15-mcard-val { font-size: 14px; font-weight: 700; letter-spacing: .4px; }',
      /* Menu rows */
      '.bf15-menu { background: var(--bf15-card); border: 1px solid var(--bf15-line); border-radius: 16px; overflow: hidden; }',
      '.bf15-mrow { width: 100%; background: transparent; border: 0; border-bottom: 1px solid var(--bf15-line); color: var(--bf15-txt); padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; text-align: left; cursor: pointer; gap: 12px; }',
      '.bf15-mrow:last-child { border-bottom: 0; }',
      '.bf15-mrow-l { display: flex; align-items: center; gap: 12px; min-width: 0; }',
      '.bf15-mico { width: 34px; height: 34px; border-radius: 10px; background: var(--bf15-accent-soft); color: var(--bf15-accent); display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }',
      '.bf15-mtitle { font-size: 14.5px; font-weight: 600; }',
      '.bf15-msub { font-size: 12px; color: var(--bf15-muted); margin-top: 1px; }',
      '.bf15-chev { color: var(--bf15-muted); font-size: 18px; }',
      /* Gojek-style Activity section */
      '.bf15-act-card { background: var(--bf15-card); border: 1px solid var(--bf15-line); border-radius: 18px; padding: 16px; }',
      '.bf15-act-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; gap: 8px; }',
      '.bf15-act-h { font-size: 20px; font-weight: 800; margin: 0; }',
      '.bf15-help-pill { background: var(--bf15-card2); border: 1px solid var(--bf15-line); color: var(--bf15-txt); padding: 7px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 600; text-decoration: none; display: inline-flex; align-items: center; gap: 5px; }',
      '.bf15-tabs { display: flex; border-bottom: 1px solid var(--bf15-line); gap: 6px; margin-bottom: 12px; }',
      '.bf15-tab { flex: 1; background: transparent; border: 0; border-bottom: 2.5px solid transparent; color: var(--bf15-muted); font-size: 13.5px; font-weight: 600; padding: 9px 4px; cursor: pointer; }',
      '.bf15-tab.active { color: var(--bf15-txt); border-bottom-color: var(--bf15-accent); }',
      '.bf15-filters { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 10px; scrollbar-width: none; }',
      '.bf15-filters::-webkit-scrollbar { display: none; }',
      '.bf15-fpill { background: var(--bf15-card2); border: 1px solid var(--bf15-line); color: var(--bf15-txt); border-radius: 999px; padding: 6px 12px; font-size: 12.5px; font-weight: 600; white-space: nowrap; cursor: pointer; }',
      '.bf15-fpill.active { background: var(--bf15-accent-soft); border-color: var(--bf15-accent); color: var(--bf15-accent); }',
      '.bf15-fsel { background: var(--bf15-card2); border: 1px solid var(--bf15-line); color: var(--bf15-txt); border-radius: 999px; padding: 6px 10px; font-size: 12px; font-weight: 600; }',
      '.bf15-sumbar { width: 100%; background: var(--bf15-card2); border: 1px solid var(--bf15-line); border-radius: 13px; padding: 11px 14px; display: flex; align-items: center; justify-content: space-between; color: var(--bf15-txt); cursor: pointer; margin-bottom: 12px; font-weight: 600; font-size: 13.5px; }',
      '.bf15-sumgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 12px; }',
      '.bf15-sumbox { background: var(--bf15-card2); border: 1px solid var(--bf15-line); border-radius: 12px; padding: 10px 8px; text-align: center; }',
      '.bf15-sumbox.hi { background: var(--bf15-accent-soft); border-color: rgba(56,178,124,.35); }',
      '.bf15-sumlbl { font-size: 10px; text-transform: uppercase; letter-spacing: .5px; color: var(--bf15-muted); }',
      '.bf15-sumval { font-size: 13.5px; font-weight: 800; margin-top: 3px; }',
      /* Activity order card (Gojek visual hierarchy) */
      '.bf15-ocard { background: var(--bf15-card2); border: 1px solid var(--bf15-line); border-radius: 16px; padding: 13px; margin-bottom: 11px; }',
      '.bf15-otop { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: var(--bf15-muted); margin-bottom: 9px; gap: 6px; }',
      '.bf15-otag { font-size: 10.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: var(--bf15-accent-soft); color: var(--bf15-accent); }',
      '.bf15-otag.hamper { background: rgba(201,162,75,.18); color: #e2be69; }',
      '.bf15-obody { display: flex; gap: 11px; align-items: flex-start; }',
      '.bf15-oico { width: 48px; height: 48px; border-radius: 12px; background: var(--bf15-accent-soft); display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }',
      '.bf15-oico.canceled { background: rgba(148,163,184,.16); filter: grayscale(1); }',
      '.bf15-omid { flex: 1; min-width: 0; }',
      '.bf15-otitle-row { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }',
      '.bf15-otitle { font-size: 14px; font-weight: 700; }',
      '.bf15-oprice { font-size: 13.5px; font-weight: 800; white-space: nowrap; }',
      '.bf15-oitems { font-size: 12.5px; color: var(--bf15-txt); opacity: .9; margin-top: 2px; line-height: 1.35; }',
      '.bf15-oaddr { font-size: 11.5px; color: var(--bf15-muted); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
      '.bf15-ostatus { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 700; margin-top: 6px; color: var(--bf15-accent); }',
      '.bf15-ostatus.canceled { color: var(--bf15-danger); }',
      '.bf15-ostatus.pending { color: var(--bf15-warn); }',
      /* 5-stage progress tracker */
      '.bf15-prog { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; margin-top: 10px; }',
      '.bf15-pseg { height: 5px; border-radius: 99px; background: var(--bf15-line); overflow: hidden; }',
      '.bf15-pseg.on { background: var(--bf15-accent); }',
      '.bf15-oacts { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 10px; padding-top: 9px; border-top: 1px solid var(--bf15-line); }',
      '.bf15-abtn { font-size: 12px; font-weight: 600; padding: 6px 11px; border-radius: 999px; border: 1px solid var(--bf15-line); background: var(--bf15-card); color: var(--bf15-txt); cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; }',
      '.bf15-abtn.primary { background: var(--bf15-accent); border-color: var(--bf15-accent); color: #062115; }',
      '.bf15-abtn.danger { color: var(--bf15-danger); border-color: rgba(239,68,68,.35); background: var(--bf15-danger-soft); }',
      '.bf15-empty { text-align: center; padding: 26px 12px; font-size: 13px; color: var(--bf15-muted); }',
      /* Dynamic shipping banner in Bag / Checkout */
      '.bf15-shipbox { background: var(--bf15-accent-soft); border: 1px solid rgba(56,178,124,.35); border-radius: 14px; padding: 12px 14px; margin: 10px 0; color: var(--bf15-txt); font-size: 12.5px; line-height: 1.45; }',
      '.bf15-shipbox strong { display: block; font-size: 13px; color: var(--bf15-accent); margin-bottom: 3px; }',
      '.bf15-wcalc { margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--bf15-line); display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: space-between; font-size: 12px; }',
      /* Modals & Toasts */
      '.bf15-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,.62); backdrop-filter: blur(4px); z-index: 9990; display: flex; align-items: flex-end; justify-content: center; padding: 0; }',
      '@media (min-width: 560px) { .bf15-backdrop { align-items: center; padding: 16px; } }',
      '.bf15-sheet { width: 100%; max-width: 480px; max-height: 88vh; overflow-y: auto; background: var(--bf15-bg); color: var(--bf15-txt); border: 1px solid var(--bf15-line); border-radius: 22px 22px 0 0; padding: 18px 16px 26px; box-shadow: 0 -10px 36px rgba(0,0,0,.4); }',
      '@media (min-width: 560px) { .bf15-sheet { border-radius: 22px; } }',
      '.bf15-shead { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }',
      '.bf15-shead h3 { margin: 0; font-size: 17px; font-weight: 800; }',
      '.bf15-x { width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--bf15-line); background: var(--bf15-card); color: var(--bf15-txt); font-size: 18px; cursor: pointer; }',
      '.bf15-sec { background: var(--bf15-card); border: 1px solid var(--bf15-line); border-radius: 15px; padding: 13px 14px; margin-bottom: 11px; }',
      '.bf15-sec-h { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .6px; color: var(--bf15-muted); margin-bottom: 9px; }',
      '.bf15-inp, .bf15-sel { width: 100%; box-sizing: border-box; background: var(--bf15-card2); border: 1px solid var(--bf15-line); color: var(--bf15-txt); border-radius: 11px; padding: 10px 12px; font-size: 13.5px; margin-bottom: 8px; }',
      '.bf15-seg { display: flex; gap: 6px; }',
      '.bf15-seg button { flex: 1; padding: 9px; border-radius: 10px; border: 1px solid var(--bf15-line); background: var(--bf15-card2); color: var(--bf15-txt); font-weight: 600; font-size: 13px; cursor: pointer; }',
      '.bf15-seg button.active { background: var(--bf15-accent); border-color: var(--bf15-accent); color: #062115; }',
      '.bf15-btn { width: 100%; padding: 11px 14px; border-radius: 12px; border: 0; background: var(--bf15-accent); color: #062115; font-size: 13.5px; font-weight: 800; cursor: pointer; margin-top: 4px; }',
      '.bf15-btn.ghost { background: var(--bf15-card2); color: var(--bf15-txt); border: 1px solid var(--bf15-line); }',
      '.bf15-btn.danger { background: var(--bf15-danger-soft); color: var(--bf15-danger); border: 1px solid rgba(239,68,68,.35); }',
      '.bf15-toast { position: fixed; top: 14px; left: 50%; transform: translateX(-50%); width: calc(100% - 28px); max-width: 420px; z-index: 10000; background: #142b22; color: #f4f7f5; border: 1px solid var(--bf15-accent); border-radius: 16px; padding: 13px 14px; box-shadow: 0 12px 30px rgba(0,0,0,.45); display: flex; align-items: flex-start; gap: 11px; animation: bf15drop .28s ease; }',
      '@keyframes bf15drop { from { opacity: 0; transform: translate(-50%, -14px); } to { opacity: 1; transform: translate(-50%, 0); } }',
      '.bf15-foot { text-align: center; font-size: 11.5px; color: var(--bf15-muted); padding: 6px 0 4px; }',
      '.bf15-seller-lnk { background: transparent; border: 0; color: var(--bf15-muted); font-size: 11.5px; text-decoration: underline; cursor: pointer; opacity: .7; }'
    ].join('\n');
    var style = document.createElement('style');
    style.id = 'bf-v15-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  /* ---------- Remove EN | ID Pill from Top Header ---------- */
  function hideHeaderLangToggle() {
    var header = document.querySelector('header, .header, .top-bar, .app-header');
    if (!header) return;
    var candidates = header.querySelectorAll('button, div, span');
    candidates.forEach(function (el) {
      var tx = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if ((tx === 'EN ID' || tx === 'EN|ID' || tx === 'EN / ID' || tx === 'EN' || tx === 'ID') && el.children.length <= 2) {
        if (!el.closest('.bag, [class*="bag"], [id*="bag"]')) {
          el.classList.add('bf15-hide-lang');
        }
      }
    });
  }

  /* ---------- Scrub Leaked Promo Codes off Club Tier Cards ---------- */
  function scrubClubTierLeaks() {
    var club = document.getElementById('view-club') || document.getElementById('club-tiers') || document.body;
    if (!club) return;
    var walker = document.createTreeWalker(club, NodeFilter.SHOW_TEXT, null, false);
    var node;
    var codePattern = /\b(unlocked\s+with\s+[A-Z0-9_-]+|BADUYFH10|REDBLACK15|RUBFH20)\b/gi;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.closest('#bf15-modal-root')) continue;
      if (codePattern.test(node.nodeValue)) {
        if (/unlocked\s+with/i.test(node.nodeValue)) {
          node.nodeValue = node.nodeValue.replace(/✓?\s*unlocked\s+with\s+[A-Z0-9_-]+/gi, BF.t('tierActive'));
        } else {
          node.nodeValue = node.nodeValue.replace(codePattern, '').replace(/\s{2,}/g, ' ').trim();
        }
      }
    }
    // Add clean private promo code box inside Club once
    var tiersEl = document.getElementById('club-tiers') || document.getElementById('view-club');
    if (tiersEl && !document.getElementById('bf15-private-promo-box')) {
      var box = document.createElement('div');
      box.id = 'bf15-private-promo-box';
      box.className = 'bf15-sec';
      box.style.marginTop = '12px';
      box.innerHTML =
        '<div class="bf15-sec-h">🔑 ' + BF.esc(BF.t('promoTitle')) + '</div>' +
        '<div style="display:flex;gap:8px;">' +
        '<input id="bf15-promo-inp" class="bf15-inp" style="margin:0;flex:1;" placeholder="' + BF.esc(BF.t('promoPlaceholder')) + '" />' +
        '<button type="button" class="bf15-abtn primary" style="padding:0 16px;" onclick="window.BF_V15_ACTIONS.applyPrivatePromo()">' + BF.esc(BF.t('promoApply')) + '</button>' +
        '</div>' +
        '<div id="bf15-promo-msg" style="font-size:12px;margin-top:6px;color:var(--bf15-muted);"></div>';
      tiersEl.appendChild(box);
    }
  }

  /* ---------- Blue Verified SVG Icon ---------- */
  var BLUE_TICK_SVG =
    '<svg class="bf15-tick" viewBox="0 0 24 24" aria-label="' + 'Verified' + '" title="Google Verified">' +
    '<circle cx="12" cy="12" r="10" fill="#1D9BF0"></circle>' +
    '<path d="M9.6 15.6L6.5 12.5l1.4-1.4 1.7 1.7 5.5-5.5 1.4 1.4-6.9 6.9z" fill="#fff"></path>' +
    '</svg>';

  function stageIndex(status) {
    var map = { received: 1, confirmed: 2, packing: 3, otw: 4, delivered: 5, canceled: 0 };
    return map[status] !== undefined ? map[status] : 1;
  }

  function statusLabel(status) {
    var map = {
      received: BF.t('stReceived'),
      confirmed: BF.t('stConfirmed'),
      packing: BF.t('stPacking'),
      otw: BF.t('stOtw'),
      delivered: BF.t('stDelivered'),
      canceled: BF.t('stCanceled')
    };
    return map[status] || BF.t('stReceived');
  }

  function renderOrderCard(o) {
    var isCanceled = o.status === 'canceled';
    var isDelivered = o.status === 'delivered';
    var isOtw = o.status === 'otw';
    var idx = stageIndex(o.status);
    var priceDisplay = isCanceled ? BF.formatRp(0) : BF.formatRp(o.total);
    var icon = isCanceled ? '🛵' : (o.tag === 'hamper' ? '🎁' : '🍯');
    var tagClass = o.tag === 'hamper' ? 'bf15-otag hamper' : 'bf15-otag';
    var tagText = o.tag === 'hamper' ? BF.t('tagHamper') : BF.t('tagStore');
    var stClass = isCanceled ? 'canceled' : (isDelivered || isOtw ? '' : 'pending');
    var stIcon = isCanceled ? '❗' : (isDelivered ? '✅' : (isOtw ? '🚚' : '⏳'));

    var progHtml = '';
    if (!isCanceled) {
      progHtml = '<div class="bf15-prog" title="' + BF.esc(statusLabel(o.status)) + '">';
      for (var p = 1; p <= 5; p++) {
        progHtml += '<span class="bf15-pseg' + (p <= idx ? ' on' : '') + '"></span>';
      }
      progHtml += '</div>';
    }

    var trackBtn = '';
    if (o.trackUrl) {
      trackBtn = '<a class="bf15-abtn primary" href="' + BF.esc(o.trackUrl) + '" target="_blank" rel="noopener">📍 ' + BF.esc(BF.t('trackLive')) + '</a>';
    } else if (o.resi && o.resi !== '-') {
      trackBtn = '<span class="bf15-abtn">📦 ' + BF.esc(o.resi) + '</span>';
    }

    var canCancel = (o.status === 'received' || o.status === 'confirmed');
    var helpWa = BF.buildWhatsAppUrl('Halo Baduy Forest Honey! Saya butuh bantuan untuk pesanan ' + o.id + ' (' + statusLabel(o.status) + ').');

    return (
      '<div class="bf15-ocard" data-order-id="' + BF.esc(o.id) + '">' +
        '<div class="bf15-otop">' +
          '<span>' + BF.esc(o.dateLabel) + ' • <strong>' + BF.esc(o.id) + '</strong></span>' +
          '<span class="' + tagClass + '">' + BF.esc(tagText) + '</span>' +
        '</div>' +
        '<div class="bf15-obody">' +
          '<div class="bf15-oico' + (isCanceled ? ' canceled' : '') + '">' + icon + '</div>' +
          '<div class="bf15-omid">' +
            '<div class="bf15-otitle-row">' +
              '<span class="bf15-otitle">' + BF.esc(BF.t('deliveryForYou')) + '</span>' +
              '<span class="bf15-oprice">' + BF.esc(priceDisplay) + '</span>' +
            '</div>' +
            '<div class="bf15-oitems">' + BF.esc(o.items) + '</div>' +
            (o.address ? '<div class="bf15-oaddr">📍 ' + BF.esc(o.address) + '</div>' : '') +
            '<div class="bf15-ostatus ' + stClass + '">' + stIcon + ' ' + BF.esc(statusLabel(o.status)) +
              (isCanceled && o.cancelReason ? ' — ' + BF.esc(o.cancelReason) : '') +
            '</div>' +
          '</div>' +
        '</div>' +
       progHtml +
        '<div class="bf15-oacts">' +
          trackBtn +
          '<a class="bf15-abtn" href="' + BF.esc(helpWa) + '" target="_blank" rel="noopener">' + BF.esc(BF.t('askStatus')) + '</a>' +
          (canCancel ? '<button type="button" class="bf15-abtn danger" onclick="window.BF_V15_UI.openCancelModal(\'' + BF.esc(o.id) + '\')">' + BF.esc(BF.t('cancelBtn')) + '</button>' : '') +
        '</div>' +
      '</div>'
    );
  }
  function filteredOrders() {
    return BF.state.orders.filter(function (o) {
      var isHist = (o.status === 'delivered' || o.status === 'canceled');
      if (uiState.activityTab === 'ongoing' && isHist) return false;
      if (uiState.activityTab === 'history' && !isHist) return false;
      if (uiState.courierFilter !== 'all' && o.courier !== uiState.courierFilter) return false;
      if (uiState.statusFilter !== 'all' && o.status !== uiState.statusFilter) return false;
      return true;
    });
  }

 /* ---------- Main Account Render (Clean + Gojek Activity) ---------- */
  function renderAccount() {
    var acc = document.getElementById('account-content');
    if (!acc) return;
    var p = BF.state.profile;
    var stats = BF.computeStats();
    var initials = (p.name || 'BF').split(/\s+/).map(function (w) { return w[0] || ''; }).join('').slice(0, 2).toUpperCase();
    var avatarHtml = p.avatar
      ? '<img class="bf15-avatar" src="' + BF.esc(p.avatar) + '" alt="" />'
      : '<div class="bf15-avatar">' + BF.esc(initials) + '</div>';

    var phoneBadge = '';
    if (p.phoneStatus === 'verified') {
      phoneBadge = '<span class="bf15-pbadge ok">✓ ' + BF.esc(BF.t('phoneVerified')) + '</span>';
    } else if (p.phoneStatus === 'pending') {
      phoneBadge = '<span class="bf15-pbadge pend">' + BF.esc(BF.t('phonePending')) + '</span>';
    } else {
      phoneBadge = '<button type="button" class="bf15-pbadge no" onclick="window.BF_V15_ACTIONS.startPhoneVerify()">' + BF.esc(BF.t('phoneUnverified')) + '</button>';
    }

    var ordersHtml = '';
    if (uiState.activityTab === 'draft') {
      ordersHtml = BF.state.drafts.length
        ? BF.state.drafts.map(function (d) {
            return '<div class="bf15-ocard"><div class="bf15-otop"><span>' + BF.esc(d.date || '') + '</span><span class="bf15-otag">' + BF.esc(BF.t('tagDraft')) + '</span></div><div class="bf15-oitems">' + BF.esc(d.items) + '</div></div>';
          }).join('')
        : '<div class="bf15-empty">' + BF.esc(BF.t('noDraft')) + '</div>';
    } else {
      var list = filteredOrders();
      ordersHtml = list.length
        ? list.map(renderOrderCard).join('')
        : '<div class="bf15-empty">' + BF.esc(uiState.activityTab === 'ongoing' ? BF.t('noOngoing') : BF.t('noHistory')) + '</div>';
    }

    var helpUrl = BF.buildWhatsAppUrl('Halo Baduy Forest Honey! Saya butuh bantuan terkait akun atau pesanan.');
    var tierLabel = (BF.getLang() === 'id' ? stats.tier.idName : stats.tier.en) + ' • ' + stats.tier.pct + '% OFF';

    acc.setAttribute('data-bfv15-rendered', '1');
    acc.innerHTML =
      '<div class="bf15-wrap">' +
        /* Clean Profile Card — NO Card pill, NO Cloud Sync pill, Blue Tick next to Gmail */
        '<div class="bf15-profile">' +
          avatarHtml +
          '<div class="bf15-pinfo">' +
            '<div class="bf15-pname">' + BF.esc(p.name || 'Baduy Guest') + '</div>' +
            '<div class="bf15-prow">' +
              '<span>' + BF.esc(p.email || '—') + '</span>' +
              (p.googleVerified ? BLUE_TICK_SVG : '') +
            '</div>' +
            '<div class="bf15-prow">' +
              '<span>' + BF.esc(p.phone || '—') + '</span>' +
              phoneBadge +
            '</div>' +
          '</div>' +
          '<button type="button" class="bf15-edit-btn" onclick="window.BF_V15_UI.openEditProfile()">' + BF.esc(BF.t('edit')) + '</button>' +
        '</div>' +

       /* Single Clean Apiary Club Membership Card (duplicate top bar removed) */
        '<div class="bf15-mcard">' +
          '<div class="bf15-mcard-top">' +
            '<span class="bf15-mcard-brand">🍯 ' + BF.esc(BF.CONFIG.brandName) + '</span>' +
            '<span class="bf15-mcard-tier">' + BF.esc(tierLabel) + '</span>' +
          '</div>' +
          '<div class="bf15-mcard-grid">' +
            '<div><div class="bf15-mcard-lbl">Cardholder</div><div class="bf15-mcard-val">' + BF.esc(p.name || 'Member') + '</div></div>' +
            '<div><div class="bf15-mcard-lbl">Membership No.</div><div class="bf15-mcard-val">' + BF.esc(p.cardNo) + '</div></div>' +
            '<div style="text-align:right;"><div class="bf15-mcard-lbl">Since</div><div class="bf15-mcard-val">' + BF.esc(p.memberSince || 'Dec 2026') + '</div></div>' +
          '</div>' +
        '</div>' +

        /* Clean Quick Rows */
        '<div class="bf15-menu">' +
          '<button type="button" class="bf15-mrow" onclick="window.BF_V15_UI.openSettings()">' +
            '<div class="bf15-mrow-l"><div class="bf15-mico">⚙️</div><div><div class="bf15-mtitle">' + BF.esc(BF.t('settings')) + '</div><div class="bf15-msub">' + BF.esc(BF.t('settingsRowSub')) + '</div></div></div>' +
            '<span class="bf15-chev">›</span>' +
          '</button>' +
          '<button type="button" class="bf15-mrow" onclick="window.BF_V15_UI.openShippingGuide()">' +
            '<div class="bf15-mrow-l"><div class="bf15-mico">📦</div><div><div class="bf15-mtitle">' + BF.esc(BF.t('calcWeightBtn')) + '</div><div class="bf15-msub">GoSend • JNE • J&T • SiCepat • SPX</div></div></div>' +
            '<span class="bf15-chev">›</span>' +
          '</button>' +
        '</div>' +

        /* Gojek-Style Activity Section */
        '<div class="bf15-act-card">' +
          '<div class="bf15-act-head">' +
            '<h2 class="bf15-act-h">' + BF.esc(BF.t('activity')) + '</h2>' +
            '<a class="bf15-help-pill" href="' + BF.esc(helpUrl) + '" target="_blank" rel="noopener">? ' + BF.esc(BF.t('helpCenter')) + '</a>' +
          '</div>' +
          '<div class="bf15-tabs">' +
            '<button type="button" class="bf15-tab' + (uiState.activityTab === 'ongoing' ? ' active' : '') + '" onclick="window.BF_V15_UI.setActivityTab(\'ongoing\')">' + BF.esc(BF.t('ongoing')) + '</button>' +
            '<button type="button" class="bf15-tab' + (uiState.activityTab === 'history' ? ' active' : '') + '" onclick="window.BF_V15_UI.setActivityTab(\'history\')">' + BF.esc(BF.t('history')) + '</button>' +
            '<button type="button" class="bf15-tab' + (uiState.activityTab === 'draft' ? ' active' : '') + '" onclick="window.BF_V15_UI.setActivityTab(\'draft\')">' + BF.esc(BF.t('draft')) + '</button>' +
          '</div>' +
          '<div class="bf15-filters">' +
            '<button type="button" class="bf15-fpill' + (uiState.courierFilter === 'all' ? ' active' : '') + '" onclick="window.BF_V15_UI.setCourierFilter(\'all\')">' + BF.esc(BF.t('all')) + '</button>' +
            '<button type="button" class="bf15-fpill' + (uiState.courierFilter === 'gosend' ? ' active' : '') + '" onclick="window.BF_V15_UI.setCourierFilter(\'gosend\')">' + BF.esc(BF.t('gosend')) + '</button>' +
            '<button type="button" class="bf15-fpill' + (uiState.courierFilter === 'courier' ? ' active' : '') + '" onclick="window.BF_V15_UI.setCourierFilter(\'courier\')">' + BF.esc(BF.t('courier')) + '</button>' +
            '<select class="bf15-fsel" onchange="window.BF_V15_UI.setStatusFilter(this.value)">' +
              '<option value="all"' + (uiState.statusFilter === 'all' ? ' selected' : '') + '>' + BF.esc(BF.t('allStatus')) + '</option>' +
              '<option value="received"' + (uiState.statusFilter === 'received' ? ' selected' : '') + '>' + BF.esc(BF.t('stReceived')) + '</option>' +
              '<option value="packing"' + (uiState.statusFilter === 'packing' ? ' selected' : '') + '>' + BF.esc(BF.t('stPacking')) + '</option>' +
              '<option value="otw"' + (uiState.statusFilter === 'otw' ? ' selected' : '') + '>' + BF.esc(BF.t('stOtw')) + '</option>' +
              '<option value="delivered"' + (uiState.statusFilter === 'delivered' ? ' selected' : '') + '>' + BF.esc(BF.t('stDelivered')) + '</option>' +
              '<option value="canceled"' + (uiState.statusFilter === 'canceled' ? ' selected' : '') + '>' + BF.esc(BF.t('stCanceled')) + '</option>' +
            '</select>' +
          '</div>' +

          /* GoPay-style summary strip */
          '<button type="button" class="bf15-sumbar" onclick="window.BF_V15_UI.toggleSavings()">' +
            '<span>💚 ' + BF.esc(BF.t('savingsBar')) + '</span>' +
            '<span>' + (uiState.showSavingsDetail ? '▾' : '›') + '</span>' +
          '</button>' +
          (uiState.showSavingsDetail
            ? '<div class="bf15-sumgrid">' +
                '<div class="bf15-sumbox"><div class="bf15-sumlbl">' + BF.esc(BF.t('ordersLabel')) + '</div><div class="bf15-sumval">' + stats.activeCount + '</div></div>' +
                '<div class="bf15-sumbox hi"><div class="bf15-sumlbl">' + BF.esc(BF.t('savedLabel')) + '</div><div class="bf15-sumval">' + BF.esc(BF.formatRp(stats.saved)) + '</div></div>' +
                '<div class="bf15-sumbox"><div class="bf15-sumlbl">' + BF.esc(BF.t('spendLabel')) + '</div><div class="bf15-sumval">' + BF.esc(BF.formatRp(stats.spend)) + '</div></div>' +
              '</div>'
            : '') +
          ordersHtml +
        '</div>' +

        '<div class="bf15-foot">' + BF.esc(BF.CONFIG.brandName) + ' • v' + BF.esc(BF.CONFIG.appLabel) + '</div>' +
      '</div>';
  }

 /* ---------- Modal Host ---------- */
  function ensureModalRoot() {
    var root = document.getElementById('bf15-modal-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'bf15-modal-root';
      document.body.appendChild(root);
    }
    return root;
  }

  function closeModal() {
    var root = document.getElementById('bf15-modal-root');
    if (root) root.innerHTML = '';
  }

  function showModal(title, innerHtml) {
    var root = ensureModalRoot();
    root.innerHTML =
      '<div class="bf15-backdrop" onclick="if(event.target===this)window.BF_V15_UI.closeModal()">' +
        '<div class="bf15-sheet">' +
          '<div class="bf15-shead"><h3>' + BF.esc(title) + '</h3><button type="button" class="bf15-x" onclick="window.BF_V15_UI.closeModal()">×</button></div>' +
          innerHtml +
        '</div>' +
      '</div>';
  }

 /* ---------- Settings Modal (Language, Theme, Sync, Funny Alerts, Verify, Seller PIN) ---------- */
  function openSettings() {
    var p = BF.state.profile;
    var r = BF.state.reminders;
    var lang = BF.getLang();
    var syncMsg = p.lastSyncedAt ? BF.t('syncedAt') + ': ' + p.lastSyncedAt : BF.t('notSynced');
    var times = BF.t('notifTimes');

    var html =
      '<div class="bf15-sec">' +
        '<div class="bf15-sec-h">🌐 ' + BF.esc(BF.t('langTitle')) + '</div>' +
        '<div class="bf15-seg">' +
          '<button type="button" class="' + (lang === 'en' ? 'active' : '') + '" onclick="window.BF_V15_ACTIONS.setLanguage(\'en\')">English</button>' +
          '<button type="button" class="' + (lang === 'id' ? 'active' : '') + '" onclick="window.BF_V15_ACTIONS.setLanguage(\'id\')">Bahasa Indonesia</button>' +
        '</div>' +
      '</div>' +

      '<div class="bf15-sec">' +
        '<div class="bf15-sec-h">🎨 ' + BF.esc(BF.t('themeTitle')) + '</div>' +
        '<div class="bf15-seg">' +
          '<button type="button" class="' + (BF.state.theme !== 'light' ? 'active' : '') + '" onclick="window.BF_V15_ACTIONS.setTheme(\'dark\')">' + BF.esc(BF.t('themeDark')) + '</button>' +
          '<button type="button" class="' + (BF.state.theme === 'light' ? 'active' : '') + '" onclick="window.BF_V15_ACTIONS.setTheme(\'light\')">' + BF.esc(BF.t('themeLight')) + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="bf15-sec">' +
        '<div class="bf15-sec-h">🍯 ' + BF.esc(BF.t('notifTitle')) + '</div>' +
        '<label style="display:flex;align-items:center;justify-content:space-between;margin-bottom:9px;font-size:13.5px;font-weight:600;cursor:pointer;">' +
          '<span>' + BF.esc(BF.t('notifEnable')) + '</span>' +
          '<input type="checkbox" ' + (r.enabled ? 'checked' : '') + ' onchange="window.BF_V15_ACTIONS.toggleReminders(this.checked)" style="width:18px;height:18px;accent-color:#38b27c;" />' +
        '</label>' +
        '<select class="bf15-sel" onchange="window.BF_V15_ACTIONS.setReminderSlot(this.value)">' +
          '<option value="morning"' + (r.slot === 'morning' ? ' selected' : '') + '>' + BF.esc(times.morning) + '</option>' +
          '<option value="afternoon"' + (r.slot === 'afternoon' ? ' selected' : '') + '>' + BF.esc(times.afternoon) + '</option>' +
          '<option value="evening"' + (r.slot === 'evening' ? ' selected' : '') + '>' + BF.esc(times.evening) + '</option>' +
          '<option value="random"' + (r.slot === 'random' ? ' selected' : '') + '>' + BF.esc(times.random) + '</option>' +
        '</select>' +
        '<button type="button" class="bf15-btn" onclick="window.BF_V15_ACTIONS.sendTestNotification()">🔔 ' + BF.esc(BF.t('notifTest')) + '</button>' +
        '<button type="button" class="bf15-btn ghost" style="margin-top:7px;" onclick="window.BF_V15_ACTIONS.downloadDailyAlarmIcs()">📅 ' + BF.esc(BF.t('notifAlarm')) + '</button>' +
        '<div style="font-size:11.5px;color:var(--bf15-muted);margin-top:7px;line-height:1.4;">' + BF.esc(BF.t('notifNote')) + '</div>' +
      '</div>' +

      '<div class="bf15-sec">' +
        '<div class="bf15-sec-h">📱 ' + BF.esc(BF.t('phoneTitle')) + '</div>' +
        '<div style="font-size:13px;margin-bottom:8px;">' + BF.esc(p.phone || '—') + ' • <strong>' +
          BF.esc(p.phoneStatus === 'verified' ? BF.t('phoneVerified') : (p.phoneStatus === 'pending' ? BF.t('phonePending') : BF.t('phoneUnverified'))) +
        '</strong></div>' +
        (p.phoneStatus !== 'verified'
          ? '<button type="button" class="bf15-btn ghost" onclick="window.BF_V15_ACTIONS.startPhoneVerify()">' + BF.esc(BF.t('phoneVerifyBtn')) + '</button>'
          : '') +
      '</div>' +

      '<div class="bf15-sec">' +
        '<div class="bf15-sec-h">☁️ ' + BF.esc(BF.t('syncTitle')) + '</div>' +
        '<div style="font-size:12.5px;color:var(--bf15-muted);margin-bottom:8px;">' + BF.esc(syncMsg) + '</div>' +
        '<button type="button" class="bf15-btn ghost" onclick="window.BF_V15_ACTIONS.syncNow()">↻ ' + BF.esc(BF.t('syncNow')) + '</button>' +
      '</div>' +

      '<div class="bf15-sec" style="text-align:center;">' +
        '<button type="button" class="bf15-seller-lnk" onclick="window.BF_V15_ACTIONS.promptSellerTools()">🔒 ' + BF.esc(BF.t('sellerTools')) + '</button>' +
      '</div>';

    showModal(BF.t('settings'), html);
  }

 /* ---------- Edit Profile Modal ---------- */
  function openEditProfile() {
    var p = BF.state.profile;
    showModal(BF.t('edit') + ' ' + BF.t('account'),
      '<div class="bf15-sec">' +
        '<label class="bf15-sec-h">Name</label>' +
        '<input id="bf15-ep-name" class="bf15-inp" value="' + BF.esc(p.name) + '" />' +
        '<label class="bf15-sec-h">WhatsApp / Phone</label>' +
        '<input id="bf15-ep-phone" class="bf15-inp" value="' + BF.esc(p.phone) + '" placeholder="08xxxxxxxxxx" />' +
        '<label class="bf15-sec-h">Saved Address</label>' +
        '<input id="bf15-ep-addr" class="bf15-inp" value="' + BF.esc(p.address) + '" placeholder="Street, District, City, Postal" />' +
        '<button type="button" class="bf15-btn" onclick="window.BF_V15_ACTIONS.saveProfile()">Save Changes</button>' +
      '</div>'
    );
  }

  /* ---------- Order Cancellation Modal ---------- */
  function openCancelModal(orderId) {
    var reasons = BF.t('cancelReasons');
    var opts = reasons.map(function (r) {
      return '<option value="' + BF.esc(r) + '">' + BF.esc(r) + '</option>';
    }).join('');
    showModal(BF.t('cancelTitle'),
      '<div class="bf15-sec">' +
        '<div style="font-size:13px;color:var(--bf15-muted);margin-bottom:10px;line-height:1.45;">' + BF.esc(BF.t('cancelWarn')) + '</div>' +
        '<div style="font-size:13px;font-weight:700;margin-bottom:6px;">Order: ' + BF.esc(orderId) + '</div>' +
        '<select id="bf15-cancel-reason" class="bf15-sel">' + opts + '</select>' +
        '<button type="button" class="bf15-btn danger" onclick="window.BF_V15_ACTIONS.confirmCancelOrder(\'' + BF.esc(orderId) + '\')">' + BF.esc(BF.t('confirmCancel')) + '</button>' +
        '<button type="button" class="bf15-btn ghost" style="margin-top:7px;" onclick="window.BF_V15_UI.closeModal()">' + BF.esc(BF.t('keepOrder')) + '</button>' +
      '</div>'
    );
  }

 /* ---------- Shipping & Weight Estimator Modal ---------- */
  function openShippingGuide() {
    showModal(BF.t('calcWeightBtn'),
      '<div class="bf15-sec">' +
        '<div style="font-size:12.5px;line-height:1.45;margin-bottom:10px;">' + BF.esc(BF.t('shippingBannerBody')) + '</div>' +
        '<label class="bf15-sec-h">Items (e.g. "Red Honey 460g x2, Duo Box x1")</label>' +
        '<input id="bf15-sc-items" class="bf15-inp" value="Red Honey 460g x2" />' +
        '<label class="bf15-sec-h">Courier</label>' +
        '<select id="bf15-sc-courier" class="bf15-sel">' +
          '<option value="gosend">GoSend (MURAAAH / CEPAAAT — per km)</option>' +
          '<option value="jne">JNE Express (tolerance 1.300 g)</option>' +
          '<option value="jnt">J&T Express EZ (tolerance 1.304 g)</option>' +
          '<option value="sicepat">SiCepat Express (tolerance 1.309 g)</option>' +
          '<option value="anteraja">Anteraja (tolerance 1.30 kg)</option>' +
        '</select>' +
        '<button type="button" class="bf15-btn" onclick="window.BF_V15_ACTIONS.runWeightCalc()">' + BF.esc(BF.t('calcWeightBtn')) + '</button>' +
        '<div id="bf15-sc-out" style="margin-top:10px;font-size:13px;line-height:1.5;"></div>' +
      '</div>' +
      '<div class="bf15-sec" style="font-size:12px;color:var(--bf15-muted);line-height:1.45;">' +
        '📍 Pickup: <strong>' + BF.esc(BF.CONFIG.pickupLabel) + '</strong><br/>' +
        '🛡️ ' + BF.esc(BF.t('freeCapNote')) +
      '</div>'
    );
  }
/* ---------- PIN-Protected Seller Dispatch Modal ---------- */
  function openSellerDispatch() {
    var orderOpts = BF.state.orders.map(function (o) {
      return '<option value="' + BF.esc(o.id) + '">' + BF.esc(o.id + ' — ' + statusLabel(o.status)) + '</option>';
    }).join('');
    showModal(BF.t('sellerTitle'),
      '<div class="bf15-sec">' +
        '<label class="bf15-sec-h">Order ID</label>' +
        (orderOpts ? '<select id="bf15-sel-id" class="bf15-sel">' + orderOpts + '</select>' : '<input id="bf15-sel-id" class="bf15-inp" placeholder="BF-123456" />') +
        '<label class="bf15-sec-h">New Status</label>' +
        '<select id="bf15-sel-status" class="bf15-sel">' +
          '<option value="confirmed">Fee & Payment Confirmed</option>' +
          '<option value="packing">Packing Fresh Jars</option>' +
          '<option value="otw" selected>OTW / Shipped</option>' +
          '<option value="delivered">Package Delivered</option>' +
          '<option value="canceled">Canceled</option>' +
        '</select>' +
        '<label class="bf15-sec-h">Resi Number (JNE/J&T/SPX)</label>' +
        '<input id="bf15-sel-resi" class="bf15-inp" placeholder="Optional — e.g. JP1234567890" />' +
        '<label class="bf15-sec-h">Live GoSend Tracking URL (paste once!)</label>' +
        '<input id="bf15-sel-url" class="bf15-inp" placeholder="https://gojek.com/..." />' +
        '<label class="bf15-sec-h">Confirmed Shipping Fee (Rp)</label>' +
        '<input id="bf15-sel-fee" class="bf15-inp" type="number" placeholder="Optional — e.g. 25000" />' +
        '<button type="button" class="bf15-btn" onclick="window.BF_V15_ACTIONS.submitSellerDispatch()">' + BF.esc(BF.t('sellerSaveSend')) + '</button>' +
        '<button type="button" class="bf15-btn ghost" style="margin-top:8px;" onclick="window.BF_V15_ACTIONS.markPhoneVerified()">✓ ' + BF.esc(BF.t('sellerVerifyPhone')) + '</button>' +
      '</div>'
    );
  }

/* ---------- Inject Dynamic Shipping Banner into Bag Modal ---------- */
  function injectBagShippingBanner() {
    var bagBody = document.getElementById('bag-modal-body');
    if (!bagBody || document.getElementById('bf15-bag-shipbox')) return;
    var itemsText = bagBody.innerText || '';
    var estG = BF.estimateWeightFromText(itemsText);
    var quote = BF.getShippingQuoteSummary(estG, null, 'jne');
    var div = document.createElement('div');
    div.id = 'bf15-bag-shipbox';
    div.className = 'bf15-shipbox';
    div.innerHTML =
      '<strong>🚚 ' + BF.esc(BF.t('shippingBannerTitle')) + '</strong>' +
      '<span>' + BF.esc(BF.t('shippingBannerBody')) + '</span>' +
      '<div class="bf15-wcalc">' +
        '<span>' + BF.esc(BF.t('weightEstLabel')) + ': <b>' + (estG / 1000).toFixed(2) + ' kg</b></span>' +
        '<span>' + BF.esc(BF.t('billedAsLabel')) + ': <b>' + quote.billedKg + ' kg</b></span>' +
      '</div>';
    bagBody.insertBefore(div, bagBody.firstChild);
  }

  /* ---------- Slide-down Creative Toast ---------- */
  function showToast(title, body, ctaText, onCta) {
    var old = document.getElementById('bf15-toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.id = 'bf15-toast';
    el.className = 'bf15-toast';
    el.innerHTML =
      '<div style="font-size:24px;line-height:1;">🍯</div>' +
      '<div style="flex:1;min-width:0;">' +
        '<div style="font-weight:800;font-size:13.5px;margin-bottom:2px;">' + BF.esc(title) + '</div>' +
        '<div style="font-size:12.5px;opacity:.92;line-height:1.35;">' + BF.esc(body) + '</div>' +
        (ctaText ? '<button type="button" id="bf15-toast-cta" class="bf15-abtn primary" style="margin-top:8px;">' + BF.esc(ctaText) + '</button>' : '') +
      '</div>' +
      '<button type="button" onclick="this.parentElement.remove()" style="background:0;border:0;color:#9eb3a7;font-size:18px;cursor:pointer;">×</button>';
    document.body.appendChild(el);
    if (ctaText) {
      var btn = document.getElementById('bf15-toast-cta');
      if (btn) btn.onclick = function () { el.remove(); if (onCta) onCta(); };
    }
    setTimeout(function () { if (el && el.parentElement) el.remove(); }, 7500);
  }
global.BF_V15_UI = {
    uiState: uiState,
    injectStyles: injectStyles,
    hideHeaderLangToggle: hideHeaderLangToggle,
    scrubClubTierLeaks: scrubClubTierLeaks,
    renderAccount: renderAccount,
    showModal: showModal,
    closeModal: closeModal,
    openSettings: openSettings,
    openEditProfile: openEditProfile,
    openCancelModal: openCancelModal,
    openShippingGuide: openShippingGuide,
    openSellerDispatch: openSellerDispatch,
    injectBagShippingBanner: injectBagShippingBanner,
    showToast: showToast,
    setActivityTab: function (tab) { uiState.activityTab = tab; renderAccount(); },
    setCourierFilter: function (f) { uiState.courierFilter = f; renderAccount(); },
    setStatusFilter: function (s) { uiState.statusFilter = s; renderAccount(); },
    toggleSavings: function () { uiState.showSavingsDetail = !uiState.showSavingsDetail; renderAccount(); }
  };
})(window);
/* END OF PART 2: bf-v15-ui.js */

/* =========================================================
 * Baduy Forest Honey — v15 Upgrade (Part 3 of 3: Features)
 * File: bf-v15-features.js
 * ========================================================= */
(function (global) {
  'use strict';

  var BF = global.BF_V15;
  var UI = global.BF_V15_UI;
  if (!BF || !UI) return;

  /* ---------- Language & Theme Switch (Inside Settings) ---------- */
  function setLanguage(lang) {
    BF.state.lang = lang === 'id' ? 'id' : 'en';
    BF.saveState();
    // Forward to legacy app's language switch if present
    if (typeof global.setLang === 'function') {
      try { global.setLang(BF.state.lang); } catch (e) {}
    }
    UI.renderAccount();
    UI.scrubClubTierLeaks();
    UI.openSettings();
  }

  function setTheme(theme) {
    BF.state.theme = theme === 'light' ? 'light' : 'dark';
    BF.saveState();
    BF.applyThemeClass();
    UI.openSettings();
  }

  /* ---------- Profile Save ---------- */
  function saveProfile() {
    var nameEl = document.getElementById('bf15-ep-name');
    var phoneEl = document.getElementById('bf15-ep-phone');
    var addrEl = document.getElementById('bf15-ep-addr');
    var newPhone = phoneEl ? phoneEl.value.trim() : BF.state.profile.phone;
    if (newPhone !== BF.state.profile.phone) {
      BF.state.profile.phoneStatus = 'unverified';
    }
    if (nameEl) BF.state.profile.name = nameEl.value.trim();
    BF.state.profile.phone = newPhone;
    if (addrEl) BF.state.profile.address = addrEl.value.trim();
    BF.saveState();
    UI.closeModal();
    UI.renderAccount();
    UI.showToast(BF.getLang() === 'id' ? 'Profil Tersimpan' : 'Profile Saved', BF.state.profile.name || 'Updated!');
  }

  /* ---------- Two-Way WhatsApp Verification (Rp 0) ---------- */
  function startPhoneVerify() {
    var ph = BF.state.profile.phone;
    if (!ph) {
      UI.openEditProfile();
      UI.showToast('Add Phone Number', BF.getLang() === 'id' ? 'Isi nomor WhatsApp dulu ya.' : 'Enter your WhatsApp number first.');
      return;
    }
    var otp = String(Math.floor(100000 + Math.random() * 900000));
    BF.state.profile.phoneOtp = otp;
    BF.state.profile.phoneStatus = 'pending';
    BF.saveState();
    var msg = BF.getLang() === 'id'
      ? 'Halo Baduy Forest Honey! Verifikasi nomor WhatsApp saya:\nNama: ' + (BF.state.profile.name || '-') + '\nNomor: ' + ph + '\nKode Verifikasi: ' + otp
      : 'Hello Baduy Forest Honey! Verifying my WhatsApp number:\nName: ' + (BF.state.profile.name || '-') + '\nNumber: ' + ph + '\nVerify Code: ' + otp;
    UI.renderAccount();
    window.open(BF.buildWhatsAppUrl(msg), '_blank', 'noopener');
    UI.showToast(
      BF.getLang() === 'id' ? 'Kirim Pesan di WhatsApp' : 'Send the WhatsApp Message',
      BF.getLang() === 'id' ? 'Kode ' + otp + ' siap dikirim. Setelah kami cek, centang hijau akan aktif!' : 'Code ' + otp + ' is ready. Once confirmed, your verified badge activates!'
    );
  }

  function markPhoneVerified() {
    BF.state.profile.phoneStatus = 'verified';
    BF.saveState();
    UI.closeModal();
    UI.renderAccount();
    UI.showToast('✓ Phone Verified', BF.state.profile.phone || '');
  }

  /* ---------- Order Cancellation (Safeguarded from Tier/Spend) ---------- */
  function confirmCancelOrder(orderId) {
    var reasonEl = document.getElementById('bf15-cancel-reason');
    var reason = reasonEl ? reasonEl.value : 'Canceled by buyer';
    var target = BF.state.orders.find(function (o) { return o.id === orderId; });
    if (!target) return;
    target.status = 'canceled';
    target.cancelReason = reason;
    BF.saveState();
    pushSheetUpdate({ action: 'updateOrderStatus', orderId: orderId, status: 'canceled', cancelReason: reason });
    UI.closeModal();
    UI.uiState.activityTab = 'history';
    UI.renderAccount();
    var waMsg = BF.getLang() === 'id'
      ? 'Halo Baduy Forest Honey, saya membatalkan pesanan ' + orderId + '.\nAlasan: ' + reason
      : 'Hello Baduy Forest Honey, I canceled order ' + orderId + '.\nReason: ' + reason;
    UI.showToast(BF.t('stCanceled'), orderId + ' • ' + reason, 'Notify WA', function () {
      window.open(BF.buildWhatsAppUrl(waMsg), '_blank', 'noopener');
    });
  }

  /* ---------- Private Promo Validation (No Plaintext Leak) ---------- */
  function applyPrivatePromo() {
    var inp = document.getElementById('bf15-promo-inp');
    var msgEl = document.getElementById('bf15-promo-msg');
    if (!inp || !msgEl) return;
    var code = inp.value.trim().toUpperCase();
    if (!code) return;
    var hit = BF.matchPromo(code);
    if (hit) {
      if (hit.pct > BF.state.unlockedTierPct) {
        BF.state.unlockedTierPct = hit.pct;
        BF.saveState();
      }
      msgEl.style.color = '#38b27c';
      msgEl.textContent = BF.t('promoOk').replace('{pct}', hit.pct);
      inp.value = '';
      UI.renderAccount();
      return;
    }
    msgEl.style.color = '#ef4444';
    msgEl.textContent = BF.t('promoInvalid');
  }

  /* ---------- Weight & Shipping Calculator Action ---------- */
  function runWeightCalc() {
    var items = (document.getElementById('bf15-sc-items') || {}).value || '';
    var courier = (document.getElementById('bf15-sc-courier') || {}).value || 'gosend';
    var out = document.getElementById('bf15-sc-out');
    if (!out) return;
    var g = BF.estimateWeightFromText(items);
    var q = BF.getShippingQuoteSummary(g, null, courier);
    if (courier === 'gosend') {
      out.innerHTML =
        '<strong>🛵 GoSend (' + BF.esc(BF.CONFIG.pickupLabel) + ')</strong><br/>' +
        BF.esc(q.goSendNote[BF.getLang()]);
    } else {
      out.innerHTML =
        '<strong>📦 ' + courier.toUpperCase() + ' Billing Estimate</strong><br/>' +
        BF.esc(BF.t('weightEstLabel')) + ': <b>' + (q.actualGrams / 1000).toFixed(2) + ' kg</b> (incl. ~' + BF.CONFIG.packagingWeightGrams + 'g box & wrap)<br/>' +
        'Volumetric (`L×W×H÷6000`): <b>' + (q.volumetricGrams / 1000).toFixed(2) + ' kg</b><br/>' +
        BF.esc(BF.t('billedAsLabel')) + ': <b>' + q.billedKg + ' kg</b><br/>' +
        '<span style="color:var(--bf15-muted);font-size:12px;">Exact Rupiah rate depends on your destination kecamatan—confirmed on WhatsApp before payment.</span>';
    }
  }

  /* ---------- Creative & Funny Honey Reminder Engine (Rp 0) ---------- */
  function pickFunnyMessage(forceSlot) {
    var lang = BF.getLang();
    var bank = BF.NOTIF_BANK[lang] || BF.NOTIF_BANK.en;
    var slot = forceSlot || BF.state.reminders.slot || 'morning';
    if (slot === 'random') {
      var hr = new Date().getHours();
      var pool = hr < 11 ? 'morning' : (hr < 17 ? 'afternoon' : (hr < 22 ? 'evening' : 'reorder'));
      slot = Math.random() < 0.25 ? 'reorder' : pool;
    }
    var arr = bank[slot] || bank.morning;
    var idx = (BF.state.reminders.lastIndex + 1) % arr.length;
    BF.state.reminders.lastIndex = idx;
    var name = BF.firstName(BF.state.profile.name);
    var item = arr[idx];
    return {
      title: item.t.replace(/\{name\}/g, name),
      body: item.b.replace(/\{name\}/g, name)
    };
  }

  function deliverReminder(msgObj) {
    // 1. Always show charming in-app toast banner
    UI.showToast(msgObj.title, msgObj.body, BF.t('grabJar'), function () {
      var shopBtn = document.querySelector('[data-tab="shop"], .nav-btn');
      if (shopBtn) shopBtn.click();
    });
    // 2. Also fire real OS notification if user granted permission
    try {
      if ('Notification' in global && Notification.permission === 'granted') {
        new Notification(msgObj.title, { body: msgObj.body, tag: 'bfh-honey-nudge' });
      }
    } catch (e) {}
  }

  function toggleReminders(on) {
    BF.state.reminders.enabled = !!on;
    BF.saveState();
    if (on && 'Notification' in global && Notification.permission === 'default') {
      try {
        Notification.requestPermission().then(function () {
          sendTestNotification();
        });
        return;
      } catch (e) {}
    }
    if (on) sendTestNotification();
  }

  function setReminderSlot(slot) {
    BF.state.reminders.slot = slot;
    BF.saveState();
  }

  function sendTestNotification() {
    deliverReminder(pickFunnyMessage());
  }

  /* One-tap daily lock-screen reminder (.ics) for Android & iPhone (100% Free!) */
  function downloadDailyAlarmIcs() {
    var slot = BF.state.reminders.slot || 'morning';
    var hhmm = slot === 'afternoon' ? '150000' : (slot === 'evening' ? '193000' : '073000');
    var name = BF.firstName(BF.state.profile.name);
    var msg = pickFunnyMessage(slot === 'random' ? 'morning' : slot);
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    var ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Baduy Forest Honey//Honey Reminder//EN',
      'BEGIN:VEVENT',
      'UID:bfh-daily-' + Date.now() + '@baduyforesthoney',
      'DTSTART:' + y + m + day + 'T' + hhmm,
      'DURATION:PT10M',
      'RRULE:FREQ=DAILY',
      'SUMMARY:' + msg.title,
      'DESCRIPTION:' + msg.body + ' — Order fresh wild honey: ' + location.origin + location.pathname,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'DESCRIPTION:Sweet honey time, ' + name + '!',
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'Baduy-Forest-Honey-Reminder.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
    UI.showToast('📅 Alarm File Ready', BF.getLang() === 'id' ? 'Buka file .ics untuk menyimpan pengingat harian di kalender HP!' : 'Open the .ics file to save your daily honey reminder in your phone calendar!');
  }

  function maybeFireDailyOpenReminder() {
    if (!BF.state.reminders.enabled) return;
    var today = new Date().toISOString().slice(0, 10);
    if (BF.state.reminders.lastShownDate === today) return;
    BF.state.reminders.lastShownDate = today;
    BF.saveState();
    setTimeout(function () { deliverReminder(pickFunnyMessage()); }, 2800);
  }

  /* ---------- Hidden PIN-Protected Seller Tools ---------- */
  function promptSellerTools() {
    var entered = window.prompt(BF.t('sellerPinPrompt'), '');
    if (entered === null) return;
    if (String(entered).trim() === String(BF.CONFIG.sellerPin)) {
      UI.openSellerDispatch();
    } else {
      UI.showToast('Access Denied', BF.t('sellerWrongPin'));
    }
  }

  function submitSellerDispatch() {
    var id = ((document.getElementById('bf15-sel-id') || {}).value || '').trim();
    var status = ((document.getElementById('bf15-sel-status') || {}).value || 'otw').trim();
    var resi = ((document.getElementById('bf15-sel-resi') || {}).value || '').trim();
    var trackUrl = ((document.getElementById('bf15-sel-url') || {}).value || '').trim();
    var feeRaw = ((document.getElementById('bf15-sel-fee') || {}).value || '').trim();
    if (!id) return;

    BF.mergeOrders([{
      id: id,
      status: status,
      resi: resi,
      trackUrl: trackUrl,
      shippingFee: feeRaw ? Number(feeRaw) : undefined
    }]);
    BF.saveState();
    pushSheetUpdate({ action: 'updateOrderStatus', orderId: id, status: status, resi: resi, trackUrl: trackUrl, shippingFee: feeRaw });

    var base = location.origin + location.pathname;
    var q = '?order=' + encodeURIComponent(id) + '&status=' + encodeURIComponent(status);
    if (resi) q += '&resi=' + encodeURIComponent(resi);
    if (trackUrl) q += '&trackUrl=' + encodeURIComponent(trackUrl);
    if (feeRaw) q += '&shipFee=' + encodeURIComponent(feeRaw);
    var deepLink = base + q;

    var waText =
      'Hello! Your *Baduy Forest Honey* order (' + id + ') status: *' + status.toUpperCase() + '* 🍯\n' +
      (feeRaw ? 'Confirmed Shipping Fee: ' + BF.formatRp(feeRaw) + '\n' : '') +
      (resi ? 'Tracking / Resi: ' + resi + '\n' : '') +
      (trackUrl ? 'Live Map Link: ' + trackUrl + '\n' : '') +
      'Tap once to sync your app status:\n' + deepLink + '\n' +
      'Thank you for supporting wild Baduy forest harvesters!';

    UI.closeModal();
    UI.renderAccount();
    window.open(BF.buildWhatsAppUrl(waText), '_blank', 'noopener');
  }

  /* ---------- Incoming Live OTW Deep-Link Handler ---------- */
  function handleUrlStatusUpdate() {
    try {
      var params = new URLSearchParams(location.search);
      var oid = params.get('order');
      var st = params.get('status');
      if (!oid || !st) return;
      BF.mergeOrders([{
        id: oid,
        status: st,
        resi: params.get('resi') || undefined,
        trackUrl: params.get('trackUrl') || undefined,
        shippingFee: params.get('shipFee') ? Number(params.get('shipFee')) : undefined
      }]);
      BF.saveState();
      // Clean URL bar without reload
      if (history && history.replaceState) {
        history.replaceState({}, '', location.pathname);
      }
      UI.showToast('Order Updated!', oid + ' → ' + st.toUpperCase());
    } catch (e) {}
  }

  /* ---------- Optional Google Sheet Webhook Push ---------- */
  function pushSheetUpdate(payload) {
    if (!BF.CONFIG.sheetWebhookUrl) return;
    try {
      fetch(BF.CONFIG.sheetWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload)
      });
    } catch (e) {}
  }

  function syncNow() {
    BF.state.profile.lastSyncedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    BF.saveState();
    pushSheetUpdate({ action: 'syncProfile', profile: BF.state.profile });
    UI.openSettings();
    UI.showToast('✓ Synced', BF.t('syncedAt') + ' ' + BF.state.profile.lastSyncedAt);
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    UI.injectStyles();
    BF.applyThemeClass();
    BF.bridgeLegacyData();
    handleUrlStatusUpdate();
    UI.hideHeaderLangToggle();
    UI.renderAccount();
    UI.scrubClubTierLeaks();
    UI.injectBagShippingBanner();
    maybeFireDailyOpenReminder();

    // Keep Account/Club/Bag polished when user taps bottom navigation tabs
    var obsTimer = null;
    var observer = new MutationObserver(function () {
      if (obsTimer) clearTimeout(obsTimer);
      obsTimer = setTimeout(function () {
        UI.hideHeaderLangToggle();
        UI.scrubClubTierLeaks();
        UI.injectBagShippingBanner();
        var acc = document.getElementById('account-content');
        if (acc && !acc.getAttribute('data-bfv15-rendered')) {
          BF.bridgeLegacyData();
          UI.renderAccount();
        }
      }, 120);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  global.BF_V15_ACTIONS = {
    setLanguage: setLanguage,
    setTheme: setTheme,
    saveProfile: saveProfile,
    startPhoneVerify: startPhoneVerify,
    markPhoneVerified: markPhoneVerified,
    confirmCancelOrder: confirmCancelOrder,
    applyPrivatePromo: applyPrivatePromo,
    runWeightCalc: runWeightCalc,
    toggleReminders: toggleReminders,
    setReminderSlot: setReminderSlot,
    sendTestNotification: sendTestNotification,
    downloadDailyAlarmIcs: downloadDailyAlarmIcs,
    promptSellerTools: promptSellerTools,
    submitSellerDispatch: submitSellerDispatch,
    syncNow: syncNow
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
/* END OF PART 3: bf-v15-features.js */

