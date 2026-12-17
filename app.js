// Baduy Forest Honey — Bilingual (EN/ID), Eye-Comfort Dark Mode, Lab & Halal Verified, Auto-Tier & Cloud Sync (v14.1)
const WHATSAPP_NUMBER = '6281321615334';
const GOOGLE_CLIENT_ID = '281180371848-b8q4n9if4es3dq7ot4tigpoautle8kfo.apps.googleusercontent.com';
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyTlsLBclfoD4OxAqa9_WS78mvDr9QH8hEt0hcPkGfz1EMw6JWblfe8V9MOiI0xnucU/exec';

const PROMO_CODES = {
  BADUYFH10: { code: 'BADUYFH10', tierId: 'rimba', label: 'Rimba Starter', discount: 10, freeShipping: false },
  REDBLACK15: { code: 'REDBLACK15', tierId: 'guardian', label: 'Forest Guardian', discount: 15, freeShipping: true },
  FORESTRED15: { code: 'FORESTRED15', tierId: 'guardian', label: 'Forest Guardian', discount: 15, freeShipping: true },
  RUBFH20: { code: 'RUBFH20', tierId: 'royal', label: 'Royal Patron VIP', discount: 20, freeShipping: true }
};

const TIER_THRESHOLDS = {
  rimba: 0,
  guardian: 500000,
  royal: 1500000
};

const I18N = {
  en: {
    bag: 'Bag',
    navShop: 'Shop',
    navHampers: 'Hampers',
    navClub: 'Club',
    navAccount: 'Account',
    accountHeading: 'Account',
    clubSub: 'Instant storewide discounts & bottle refill rewards.',
    hampersSub: 'Hand-packed raw Baduy forest honey gift sets for every occasion.',
    shopBannerTitle: 'Save up to 20% + Free Delivery',
    shopBannerSub: 'Tap to activate your member tier',
    shopBannerBtn: 'Join →',
    searchPlaceholder: 'Search red, black, 280g, glass...',
    filterAll: 'All',
    filterBlack: 'Black',
    filterRed: 'Red',
    filterGlass: 'Glass',
    trustTitle: 'Lab-Tested Purity • 100% Halal',
    trustSub: 'Raw wild Baduy forest harvest • Zero additives',
    trustBtn: 'Details ›',
    addToBag: 'Add to Bag',
    addedToBag: 'added to bag',
    noMatch: 'No honey matched',
    photosTap: 'photos • Tap to view',
    customBadge: 'Custom Gift Builder',
    customTitle: 'Build Your Custom Duo Box',
    blackRibbon: 'Matte Black Ribbon',
    ivoryRibbon: 'Embossed Ivory Ribbon',
    fromRp215: 'From Rp 215.000',
    fromRp240: 'From Rp 240.000',
    notePlaceholder: 'Greeting card note (max 120 chars, optional)...',
    customTermsTitle: 'Custom Box Terms & Conditions',
    customTerm1: 'Base Duo (1 Red + 1 Black) is Rp 225.000 (Black) / Rp 250.000 (Ivory); 2× Red is −Rp 10.000 and 2× Black is +Rp 10.000.',
    customTerm2: 'Custom hampers require 1–2 business days before dispatch and are final sale once packed.',
    addCustomBtn: 'Add Custom Box',
    corpBadge: 'B2B • Corporate & Events',
    corpTitle: 'Corporate & Bulk Hamper Quick-Quote',
    corpSub: 'Custom company sleeves, gold-foil logos, wedding favors & multi-address delivery across Indonesia.',
    corpPkgLabel: 'Hamper Package',
    corpQtyLabel: 'Estimated Quantity',
    corpCompanyPlaceholder: 'Company / Event Name & City *',
    corpDatePlaceholder: 'Target Delivery / Event Date',
    corpBrandOpt1: 'Standard Baduy Forest Ribbon',
    corpBrandOpt2: 'Custom Logo Card & Sleeve',
    corpBrandOpt3: 'Multi-Address VIP Delivery',
    corpQuoteBtn: 'Request Bulk Quote via WhatsApp →',
    bagEmpty: 'Your bag is empty',
    browseCatalog: 'Browse Catalog',
    recipientHeader: 'Recipient & Delivery Address',
    recipientNamePh: 'Recipient Name *',
    whatsappPh: 'WhatsApp (+62...)',
    addressPh: 'Full Address (Street, District, City, Postal Code) *',
    promoPh: 'Have a promo code?',
    apply: 'Apply',
    subtotal: 'Subtotal',
    promoLabel: 'Promo',
    delivery: 'Delivery',
    free: 'FREE',
    total: 'Total',
    safePayNote: 'No card or PIN details are entered here. Your order logs to your synced account and opens directly in official Baduy Forest Honey WhatsApp (0813-2161-5334).',
    placeOrderBtn: 'Place Order via WhatsApp',
    shareCardBtn: 'Share Membership Card to Baduy Forest Honey WhatsApp →',
    freeMembershipTag: 'FREE DIGITAL MEMBERSHIP',
    joinTitle: 'Become an Apiary Club Member',
    joinSub: 'Get your personal membership card number and unlock 10% OFF (BADUYFH10) immediately.',
    firstNamePh: 'First Name *',
    lastNamePh: 'Last Name',
    joinWhatsappPh: 'WhatsApp Number (+62812...) *',
    joinBtn: 'Generate My Membership Card & Unlock 10% OFF',
    activePromoTag: 'ACTIVE PROMO CODE',
    remove: 'Remove',
    inviteCodeTag: 'HAVE AN INVITE OR VIP CODE?',
    enterPromoPh: 'Enter promo code...',
    tierPathTag: 'AUTOMATIC TIER UPGRADE PATH',
    tierPathTitle: 'Loyalty Spend & Tier Progress',
    tierMaxReached: 'Highest VIP tier unlocked! Enjoy 20% OFF + Free Delivery on every order.',
    tierNextPrompt: 'more in orders to auto-unlock',
    ecoTag: 'ECO REFILL & RECYCLING',
    ecoTitle: 'Empty Bottle Reward (100 Pts)',
    ecoSub: 'Collect 100 points from clean Baduy containers to get a Free 140g Red or Black Honey.',
    freeChoiceLabel: 'Free 140g Choice',
    photoProofLabel: 'Photo Proof *',
    uploadPhoto: 'Take / Upload Photo',
    claimBtnReady: 'Claim Free',
    claimBtnWait: 'More Points to Unlock Free 140g Jar',
    ecoFootnote: 'Containers must be rinsed clean, dry & uncracked. Attach your bottle photo inside Baduy Forest Honey WhatsApp after tapping Claim.',
    unlockedWith: 'Unlocked with',
    lockedHint: 'Unlocked via Membership, Spend Milestone, or Promo Code',
    editBtn: 'Edit',
    addWaPrompt: 'Add WhatsApp number for cross-device sync',
    linkGoogleTitle: 'Link Google Account (Automatic Phone & Laptop Sync)',
    continueGoogle: 'Continue with Google',
    restoreLink: 'Or restore using WhatsApp / Card No. →',
    syncNow: '↻ Sync Now',
    signOut: 'Sign Out',
    viewCardBanner: 'View Membership Card',
    joinBanner: 'Become a Member • Get Digital Card & 10% OFF',
    menuPersonal: 'Personal Info, Photo & Saved Address',
    menuPersonalSub: 'Update name, profile photo, +62 phone & address',
    menuSync: 'Sync / Restore Account Across Devices',
    menuSyncSub: 'Pull your card & orders using Google, WhatsApp, or Card No.',
    menuClub: 'Apiary Club Card, Promos & Bottle Recycling',
    menuClubSubDefault: 'Claim 100-pt free 140g jar or enter promo code',
    menuTerms: 'Terms of Service',
    menuPrivacy: 'Privacy Policy & Account Safety',
    menuHelp: 'Help & Reports (Baduy Forest Honey WhatsApp)',
    activityTitle: 'Activity, Orders & Promo Savings',
    refreshStatus: '↻ Refresh Status',
    statOrders: 'Orders',
    statSaved: 'Promo Saved',
    statSpend: 'Total Spend',
    noOrders: 'No orders or loyalty activity yet.',
    statusOtw: '🚚 OTW / Shipped',
    statusPrep: '⏳ Preparing',
    savedLabel: 'Saved',
    reorderBtn: '↻ Reorder',
    trackWa: 'Track on WhatsApp →',
    askOtwWa: 'Ask OTW Status →',
    liveMap: 'Live Map Track →',
    recycleActivityTitle: 'Bottle Recycling Claim',
    sellerOtwBtn: 'Seller OTW Dispatch'
  },
  id: {
    bag: 'Tas',
    navShop: 'Belanja',
    navHampers: 'Hampers',
    navClub: 'Klub',
    navAccount: 'Akun',
    accountHeading: 'Akun',
    clubSub: 'Diskon langsung semua produk & hadiah isi ulang botol.',
    hampersSub: 'Paket hadiah madu hutan Baduy asli untuk setiap momen spesial.',
    shopBannerTitle: 'Hemat hingga 20% + Gratis Ongkir',
    shopBannerSub: 'Ketuk untuk aktifkan tier member Anda',
    shopBannerBtn: 'Gabung →',
    searchPlaceholder: 'Cari madu merah, hitam, 280g, kaca...',
    filterAll: 'Semua',
    filterBlack: 'Hitam',
    filterRed: 'Merah',
    filterGlass: 'Kaca',
    trustTitle: 'Teruji Lab • 100% Halal',
    trustSub: 'Madu hutan liar Baduy asli • Tanpa campuran',
    trustBtn: 'Detail ›',
    addToBag: 'Tambah ke Tas',
    addedToBag: 'ditambahkan ke tas',
    noMatch: 'Tidak ada madu yang cocok dengan',
    photosTap: 'foto • Ketuk untuk lihat',
    customBadge: 'Rakit Hampers Kustom',
    customTitle: 'Buat Duo Box Kustom Anda',
    blackRibbon: 'Pita Hitam Matte',
    ivoryRibbon: 'Pita Gading Emboss',
    fromRp215: 'Mulai Rp 215.000',
    fromRp240: 'Mulai Rp 240.000',
    notePlaceholder: 'Pesan kartu ucapan (maks 120 karakter, opsional)...',
    customTermsTitle: 'Syarat & Ketentuan Custom Box',
    customTerm1: 'Duo Standar (1 Merah + 1 Hitam) Rp 225.000 (Hitam) / Rp 250.000 (Gading); 2× Merah −Rp 10.000 dan 2× Hitam +Rp 10.000.',
    customTerm2: 'Hampers kustom membutuhkan waktu penyiapan 1–2 hari kerja sebelum dikirim.',
    addCustomBtn: 'Tambah Custom Box',
    corpBadge: 'B2B • Korporat & Acara',
    corpTitle: 'Penawaran Cepat Hampers Korporat & Grosir',
    corpSub: 'Sleeve logo perusahaan, kartu ucapan kustom, suvenir pernikahan & pengiriman multi-alamat seluruh Indonesia.',
    corpPkgLabel: 'Pilihan Paket Hampers',
    corpQtyLabel: 'Estimasi Jumlah',
    corpCompanyPlaceholder: 'Nama Perusahaan / Acara & Kota *',
    corpDatePlaceholder: 'Target Tanggal Kirim / Acara',
    corpBrandOpt1: 'Pita Standar Baduy Forest',
    corpBrandOpt2: 'Kartu & Sleeve Logo Kustom',
    corpBrandOpt3: 'Pengiriman VIP Multi-Alamat',
    corpQuoteBtn: 'Minta Penawaran via WhatsApp →',
    bagEmpty: 'Tas belanja Anda kosong',
    browseCatalog: 'Lihat Katalog',
    recipientHeader: 'Penerima & Alamat Pengiriman',
    recipientNamePh: 'Nama Penerima *',
    whatsappPh: 'WhatsApp (+62...)',
    addressPh: 'Alamat Lengkap (Jalan, Kecamatan, Kota, Kode Pos) *',
    promoPh: 'Punya kode promo?',
    apply: 'Pakai',
    subtotal: 'Subtotal',
    promoLabel: 'Promo',
    delivery: 'Ongkir',
    free: 'GRATIS',
    total: 'Total',
    safePayNote: 'Tidak ada data kartu atau PIN yang diminta di sini. Pesanan tercatat di akun tersinkronisasi dan langsung membuka WhatsApp resmi Baduy Forest Honey (0813-2161-5334).',
    placeOrderBtn: 'Pesan via WhatsApp',
    shareCardBtn: 'Kirim Kartu Member ke WhatsApp Baduy Forest Honey →',
    freeMembershipTag: 'KEANGGOTAAN DIGITAL GRATIS',
    joinTitle: 'Gabung Member Apiary Club',
    joinSub: 'Dapatkan nomor kartu member pribadi dan langsung buka diskon 10% OFF (BADUYFH10).',
    firstNamePh: 'Nama Depan *',
    lastNamePh: 'Nama Belakang',
    joinWhatsappPh: 'Nomor WhatsApp (+62812...) *',
    joinBtn: 'Buat Kartu Member & Buka Diskon 10%',
    activePromoTag: 'KODE PROMO AKTIF',
    remove: 'Hapus',
    inviteCodeTag: 'PUNYA KODE UNDANGAN ATAU VIP?',
    enterPromoPh: 'Masukkan kode promo...',
    tierPathTag: 'JALUR KENAIKAN TIER OTOMATIS',
    tierPathTitle: 'Progres Belanja & Tier Loyalitas',
    tierMaxReached: 'Tier VIP tertinggi aktif! Nikmati diskon 20% + Gratis Ongkir setiap pesanan.',
    tierNextPrompt: 'lagi untuk otomatis membuka',
    ecoTag: 'ISI ULANG & DAUR ULANG BOTOL',
    ecoTitle: 'Hadiah Botol Kosong (100 Poin)',
    ecoSub: 'Kumpulkan 100 poin dari kemasan kosong Baduy bersih untuk Gratis 140g Madu Merah atau Hitam.',
    freeChoiceLabel: 'Pilihan Gratis 140g',
    photoProofLabel: 'Bukti Foto *',
    uploadPhoto: 'Ambil / Unggah Foto',
    claimBtnReady: 'Klaim Gratis',
    claimBtnWait: 'Poin Lagi untuk Buka Gratis 140g',
    ecoFootnote: 'Kemasan harus dibilas bersih, kering & tidak retak. Lampirkan foto botol di chat WhatsApp Baduy Forest Honey setelah menekan Klaim.',
    unlockedWith: 'Terbuka dengan',
    lockedHint: 'Terbuka lewat Member, Target Belanja, atau Kode Promo',
    editBtn: 'Ubah',
    addWaPrompt: 'Tambah nomor WhatsApp untuk sinkronisasi perangkat',
    linkGoogleTitle: 'Hubungkan Akun Google (Sinkronisasi Otomatis HP & Laptop)',
    continueGoogle: 'Lanjutkan dengan Google',
    restoreLink: 'Atau pulihkan dengan WhatsApp / No. Kartu →',
    syncNow: '↻ Sinkronkan',
    signOut: 'Keluar',
    viewCardBanner: 'Lihat Kartu Member',
    joinBanner: 'Daftar Member • Kartu Digital & Diskon 10%',
    menuPersonal: 'Info Pribadi, Foto & Alamat Tersimpan',
    menuPersonalSub: 'Ubah nama, foto profil, nomor +62 & alamat',
    menuSync: 'Sinkronisasi / Pulihkan Akun Antar Perangkat',
    menuSyncSub: 'Tarik kartu & pesanan via Google, WhatsApp, atau No. Kartu',
    menuClub: 'Kartu Apiary Club, Promo & Daur Ulang Botol',
    menuClubSubDefault: 'Klaim gratis 140g (100 poin) atau masukkan kode promo',
    menuTerms: 'Syarat & Ketentuan Layanan',
    menuPrivacy: 'Kebijakan Privasi & Keamanan Akun',
    menuHelp: 'Bantuan & Laporan (WhatsApp Baduy Forest Honey)',
    activityTitle: 'Aktivitas, Pesanan & Hemat Promo',
    refreshStatus: '↻ Segarkan Status',
    statOrders: 'Pesanan',
    statSaved: 'Hemat Promo',
    statSpend: 'Total Belanja',
    noOrders: 'Belum ada pesanan atau aktivitas loyalitas.',
    statusOtw: '🚚 OTW / Dikirim',
    statusPrep: '⏳ Disiapkan',
    savedLabel: 'Hemat',
    reorderBtn: '↻ Pesan Lagi',
    trackWa: 'Lacak di WhatsApp →',
    askOtwWa: 'Tanya Status OTW →',
    liveMap: 'Lacak Peta →',
    recycleActivityTitle: 'Klaim Daur Ulang Botol',
    sellerOtwBtn: 'Kirim Info OTW (Penjual)'
  }
};

const PRODUCTS = [
  ['r140','Red Honey 140g','Madu Merah 140g','Red','Glass','140g','Wild Duku & Durian Nectar','Nektar Duku & Durian Liar',40000,'Travel-sized 140g lab-tested & 100% Halal raw wild Red Honey in a burlap-topped glass jar.','Kemasan praktis 140g madu hutan Merah murni teruji lab & 100% Halal dalam jar kaca tutup goni.'],
  ['b140','Black Honey 140g','Madu Hitam 140g','Black','Glass','140g','Kiara & Mahogany Nectar','Nektar Kiara & Mahoni',45000,'Travel-sized 140g lab-tested & 100% Halal bittersweet dark forest honey in a burlap-topped glass jar.','Kemasan praktis 140g madu hutan Hitam pahit-manis teruji lab & 100% Halal dalam jar kaca tutup goni.'],
  ['r280','Red Honey 280g','Madu Merah 280g','Red','Glass','280g','Wild Duku & Durian Nectar','Nektar Duku & Durian Liar',75000,'Signature 280g burlap-topped glass jar of raw Baduy Red Honey—lab-tested pure & 100% Halal.','Jar kaca 280g ikonik madu Merah Baduy mentah—teruji kemurnian lab & 100% Halal.'],
  ['b280','Black Honey 280g','Madu Hitam 280g','Black','Glass','280g','Kiara & Mahogany Nectar','Nektar Kiara & Mahoni',85000,'Signature 280g burlap-topped glass jar of raw Baduy Black Honey, antioxidant-rich, lab-tested & 100% Halal.','Jar kaca 280g madu Hitam Baduy kaya antioksidan—teruji kemurnian lab & 100% Halal.'],
  ['r460','Red Honey 460g','Madu Merah 460g','Red','Glass','460g','Wild Duku & Durian Nectar','Nektar Duku & Durian Liar',100000,'Medium 460g tall glass bottle wrapped in hand-knotted jute netting. Raw, lab-tested & 100% Halal Red Honey.','Botol kaca 460g berbalut jaring rami alami. Madu Merah mentah teruji lab & 100% Halal.'],
  ['b460','Black Honey 460g','Madu Hitam 460g','Black','Glass','460g','Kiara & Mahogany Nectar','Nektar Kiara & Mahoni',125000,'Medium 460g tall glass bottle wrapped in hand-knotted jute netting. Full-bodied, lab-tested & 100% Halal Black Honey.','Botol kaca 460g berbalut jaring rami alami. Madu Hitam pekat teruji lab & 100% Halal.'],
  ['r600','Red Honey 600g','Madu Merah 600g','Red','PET','600g','Wild Duku & Durian Nectar','Nektar Duku & Durian Liar',120000,'Family-friendly 600g food-grade PET bottle of pure raw Red Honey. Lab-tested, 100% Halal & shatter-resistant.','Botol PET food-grade 600g madu Merah murni. Teruji lab, 100% Halal & anti pecah.'],
  ['b600','Black Honey 600g','Madu Hitam 600g','Black','PET','600g','Kiara & Mahogany Nectar','Nektar Kiara & Mahoni',145000,'Family-friendly 600g food-grade PET bottle of pure raw Black Honey for daily wellness. Lab-tested & 100% Halal.','Botol PET food-grade 600g madu Hitam murni untuk kesehatan harian. Teruji lab & 100% Halal.'],
  ['r900','Red Honey 900g','Madu Merah 900g','Red','Glass','900g','Wild Duku & Durian Nectar','Nektar Duku & Durian Liar',180000,'Large 900g collector glass bottle in hand-woven jute netting. Generous reserve of lab-tested, 100% Halal Red Honey.','Botol kaca kolektor 900g dengan anyaman rami. Persediaan besar madu Merah teruji lab & 100% Halal.'],
  ['b900','Black Honey 900g','Madu Hitam 900g','Black','Glass','900g','Kiara & Mahogany Nectar','Nektar Kiara & Mahoni',220000,'Large 900g collector glass bottle in hand-woven jute netting. Pure unheated, lab-tested & 100% Halal Black Honey.','Botol kaca kolektor 900g dengan anyaman rami. Madu Hitam murni tanpa pemanasan, teruji lab & 100% Halal.'],
  ['r1300','Red Honey 1300g','Madu Merah 1300g','Red','PET','1300g','Wild Duku & Durian Nectar','Nektar Duku & Durian Liar',260000,'Extra-large 1300g family reserve PET bottle of raw Red Honey. Lab-tested, 100% Halal & best value per gram.','Botol keluarga 1300g madu Merah mentah. Teruji lab, 100% Halal & paling hemat per gram.'],
  ['b1300','Black Honey 1300g','Madu Hitam 1300g','Black','PET','1300g','Kiara & Mahogany Nectar','Nektar Kiara & Mahoni',315000,'Extra-large 1300g family reserve PET bottle of raw Black Honey for regular households. Lab-tested & 100% Halal.','Botol keluarga 1300g madu Hitam mentah untuk konsumsi rutin. Teruji lab & 100% Halal.']
].map(([id,name,nameId,flavor,packaging,weight,nectar,nectarId,price,desc,descId]) => ({
  id,name,nameId,flavor,packaging,weight,nectar,nectarId,price,image:`${id}.jpg`,desc,descId
}));

const HAMPERS = [
  {id:'h-red',name:'Single Red Honey Box',nameId:'Kotak Tunggal Madu Merah',badge:'Gift Ready',price:145000,images:['h-red.jpg'],desc:'1× Red Small 280g lab-tested & 100% Halal glass jar with a natural wooden honey dipper in a kraft-lined rigid gift box.',descId:'1× Jar kaca Madu Merah 280g teruji lab & 100% Halal dengan sendok madu kayu dalam kotak hadiah rigid berlapis kraft.'},
  {id:'h-black',name:'Single Black Honey Box',nameId:'Kotak Tunggal Madu Hitam',badge:'Gift Ready',price:175000,images:['h-black.jpg'],desc:'1× Black Small 280g lab-tested & 100% Halal glass jar with a natural wooden honey dipper in a kraft-lined rigid gift box.',descId:'1× Jar kaca Madu Hitam 280g teruji lab & 100% Halal dengan sendok madu kayu dalam kotak hadiah rigid berlapis kraft.'},
  {id:'h-duo-classic',name:'Matte Black Duo Box',nameId:'Duo Box Hitam Matte',badge:'Best Seller',price:225000,images:['h-duo-classic.jpg'],desc:'1× Red 280g + 1× Black 280g lab-tested & 100% Halal glass jars, wooden dipper, and greeting card in a matte black rigid box.',descId:'1× Madu Merah 280g + 1× Madu Hitam 280g teruji lab & 100% Halal, sendok kayu & kartu ucapan dalam kotak hitam matte.'},
  {id:'h-ivory',name:'Ivory Ribbon Duo Box',nameId:'Duo Box Pita Gading',badge:'Signature Ribbon',price:250000,images:['h-ivory-1.jpg','h-ivory-2.jpg'],desc:'1× Red 280g + 1× Black 280g lab-tested & 100% Halal glass jars and wooden dipper in an embossed ivory hardbox with gold ribbon.',descId:'1× Madu Merah 280g + 1× Madu Hitam 280g teruji lab & 100% Halal dengan sendok kayu dalam hardbox gading emboss berpita emas.'},
  {id:'h-duo',name:'Duo Beehive Ceramic Set',nameId:'Set Keramik Sarang Lebah Duo',badge:'Artisan Edition',price:350000,images:['h-duo.jpg'],desc:'1× Red 280g + 1× Black 280g lab-tested & 100% Halal glass jars, glazed ceramic beehive pot, wooden spoon, and greeting card.',descId:'1× Madu Merah 280g + 1× Madu Hitam 280g teruji lab & 100% Halal, pot keramik sarang lebah, sendok kayu & kartu ucapan.'},
  {id:'h-royal',name:'The Grand Feast',nameId:'The Grand Feast Hampers',badge:'Family Sharing Edition',price:2299000,images:['h-royal.jpg','h-royal-1.jpg','h-royal-2.jpg'],desc:'3× Artisan Butter Cookies (Nastar, Almond, Kastengel), 2× Rare Wild Halal Honey 280g, glass honey server jar & dipper.',descId:'3× Kue Kering Artisan (Nastar, Almond, Kastengel), 2× Madu Liar Halal 280g, jar saji kaca & sendok madu.'},
  {id:'h-imperial',name:'The Legacy Edition',nameId:'The Legacy Edition Hampers',badge:"Limited Collector's Series",price:3199000,images:['h-imperial.jpg','h-imperial-1.jpg'],desc:'2× Premium Smoked Glassware cups & saucers, 2× Rare Wild Halal Honey 280g, 2× Artisan Butter Cookies, glass server & dipper.',descId:'2× Cangkir & lepek kaca smoked premium, 2× Madu Liar Halal 280g, 2× Kue Kering Artisan, jar saji kaca & dipper.'}
];

const CLUB_TIERS = [
  {id:'rimba',tier:'TIER 1 • MEMBER WELCOME',name:'Rimba Starter',discount:10,freeShipping:false,minSpend:0,desc:'10% off all honey & hampers unlocked when you join Apiary Club.',descId:'Diskon 10% semua madu & hampers saat bergabung menjadi member Apiary Club.'},
  {id:'guardian',tier:'TIER 2 • RP 500K SPEND OR CODE',name:'Forest Guardian',discount:15,freeShipping:true,popular:true,minSpend:500000,desc:'15% off storewide + Free Delivery on all couriers (auto-unlocks at Rp 500.000 spend).',descId:'Diskon 15% semua produk + Gratis Ongkir semua kurir (otomatis terbuka di total belanja Rp 500.000).'},
  {id:'royal',tier:'TIER 3 • RP 1.5M SPEND OR VIP',name:'Royal Patron',discount:20,freeShipping:true,minSpend:1500000,desc:'20% off everything, free delivery & priority harvest reservations (auto-unlocks at Rp 1.500.000 spend).',descId:'Diskon 20% semua produk, gratis ongkir & prioritas panen (otomatis terbuka di total belanja Rp 1.500.000).'}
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
  tab:'shop', filter:'all', search:'', syncing: false,
  lang: localStorage.getItem('bf_lang') === 'id' ? 'id' : 'en',
  theme: localStorage.getItem('bf_theme') === 'dark' ? 'dark' : 'light',
  lastSyncedAt: localStorage.getItem('bf_last_sync') || '',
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
  recycleHistory: loadJson('bf_recycle_history', []),
  courier:'jnt', payment: PAYMENTS[0],
  customBox: {style:'black',jar1:'Red Honey 280g',jar2:'Black Honey 280g',note:''},
  corpQuote: {pkg:'Matte Black Duo Box',qty:'25–49 boxes',company:'',date:'',branding:'Custom Logo Card & Sleeve'},
  recycle: {g900:0,g460:0,g280:0,pet:0,reward:'Red Honey 140g',photos:[],files:[]}
};

const t = key => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
const pName = p => state.lang === 'id' && p.nameId ? p.nameId : p.name;
const pNectar = p => state.lang === 'id' && p.nectarId ? p.nectarId : p.nectar;
const pDesc = p => state.lang === 'id' && p.descId ? p.descId : p.desc;

const getFullName = () => `${state.profile.firstName||''} ${state.profile.lastName||''}`.trim() || 'Baduy Forest Member';
const generateMemberNo = () => `BFH-${Math.floor(1000+Math.random()*9000)}-${Math.floor(1000+Math.random()*9000)}`;
const getActivePromo = () => (state.promoCode ? PROMO_CODES[state.promoCode] || null : null);

function saveState() {
  localStorage.setItem('bf_lang', state.lang);
  localStorage.setItem('bf_theme', state.theme);
  localStorage.setItem('bf_bag', JSON.stringify(state.bag));
  state.promoCode ? localStorage.setItem('bf_promo', state.promoCode) : localStorage.removeItem('bf_promo');
  localStorage.setItem('bf_profile', JSON.stringify(state.profile));
  state.member ? localStorage.setItem('bf_member', JSON.stringify(state.member)) : localStorage.removeItem('bf_member');
  localStorage.setItem('bf_orders', JSON.stringify(state.orders));
  localStorage.setItem('bf_recycle_history', JSON.stringify(state.recycleHistory));
}

function injectThemeStyles() {
  if (document.getElementById('bf-theme-css')) return;
  const style = document.createElement('style');
  style.id = 'bf-theme-css';
  style.textContent = `
    html[data-theme="dark"], html[data-theme="dark"] body {
      background-color: #111714 !important;
      color: #F2EFE9 !important;
      color-scheme: dark;
    }
    html[data-theme="dark"] header,
    html[data-theme="dark"] nav {
      background-color: rgba(20, 28, 24, 0.94) !important;
      border-color: #29362F !important;
    }
    html[data-theme="dark"] .bg-white {
      background-color: #18211D !important;
    }
    html[data-theme="dark"] .bg-stone-50 {
      background-color: #202B26 !important;
    }
    html[data-theme="dark"] .bg-stone-100,
    html[data-theme="dark"] .bg-stone-200 {
      background-color: #26332D !important;
    }
    html[data-theme="dark"] .text-stone-900,
    html[data-theme="dark"] .text-stone-800 {
      color: #F2EFE9 !important;
    }
    html[data-theme="dark"] .text-stone-700,
    html[data-theme="dark"] .text-stone-600 {
      color: #CBD2CD !important;
    }
    html[data-theme="dark"] .text-stone-500,
    html[data-theme="dark"] .text-stone-400 {
      color: #93A098 !important;
    }
    html[data-theme="dark"] [class*="border-stone-"],
    html[data-theme="dark"] .divide-stone-100 > :not([hidden]) ~ :not([hidden]) {
      border-color: #2A3831 !important;
    }
    html[data-theme="dark"] .text-forest {
      color: #7ED4A2 !important;
    }
    html[data-theme="dark"] [class*="bg-emerald-50"],
    html[data-theme="dark"] .bg-emerald-100 {
      background-color: #1D382B !important;
    }
    html[data-theme="dark"] [class*="bg-amber-50"],
    html[data-theme="dark"] [class*="bg-amber-100"] {
      background-color: #2E2718 !important;
      border-color: #4D3F22 !important;
    }
    html[data-theme="dark"] .text-amber-950,
    html[data-theme="dark"] .text-amber-900,
    html[data-theme="dark"] .text-amber-800 {
      color: #F3D58D !important;
    }
    html[data-theme="dark"] input,
    html[data-theme="dark"] select,
    html[data-theme="dark"] textarea {
      background-color: #202B26 !important;
      color: #F2EFE9 !important;
      border-color: #32423A !important;
    }
    html[data-theme="dark"] input::placeholder,
    html[data-theme="dark"] textarea::placeholder {
      color: #829088 !important;
    }
    html[data-theme="dark"] .hover\\:bg-stone-50:hover {
      background-color: #212D27 !important;
    }
  `;
  document.head.appendChild(style);
}

function applyThemeAndLang() {
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.lang = state.lang;
  renderHeaderControls();
  updateStaticTranslations();
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState();
  applyThemeAndLang();
  showToast(state.theme === 'dark'
    ? (state.lang === 'id' ? 'Mode Gelap Nyaman di Mata Aktif' : 'Eye-Comfort Dark Mode On')
    : (state.lang === 'id' ? 'Mode Terang Aktif' : 'Light Mode On'));
  }

function setLanguage(lang) {
  state.lang = lang === 'id' ? 'id' : 'en';
  saveState();
  applyThemeAndLang();
  if (state.tab === 'shop') renderShop();
  if (state.tab === 'hampers') renderHampers();
  if (state.tab === 'club') renderClub();
  if (state.tab === 'account') renderAccount();
  if (!document.getElementById('bag-modal')?.classList.contains('hidden')) renderBagModal();
  showToast(state.lang === 'id' ? 'Bahasa diubah ke Bahasa Indonesia' : 'Language switched to English');
}

function renderHeaderControls() {
  const header = document.querySelector('header');
  if (!header) return;
  const bagBtn = document.getElementById('bag-count')?.closest('button');
  if (!bagBtn) return;

  let ctrlWrap = document.getElementById('bf-header-controls');
  if (!ctrlWrap) {
    ctrlWrap = document.createElement('div');
    ctrlWrap.id = 'bf-header-controls';
    ctrlWrap.className = 'flex items-center gap-1 ml-auto mr-1.5 shrink-0';
    bagBtn.parentNode.insertBefore(ctrlWrap, bagBtn);
  }

  const isDark = state.theme === 'dark';
  ctrlWrap.innerHTML = `
    <div class="flex items-center rounded-full border border-stone-200 bg-stone-50 p-0.5 text-[10px] font-bold">
      <button type="button" onclick="setLanguage('en')" class="px-1.5 py-0.5 rounded-full transition ${state.lang==='en'?'bg-forest text-white':'text-stone-500'}">EN</button>
      <button type="button" onclick="setLanguage('id')" class="px-1.5 py-0.5 rounded-full transition ${state.lang==='id'?'bg-forest text-white':'text-stone-500'}">ID</button>
    </div>
    <button type="button" onclick="toggleTheme()" aria-label="Toggle theme" title="${isDark?'Light Mode':'Dark Mode'}"
      class="w-7 h-7 rounded-full border border-stone-200 bg-stone-50 flex items-center justify-center text-xs shadow-xs active:scale-90 transition">
      ${isDark ? '☀️' : '🌙'}
    </button>
  `;
}

function updateStaticTranslations() {
  const search = document.getElementById('search-input');
  if (search) search.placeholder = t('searchPlaceholder');

  const filterMap = { all: 'filterAll', black: 'filterBlack', red: 'filterRed', glass: 'filterGlass' };
  document.querySelectorAll('.filter-pill').forEach(btn => {
    const k = filterMap[btn.dataset.filter];
    if (k) btn.textContent = t(k);
  });

  const navMap = { shop: 'navShop', hampers: 'navHampers', club: 'navClub', account: 'navAccount' };
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const k = navMap[btn.dataset.tab];
    if (!k) return;
    const span = btn.querySelector('span');
    if (span) span.textContent = t(k);
    else {
      for (const node of btn.childNodes) {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
          node.textContent = t(k);
          break;
        }
      }
    }
  });

const bagBtn = document.getElementById('bag-count')?.closest('button');
  if (bagBtn) {
    bagBtn.querySelectorAll('*').forEach(el => {
      if (el.id !== 'bag-count' && el.children.length === 0 && /^(Bag|Tas)$/i.test(el.textContent.trim())) {
        el.textContent = t('bag');
      }
    });
    for (const node of bagBtn.childNodes) {
      if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
        node.textContent = ` ${t('bag')} `;
        break;
      }
    }
  }

  const shopView = document.getElementById('view-shop');
  if (shopView) {
    shopView.querySelectorAll('h2, h3, p, span, button').forEach(el => {
      if (el.children.length > 0) return;
      const txt = el.textContent.trim();
      if (txt === 'Save up to 20% + Free Delivery' || txt === 'Hemat hingga 20% + Gratis Ongkir') el.textContent = t('shopBannerTitle');
      if (txt === 'Tap to activate your member tier' || txt === 'Ketuk untuk aktifkan tier member Anda') el.textContent = t('shopBannerSub');
      if (txt === 'Join →' || txt === 'Gabung →') el.textContent = t('shopBannerBtn');
    });
  }

  const clubView = document.getElementById('view-club');
  if (clubView) {
    clubView.querySelectorAll('p').forEach(el => {
      const txt = el.textContent.trim();
      if (txt === 'Instant storewide discounts & bottle refill rewards.' || txt === 'Diskon langsung semua produk & hadiah isi ulang botol.') {
        el.textContent = t('clubSub');
      }
    });
  }

  const accountView = document.getElementById('view-account');
  if (accountView) {
    const h1 = accountView.querySelector('h1, h2');
    if (h1 && (h1.textContent.trim() === 'Account' || h1.textContent.trim() === 'Akun')) {
      h1.textContent = t('accountHeading');
    }
  }
}

function parseDiscountAmount(o) {
  if (typeof o.discountAmount === 'number' && !Number.isNaN(o.discountAmount)) return o.discountAmount;
  const m = String(o.discountText || '').match(/Rp\s*([\d.]+)/i);
  if (m) return Number(m[1].replace(/\./g, '')) || 0;
  return 0;
}

function getLoyaltyStats() {
  const validOrders = Array.isArray(state.orders) ? state.orders : [];
  const totalOrders = validOrders.length;
  const totalSpend = validOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
  const totalSaved = validOrders.reduce((s, o) => s + parseDiscountAmount(o), 0);

  let earnedTier = CLUB_TIERS[0];
  if (totalSpend >= TIER_THRESHOLDS.royal) earnedTier = CLUB_TIERS[2];
  else if (totalSpend >= TIER_THRESHOLDS.guardian) earnedTier = CLUB_TIERS[1];

  const activePromo = getActivePromo();
  const activeDiscount = activePromo ? activePromo.discount : 0;

  let nextTier = null;
  let remainingSpend = 0;
  let progressPct = 100;

  if (totalSpend < TIER_THRESHOLDS.guardian && activeDiscount < 15) {
    nextTier = CLUB_TIERS[1];
    remainingSpend = TIER_THRESHOLDS.guardian - totalSpend;
    progressPct = Math.min(100, Math.round((totalSpend / TIER_THRESHOLDS.guardian) * 100));
  } else if (totalSpend < TIER_THRESHOLDS.royal && activeDiscount < 20) {
    nextTier = CLUB_TIERS[2];
    remainingSpend = TIER_THRESHOLDS.royal - totalSpend;
    progressPct = Math.min(100, Math.round((totalSpend / TIER_THRESHOLDS.royal) * 100));
  }

  return { totalOrders, totalSpend, totalSaved, earnedTier, nextTier, remainingSpend, progressPct };
}

function evaluateAutoTierUpgrade(notify = false) {
  const { totalSpend } = getLoyaltyStats();
  const currentPromo = getActivePromo();
  const currentDiscount = currentPromo ? currentPromo.discount : 0;

  let upgradedCode = null;
  if (totalSpend >= TIER_THRESHOLDS.royal && currentDiscount < 20) {
    upgradedCode = 'RUBFH20';
  } else if (totalSpend >= TIER_THRESHOLDS.guardian && currentDiscount < 15) {
    upgradedCode = 'REDBLACK15';
  }

  if (upgradedCode) {
    state.promoCode = upgradedCode;
    saveState();
    syncProfileToCloud();
    if (notify) {
      const p = PROMO_CODES[upgradedCode];
      showToast(state.lang === 'id'
        ? `Selamat! Tier naik otomatis ke ${p.label} (${p.discount}% OFF + Gratis Ongkir)!`
        : `Tier Upgraded! ${p.label} (${p.discount}% OFF + Free Delivery) unlocked!`);
    }
    return true;
  }
  return false;
}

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
    if (manual) showToast(state.lang === 'id' ? 'Masuk dengan Google atau masukkan WhatsApp / No. Kartu' : 'Sign in with Google or enter WhatsApp / Card No. to sync');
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

      evaluateAutoTierUpgrade(false);
      saveState();
      syncProfileToCloud();
      state.lastSyncedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      localStorage.setItem('bf_last_sync', state.lastSyncedAt);

      if (manual) {
        showToast(restoredSomething || data.member
          ? (state.lang === 'id' ? 'Tersinkronisasi dengan Google Sheets!' : 'Synced with Google Sheets!')
          : (state.lang === 'id' ? 'Akun terhubung & dicadangkan ke Google Sheets' : 'Account connected & backed up to Google Sheets'));
      }
    } else if (manual) {
      showToast('Could not reach Google Sheets. Check Web App deployment.');
    }
  } catch (err) {
    if (manual) showToast('Sync failed — check internet connection');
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
  saveState(); renderAccount();
  showToast(state.lang === 'id' ? 'Keluar dari akun Google' : 'Signed out of Google account');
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
      showToast(state.lang === 'id' ? 'Foto profil diperbarui' : 'Profile photo updated & synced');
    };
    img.src = e.target.result;
  };
  r.readAsDataURL(file);
}

function applyPromoCode(raw, src='club') {
  const promo = PROMO_CODES[String(raw||'').trim().toUpperCase()];
  if (!promo) return showToast(state.lang === 'id' ? 'Kode promo tidak valid' : 'Invalid or expired promo code');
  state.promoCode = promo.code; saveState(); syncProfileToCloud();
  if (src === 'bag') renderBagModal();
  if (state.tab === 'club') renderClub();
  showToast(`${promo.code} (${promo.discount}% OFF) ${state.lang === 'id' ? 'aktif!' : 'applied!'}`);
}

function removePromoCode(src='club') {
  state.promoCode = null; saveState(); syncProfileToCloud();
  if (src === 'bag') renderBagModal();
  if (state.tab === 'club') renderClub();
  showToast(state.lang === 'id' ? 'Kode promo dihapus' : 'Promo code removed');
}

function updateBagBadge() {
  const el = document.getElementById('bag-count');
  if (el) el.textContent = state.bag.reduce((s,i) => s + i.qty, 0);
}

function buildOrderMessage(o) {
  const isId = state.lang === 'id';
  return [
    isId ? 'Halo Baduy Forest Honey! Saya ingin konfirmasi pesanan saya:' : 'Hello Baduy Forest Honey! I would like to confirm my order:','',
    `*Order ID:* ${o.id}`,
    o.memberNo ? `*${isId ? 'Kartu Member' : 'Member Card'}:* ${o.memberNo}` : null,
    o.recipientName ? `*${isId ? 'Penerima' : 'Recipient'}:* ${o.recipientName}${o.recipientPhone ? ` (${o.recipientPhone})` : ''}` : null,
    o.customerEmail ? `*Email:* ${o.customerEmail}` : null,
    o.address ? `*${isId ? 'Alamat Pengiriman' : 'Delivery Address'}:* ${o.address}` : null,
    `*${isId ? 'Pesanan' : 'Items'}:* ${o.items}`,
    o.promoCode ? `*${isId ? 'Kode Promo' : 'Promo Code'}:* ${o.promoCode} (${o.discountText})` : null,
    `*${isId ? 'Kurir' : 'Courier'}:* ${o.courier} (${o.shippingText})`,
    `*${isId ? 'Metode Pembayaran' : 'Payment Method'}:* ${o.payment}`,
    `*Total:* *${formatRp(o.total)}*`,'',
    isId ? 'Mohon infokan detail pembayaran resmi untuk menyelesaikan pesanan ini. Terima kasih!' : 'Please share your official payment details to complete this order. Thank you!'
  ].filter(Boolean).join('\n');
}

function switchTab(tab) {
  state.tab = tab;
  ['shop','hampers','club','account'].forEach(t => document.getElementById(`view-${t}`)?.classList.toggle('hidden', t !== tab));
  document.querySelectorAll('.nav-btn').forEach(b => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('text-forest', on); b.classList.toggle('font-semibold', on); b.classList.toggle('text-stone-400', !on);
  });
  updateStaticTranslations();
  if (tab === 'shop') renderShop();
  if (tab === 'hampers') renderHampers();
  if (tab === 'club') renderClub();
  if (tab === 'account') renderAccount();
  window.scrollTo({top:0,behavior:'smooth'});
}

function openPurityHalalModal() {
  const isId = state.lang === 'id';
  openInfoModal(
    isId ? 'Jaminan Teruji Lab & 100% Halal' : 'Lab-Tested Purity & 100% Halal Guarantee',
    isId ? `
      <div class="rounded-xl bg-emerald-50 border border-forest/20 p-3 space-y-1.5">
        <div class="font-bold text-forest text-xs">🔬 Teruji Kemurnian Laboratorium</div>
        <p>Seluruh batch <strong>Madu Merah</strong> & <strong>Madu Hitam</strong> Baduy Forest Honey telah melalui pengujian parameter kemurnian laboratorium (kadar air, enzim diastase, serta bebas gula tambahan/sirup sintetis).</p>
      </div>
      <div class="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-1.5">
        <div class="font-bold text-amber-900 text-xs">☪ 100% Halal & Murni Alami</div>
        <p>Dipanen secara lestari langsung dari lebah hutan liar <em>Apis dorsata</em> di kawasan hutan adat Baduy, Banten, Jawa Barat. 100% nektar bunga hutan alami tanpa pengawet, tanpa perisa, dan tanpa zat non-halal.</p>
      </div>
      <p><strong>Catatan Madu Mentah:</strong> Karena tidak dipanaskan (unheated) dan tidak disaring berlebihan, madu asli dapat menghasilkan gas alami maupun kristalisasi halus seiring waktu—tanda keaslian madu hutan mentah.</p>
    ` : `
      <div class="rounded-xl bg-emerald-50 border border-forest/20 p-3 space-y-1.5">
        <div class="font-bold text-forest text-xs">🔬 Laboratory-Tested Purity</div>
        <p>Every batch of Baduy Forest <strong>Red Honey</strong> and <strong>Black Honey</strong> is laboratory tested for authentic honey purity, moisture balance, and natural enzymatic integrity—guaranteed free from added sugar or syrup adulteration.</p>
      </div>
      <div class="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-1.5">
        <div class="font-bold text-amber-900 text-xs">☪ 100% Halal & Wild-Harvested</div>
        <p>Ethically harvested by traditional Baduy forest honey gatherers in Banten, West Java from wild <em>Apis dorsata</em> forest colonies. 100% pure raw forest nectar with zero additives, preservatives, or non-Halal ingredients.</p>
      </div>
      <p><strong>Raw Honey Note:</strong> Because our honey is completely raw and unheated, natural effervescence or fine crystallization may occur over time—a hallmark of genuine wild forest honey.</p>
    `
  );
}

function renderShop() {
  const grid = document.getElementById('product-grid'); if (!grid) return;

  let trustBanner = document.getElementById('bf-trust-banner');
  if (!trustBanner) {
    trustBanner = document.createElement('div');
    trustBanner.id = 'bf-trust-banner';
    trustBanner.className = 'mb-3';
    grid.parentNode.insertBefore(trustBanner, grid);
  }
  trustBanner.innerHTML = `
    <div onclick="openPurityHalalModal()" class="bg-white rounded-2xl border border-stone-200 px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-xs cursor-pointer active:scale-[0.99] transition">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-8 h-8 rounded-full bg-emerald-50 text-forest flex items-center justify-center text-sm shrink-0">🔬</div>
        <div class="min-w-0">
          <div class="text-xs font-bold text-stone-900 truncate">🔬 ${t('trustTitle')} • ☪</div>
          <div class="text-[11px] text-stone-500 truncate">${t('trustSub')}</div>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-forest text-[11px] font-semibold shrink-0">${t('trustBtn')}</span>
    </div>
  `;

  const q = state.search.trim().toLowerCase();
  const list = PRODUCTS.filter(p => (state.filter === 'all' || (state.filter === 'black' && p.flavor === 'Black') || (state.filter === 'red' && p.flavor === 'Red') || (state.filter === 'glass' && p.packaging === 'Glass')) && (!q || p.name.toLowerCase().includes(q) || p.nameId.toLowerCase().includes(q) || p.nectar.toLowerCase().includes(q) || p.weight.toLowerCase().includes(q)));
  grid.innerHTML = list.length ? list.map(p => `
    <div class="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden flex flex-col justify-between">
      <div onclick="openProductModal('${p.id}')" class="cursor-pointer">
        <div class="relative aspect-[4/5] w-full bg-stone-900 overflow-hidden">
          <img src="${p.image}" alt="${esc(pName(p))}" loading="lazy" class="w-full h-full object-cover object-top" />
          <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white ${p.flavor==='Red'?'bg-amber-800/90':'bg-forest/90'}">${state.lang==='id'?(p.flavor==='Red'?'Merah':'Hitam'):p.flavor}</span>
          <span class="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium text-white bg-stone-900/75">${state.lang==='id'&&(p.packaging==='Glass')?'Kaca':p.packaging}</span>
          <span class="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold bg-black/70 text-emerald-200 backdrop-blur-xs">✓ Lab & Halal</span>
        </div>
        <div class="p-3 pb-2"><h3 class="font-serif text-[16px] font-semibold text-stone-900 leading-snug">${esc(pName(p))}</h3><p class="text-[11px] text-stone-500 mt-0.5 line-clamp-1">${esc(pNectar(p))}</p></div>
      </div>
      <div class="px-3 pb-3 pt-1 flex items-center justify-between">
        <span class="font-semibold text-[14px] text-stone-900">${formatRp(p.price)}</span>
        <button onclick="addToBag('${p.id}','product')" class="w-9 h-9 rounded-full bg-forest text-white flex items-center justify-center shadow-sm active:scale-90 transition">+</button>
      </div>
    </div>`).join('') : `<div class="col-span-2 text-center py-12 text-stone-400 text-sm">${t('noMatch')} "${esc(state.search)}".</div>`;
}

function getCustomBoxPrice() {
  let base = state.customBox.style === 'ivory' ? 250000 : 225000;
  const bc = [state.customBox.jar1, state.customBox.jar2].filter(j => j.includes('Black')).length;
  return base + (bc === 0 ? -10000 : bc === 2 ? 10000 : 0);
}

function sendCorporateQuote() {
  const c = state.corpQuote;
  const company = (document.getElementById('corp-company')?.value || c.company || '').trim();
  const targetDate = (document.getElementById('corp-date')?.value || c.date || '').trim();
  if (!company) {
    return showToast(state.lang === 'id' ? 'Masukkan nama perusahaan / acara & kota' : 'Please enter company / event name & city');
  }
  c.company = company;
  c.date = targetDate;
  const isId = state.lang === 'id';
  const msg = [
    isId ? 'Halo Baduy Forest Honey! Saya ingin meminta penawaran Hampers Korporat / Grosir:' : 'Hello Baduy Forest Honey! I would like to request a Corporate / Bulk Hamper quote:', '',
    `*${isId ? 'Perusahaan / Acara' : 'Company / Event'}:* ${company}`,
    `*${isId ? 'Paket Hampers' : 'Hamper Package'}:* ${c.pkg}`,
    `*${isId ? 'Estimasi Jumlah' : 'Estimated Quantity'}:* ${c.qty}`,
    `*${isId ? 'Kustomisasi' : 'Customization'}:* ${c.branding}`,
    targetDate ? `*${isId ? 'Target Tanggal' : 'Target Date'}:* ${targetDate}` : null, '',
    isId ? 'Mohon infokan harga korporat terbaik dan ketersediaan stok. Terima kasih!' : 'Please share your corporate tier pricing and lead time. Thank you!'
  ].filter(Boolean).join('\n');
  openOfficialWhatsApp(msg);
}

function renderHampers() {
  const el = document.getElementById('hampers-list'); if (!el) return;
  const isIvory = state.customBox.style === 'ivory';
  el.innerHTML = HAMPERS.map(h => `
    <div class="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
      <div onclick="openHamperModal('${h.id}',0)" class="cursor-pointer">
        <div class="relative aspect-[4/3] w-full bg-stone-900 overflow-hidden">
          <img src="${h.images[0]}" alt="${esc(pName(h))}" loading="lazy" class="w-full h-full object-cover" />
          <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-forest shadow-sm">${h.badge}</span>
          ${h.images.length > 1 ? `<span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-stone-900/80 text-white">${h.images.length} ${t('photosTap')}</span>` : ''}
        </div>
        <div class="p-4 pb-2"><h3 class="font-serif text-xl font-semibold text-stone-900">${esc(pName(h))}</h3><p class="text-xs text-stone-500 mt-1.5 leading-relaxed">${esc(pDesc(h))}</p></div>
      </div>
      <div class="px-4 pb-4 pt-2 flex items-center justify-between">
        <span class="font-bold text-base text-stone-900">${formatRp(h.price)}</span>
        <button onclick="addToBag('${h.id}','hamper')" class="px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold active:scale-95 transition">${t('addToBag')}</button>
      </div>
    </div>`).join('') + `
    <div class="bg-white rounded-2xl border-2 border-forest/25 shadow-sm overflow-hidden mt-2">
      <div class="relative aspect-[16/10] w-full bg-stone-900 overflow-hidden">
        <img src="${isIvory ? 'h-ivory-1.jpg' : 'h-duo-classic.jpg'}" alt="Custom Duo Box" class="w-full h-full object-cover" />
        <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-forest text-white">${t('customBadge')}</span>
      </div>
      <div class="p-4 space-y-3">
        <h3 class="font-serif text-xl font-semibold text-stone-900">${t('customTitle')}</h3>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="state.customBox.style='black';renderHampers()" class="p-2.5 rounded-xl border text-left ${!isIvory?'border-forest bg-forest/5 text-forest font-semibold':'border-stone-200 text-stone-600'}"><div class="text-xs">${t('blackRibbon')}</div><div class="text-[11px]">${t('fromRp215')}</div></button>
          <button type="button" onclick="state.customBox.style='ivory';renderHampers()" class="p-2.5 rounded-xl border text-left ${isIvory?'border-forest bg-forest/5 text-forest font-semibold':'border-stone-200 text-stone-600'}"><div class="text-xs">${t('ivoryRibbon')}</div><div class="text-[11px]">${t('fromRp240')}</div></button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <select onchange="state.customBox.jar1=this.value;renderHampers()" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs">
            <option ${state.customBox.jar1==='Red Honey 280g'?'selected':''}>Red Honey 280g</option><option ${state.customBox.jar1==='Black Honey 280g'?'selected':''}>Black Honey 280g</option>
          </select>
          <select onchange="state.customBox.jar2=this.value;renderHampers()" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs">
            <option ${state.customBox.jar2==='Black Honey 280g'?'selected':''}>Black Honey 280g</option><option ${state.customBox.jar2==='Red Honey 280g'?'selected':''}>Red Honey 280g</option>
          </select>
        </div>
        <input type="text" maxlength="120" value="${esc(state.customBox.note)}" oninput="state.customBox.note=this.value" placeholder="${t('notePlaceholder')}" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" />
        <div class="rounded-xl bg-stone-50 border border-stone-200 p-3 text-[11px] text-stone-600 space-y-1 leading-relaxed">
          <div class="font-bold text-stone-800 uppercase tracking-wider text-[10px]">${t('customTermsTitle')}</div>
          <p>• ${t('customTerm1')}</p>
          <p>• ${t('customTerm2')}</p>
        </div>
        <div class="flex items-center justify-between pt-1">
          <span class="font-bold text-base">${formatRp(getCustomBoxPrice())}</span>
          <button onclick="addCustomBoxToBag()" class="px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold">${t('addCustomBtn')}</button>
        </div>
      </div>
    </div>
    <div class="bg-white rounded-2xl border border-stone-200 shadow-sm p-4 space-y-3 mt-2">
      <div>
        <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold uppercase tracking-wider">${t('corpBadge')}</span>
        <h3 class="font-serif text-xl font-semibold text-stone-900 mt-1.5">${t('corpTitle')}</h3>
        <p class="text-xs text-stone-500 mt-1 leading-relaxed">${t('corpSub')}</p>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">${t('corpPkgLabel')}</label>
          <select onchange="state.corpQuote.pkg=this.value" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs">
            ${HAMPERS.map(h => `<option ${state.corpQuote.pkg===h.name?'selected':''}>${esc(h.name)}</option>`).join('')}
            <option ${state.corpQuote.pkg==='Mixed Corporate Assortment'?'selected':''}>Mixed Corporate Assortment</option>
          </select>
        </div>
        <div>
          <label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">${t('corpQtyLabel')}</label>
          <select onchange="state.corpQuote.qty=this.value" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs">
            ${['10–24 boxes','25–49 boxes','50–99 boxes','100+ boxes'].map(q => `<option ${state.corpQuote.qty===q?'selected':''}>${q}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <input id="corp-company" type="text" value="${esc(state.corpQuote.company)}" oninput="state.corpQuote.company=this.value" placeholder="${t('corpCompanyPlaceholder')}" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" />
        <input id="corp-date" type="text" value="${esc(state.corpQuote.date)}" oninput="state.corpQuote.date=this.value" placeholder="${t('corpDatePlaceholder')}" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" />
      </div>
      <select onchange="state.corpQuote.branding=this.value" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs">
        <option value="Standard Baduy Forest Ribbon" ${state.corpQuote.branding==='Standard Baduy Forest Ribbon'?'selected':''}>${t('corpBrandOpt1')}</option>
        <option value="Custom Logo Card & Sleeve" ${state.corpQuote.branding==='Custom Logo Card & Sleeve'?'selected':''}>${t('corpBrandOpt2')}</option>
        <option value="Multi-Address VIP Delivery" ${state.corpQuote.branding==='Multi-Address VIP Delivery'?'selected':''}>${t('corpBrandOpt3')}</option>
      </select>
      <button type="button" onclick="sendCorporateQuote()" class="w-full py-3 rounded-xl bg-forest text-white text-xs font-semibold shadow-sm active:scale-95 transition">${t('corpQuoteBtn')}</button>
    </div>`;
}

function addCustomBoxToBag() {
  const isIvory = state.customBox.style === 'ivory', note = state.customBox.note.trim();
  const id = `custom-${state.customBox.style}-${state.customBox.jar1}-${state.customBox.jar2}-${note}`;
  const found = state.bag.find(i => i.id === id);
  if (found) found.qty += 1;
  else state.bag.push({id, name:`${isIvory?'Embossed Ivory Duo Box':'Matte Black Duo Box'} (${state.customBox.jar1} + ${state.customBox.jar2})${note?` • Note: "${note}"`:''}`, price:getCustomBoxPrice(), image:isIvory?'h-ivory-1.jpg':'h-duo-classic.jpg', qty:1});
  saveState(); updateBagBadge(); showToast(`Custom Duo Box ${t('addedToBag')}`);
}

function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  document.getElementById('detail-modal-body').innerHTML = `
    <div class="relative aspect-[4/5] max-h-80 w-full bg-stone-900 rounded-2xl overflow-hidden">
      <img src="${p.image}" alt="${esc(pName(p))}" class="w-full h-full object-cover object-top" />
      <button onclick="closeDetailModal()" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-stone-800 flex items-center justify-center shadow">✕</button>
    </div>
    <div class="pt-4">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${p.flavor==='Red'?'bg-amber-100 text-amber-900':'bg-emerald-100 text-forest'}">${p.flavor} • ${p.packaging} • ${p.weight}</span>
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-forest border border-forest/20">🔬 Lab-Tested • ☪ 100% Halal</span>
      </div>
      <h2 class="font-serif text-2xl font-semibold text-stone-900 mt-2">${esc(pName(p))}</h2>
      <p class="text-xs font-medium text-stone-600 mt-0.5">${esc(pNectar(p))}</p>
      <p class="text-sm text-stone-500 mt-2 leading-relaxed">${esc(pDesc(p))}</p>
      <div class="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between">
        <span class="text-xl font-bold">${formatRp(p.price)}</span>
        <button onclick="addToBag('${p.id}','product');closeDetailModal()" class="px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold">${t('addToBag')}</button>
      </div>
    </div>`;
  document.getElementById('detail-modal').classList.remove('hidden');
}

function openHamperModal(id, idx=0) {
  const h = HAMPERS.find(x => x.id === id); if (!h) return;
  const thumbs = h.images.length > 1 ? `<div class="flex gap-2 mt-3">${h.images.map((s,i) => `<button onclick="openHamperModal('${h.id}',${i})" class="w-16 h-16 rounded-xl overflow-hidden border-2 ${i===idx?'border-forest':'border-transparent opacity-60'}"><img src="${s}" class="w-full h-full object-cover" /></button>`).join('')}</div>` : '';
  document.getElementById('detail-modal-body').innerHTML = `
    <div class="relative aspect-[4/3] w-full bg-stone-900 rounded-2xl overflow-hidden">
      <img src="${h.images[idx]||h.images[0]}" alt="${esc(pName(h))}" class="w-full h-full object-cover" />
      <button onclick="closeDetailModal()" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-stone-800 flex items-center justify-center shadow">✕</button>
    </div>${thumbs}
    <div class="pt-4">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-forest">${h.badge}</span>
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-forest border border-forest/20">🔬 Lab-Tested • ☪ 100% Halal</span>
      </div>
      <h2 class="font-serif text-2xl font-semibold text-stone-900 mt-2">${esc(pName(h))}</h2>
      <p class="text-sm text-stone-500 mt-2 leading-relaxed">${esc(pDesc(h))}</p>
      <div class="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between">
        <span class="text-xl font-bold">${formatRp(h.price)}</span>
        <button onclick="addToBag('${h.id}','hamper');closeDetailModal()" class="px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold">${t('addToBag')}</button>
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
  saveState(); updateBagBadge(); showToast(`${pName(item)} ${t('addedToBag')}`);
}

function reorderOrder(idx) {
  const o = state.orders[idx];
  if (!o) return;
  let addedCount = 0;

  if (Array.isArray(o.rawItems) && o.rawItems.length) {
    o.rawItems.forEach(ri => {
      const found = state.bag.find(i => i.id === ri.id);
      if (found) found.qty += (ri.qty || 1);
      else state.bag.push({ id: ri.id, name: ri.name, price: ri.price, image: ri.image, qty: ri.qty || 1 });
      addedCount += (ri.qty || 1);
    });
  } else if (o.items) {
    const parts = String(o.items).split(',').map(s => s.trim()).filter(Boolean);
    parts.forEach(part => {
      const m = part.match(/^(.*?)\s*[×x]\s*(\d+)$/i);
      const itemName = m ? m[1].trim() : part;
      const qty = m ? Math.max(1, parseInt(m[2], 10)) : 1;
      const catalogItem = [...PRODUCTS, ...HAMPERS].find(c =>
        c.name.toLowerCase() === itemName.toLowerCase() ||
        itemName.toLowerCase().startsWith(c.name.toLowerCase())
      );
      if (catalogItem) {
        const found = state.bag.find(i => i.id === catalogItem.id);
        if (found) found.qty += qty;
        else state.bag.push({
          id: catalogItem.id,
          name: catalogItem.name,
          price: catalogItem.price,
          image: catalogItem.images ? catalogItem.images[0] : catalogItem.image,
          qty
        });
        addedCount += qty;
      }
    });
  }

  saveState();
  updateBagBadge();
  if (addedCount > 0) {
    openBagModal();
    showToast(state.lang === 'id' ? `${addedCount} item dimasukkan kembali ke tas!` : `${addedCount} item(s) added back to bag!`);
  } else {
    showToast(state.lang === 'id' ? 'Item pesanan tidak ditemukan di katalog' : 'Could not match past items');
  }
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
    body.innerHTML = `<div class="text-center py-12"><p class="font-serif text-lg text-stone-700">${t('bagEmpty')}</p><button onclick="closeBagModal()" class="mt-4 px-5 py-2.5 rounded-full bg-forest text-white text-xs font-semibold">${t('browseCatalog')}</button></div>`;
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
        <div class="flex items-center gap-3 bg-stone-50 p-2 rounded-xl border border-stone-200">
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
      <div class="bg-stone-50 rounded-xl p-3 border border-stone-200 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-forest">${t('recipientHeader')}</div>
        <div class="grid grid-cols-2 gap-2">
          <input id="checkout-name" type="text" value="${esc(fullName)}" placeholder="${t('recipientNamePh')}" class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
          <input id="checkout-phone" type="tel" value="${esc(state.profile.phone)}" oninput="state.profile.phone=this.value;saveState()" placeholder="${t('whatsappPh')}" class="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs" />
        </div>
        <textarea id="checkout-address" rows="2" oninput="state.profile.address=this.value;saveState()" placeholder="${t('addressPh')}" class="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs resize-none">${esc(state.profile.address)}</textarea>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <select onchange="state.courier=this.value;renderBagModal()" class="rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs">
          ${COURIERS.map(c => `<option value="${c.id}" ${state.courier===c.id?'selected':''}>${c.name} (${promo?.freeShipping?t('free'):formatRp(c.fee)})</option>`).join('')}
        </select>
        <select onchange="state.payment=this.value" class="rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs">
          ${PAYMENTS.map(p => `<option ${state.payment===p?'selected':''}>${p}</option>`).join('')}
        </select>
      </div>
      ${promo ? `<div class="flex items-center justify-between bg-emerald-50 border border-forest/25 rounded-xl px-3 py-2 text-xs"><span><strong class="text-forest">${promo.code}</strong> (${promo.discount}% OFF${promo.freeShipping?` + ${t('free')} ${t('delivery')}`:''})</span><button type="button" onclick="removePromoCode('bag')" class="font-bold text-stone-500">✕</button></div>` : `<div class="flex gap-2"><input id="bag-promo-input" type="text" placeholder="${t('promoPh')}" class="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs uppercase" /><button type="button" onclick="applyPromoCode(document.getElementById('bag-promo-input').value,'bag')" class="px-4 py-2 rounded-xl bg-stone-800 text-white text-xs font-semibold">${t('apply')}</button></div>`}
      <div class="bg-stone-50 rounded-xl p-3 space-y-1 text-xs">
        <div class="flex justify-between text-stone-600"><span>${t('subtotal')}</span><span>${formatRp(subtotal)}</span></div>
        ${promo ? `<div class="flex justify-between text-forest font-medium"><span>${t('promoLabel')} (${promo.code})</span><span>−${formatRp(discount)}</span></div>` : ''}
        <div class="flex justify-between text-stone-600"><span>${t('delivery')} (${courier.name})</span><span>${shipping===0?t('free'):formatRp(shipping)}</span></div>
        <div class="flex justify-between font-bold text-sm text-stone-900 pt-1 border-t border-stone-200"><span>${t('total')}</span><span>${formatRp(total)}</span></div>
      </div>
      <div class="rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-[11px] text-stone-600 leading-relaxed">
        <strong>Safe Payment & Privacy:</strong> ${t('safePayNote')}
      </div>
      <button onclick="placeOrder()" class="w-full py-3.5 rounded-full bg-forest text-white text-sm font-semibold shadow-md active:scale-95 transition">${t('placeOrderBtn')} • ${formatRp(total)}</button>
    </div>`;
}

function placeOrder() {
  if (!state.bag.length) return;
  const recipientName = (document.getElementById('checkout-name')?.value||'').trim();
  const address = state.profile.address.trim();
  if (!recipientName) return showToast(state.lang === 'id' ? 'Masukkan nama penerima' : 'Please enter recipient name');
  if (!address) return showToast(state.lang === 'id' ? 'Masukkan alamat pengiriman lengkap' : 'Please enter full delivery address');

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
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    memberNo: state.member?.cardNo || '', recipientName, recipientPhone: state.profile.phone.trim(),
    customerEmail: state.profile.email || '', address,
    items: state.bag.map(i => `${i.name} ×${i.qty}`).join(', '),
    rawItems: state.bag.map(i => ({ id: i.id, name: i.name, price: i.price, image: i.image, qty: i.qty })),
    promoCode: promo ? promo.code : '',
    discountAmount: discount,
    discountText: promo ? `−${formatRp(discount)} (${promo.discount}% OFF)` : '',
    shippingText: shipping === 0 ? 'FREE' : formatRp(shipping), courier: courier.name, payment: state.payment,
    status: 'preparing', resi: '', subtotal, total
  };
  state.orders.unshift(order);
  state.bag = [];
  evaluateAutoTierUpgrade(true);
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
  if (!fn || !ph) return showToast(state.lang === 'id' ? 'Masukkan nama depan dan nomor WhatsApp' : 'Please enter your first name and WhatsApp number');
  state.profile.firstName = fn; state.profile.lastName = ln; state.profile.phone = ph;
  if (!state.member) state.member = {cardNo: generateMemberNo(), joinedDate: new Date().toLocaleDateString('en-GB',{month:'short',year:'numeric'})};
  if (!state.promoCode) state.promoCode = 'BADUYFH10';
  evaluateAutoTierUpgrade(false);
  saveState(); syncProfileToCloud(); renderClub();
  showToast(`Welcome ${fn}! Membership Card & discount unlocked.`);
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
  if (!state.recycle.files.length) return showToast(state.lang === 'id' ? 'Unggah foto botol kosong terlebih dahulu' : 'Please upload a photo of your clean empty bottles first');
  const r = state.recycle;
  const rewardChosen = r.reward;
  const breakdown = [
    r.g900 ? `• 900g Glass Bottle: ${r.g900} pcs (${r.g900*10} pts)` : null,
    r.g460 ? `• 460g Glass Bottle: ${r.g460} pcs (${r.g460*7} pts)` : null,
    r.g280 ? `• 280g Glass Jar: ${r.g280} pcs (${r.g280*5} pts)` : null,
    r.pet ? `• PET Plastic Bottle: ${r.pet} pcs (${r.pet*5} pts)` : null
  ].filter(Boolean).join('\n');

  const claimRecord = {
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    points: pts,
    reward: rewardChosen,
    summary: breakdown.replace(/\n/g, ' • ')
  };
  state.recycleHistory.unshift(claimRecord);

  pushToCloud({
    action: 'logRecycle',
    claim: {
      memberName: getFullName(),
      cardNo: state.member?.cardNo || '',
      phone: state.profile.phone || '',
      email: state.profile.email || '',
      g900: r.g900, g460: r.g460, g280: r.g280, pet: r.pet,
      points: pts, reward: rewardChosen
    }
  });

  state.recycle = { g900: 0, g460: 0, g280: 0, pet: 0, reward: rewardChosen, photos: [], files: [] };
  saveState();
  renderClub();

  const msg = [
    'Hello Baduy Forest Honey! I would like to claim my Bottle Recycling Reward:','',
    `*Member Name:* ${getFullName()}`,
    state.member ? `*Membership Card:* ${state.member.cardNo}` : null,
    state.profile.phone ? `*WhatsApp:* ${state.profile.phone}` : null,
    `*Total Points:* ${pts} pts`,
    `*Chosen Free Reward:* 1× ${rewardChosen}`,'',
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
  const loyalty = getLoyaltyStats();

  const memberSection = state.member ? `${renderMemberCardHtml()}<button onclick="shareMemberCard()" class="w-full py-2.5 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-forest shadow-sm">${t('shareCardBtn')}</button>` : `
    <div class="bg-white rounded-2xl border-2 border-forest/25 p-4 space-y-3 shadow-sm">
      <div><span class="text-[10px] font-bold uppercase tracking-widest text-forest">${t('freeMembershipTag')}</span><h3 class="font-serif text-xl font-semibold text-stone-900 mt-0.5">${t('joinTitle')}</h3><p class="text-xs text-stone-500 mt-1">${t('joinSub')}</p></div>
      <div class="grid grid-cols-2 gap-2"><input id="join-fname" type="text" value="${esc(state.profile.firstName)}" placeholder="${t('firstNamePh')}" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" /><input id="join-lname" type="text" value="${esc(state.profile.lastName)}" placeholder="${t('lastNamePh')}" class="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" /></div>
      <input id="join-phone" type="tel" value="${esc(state.profile.phone)}" placeholder="${t('joinWhatsappPh')}" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs" />
      <button onclick="joinApiaryClub()" class="w-full py-3 rounded-xl bg-forest text-white text-xs font-semibold shadow-sm active:scale-95 transition">${t('joinBtn')}</button>
    </div>`;

  const promoSection = promo ? `<div class="bg-forest text-white rounded-2xl p-4 flex items-center justify-between shadow-sm"><div><span class="text-[10px] uppercase tracking-widest text-emerald-200/80 font-bold">${t('activePromoTag')}</span><h3 class="font-serif text-2xl font-semibold">${promo.code} (${promo.discount}% OFF)</h3><p class="text-xs text-emerald-100/85">${promo.label}${promo.freeShipping?` • ${t('free')} ${t('delivery')}`:''}</p></div><button onclick="removePromoCode('club')" class="px-3.5 py-1.5 rounded-full bg-white/15 text-xs font-semibold">${t('remove')}</button></div>` : `<div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-2.5 shadow-sm"><div class="text-[10px] font-bold uppercase tracking-widest text-forest">${t('inviteCodeTag')}</div><div class="flex gap-2"><input id="club-code-input" type="text" placeholder="${t('enterPromoPh')}" class="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs uppercase font-semibold" /><button onclick="applyPromoCode(document.getElementById('club-code-input').value,'club')" class="px-5 py-2.5 rounded-xl bg-stone-800 text-white text-xs font-semibold">${t('apply')}</button></div></div>`;

  const tierUpgradeSection = `
    <div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3 shadow-sm">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-widest text-forest">${t('tierPathTag')}</span>
          <h3 class="font-serif text-xl font-semibold text-stone-900 mt-0.5">${t('tierPathTitle')}</h3>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-forest text-xs font-bold shrink-0">${formatRp(loyalty.totalSpend)}</span>
      </div>
      <div class="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
        <div class="h-full bg-forest transition-all duration-300" style="width:${loyalty.progressPct}%"></div>
      </div>
      <p class="text-xs text-stone-600 leading-relaxed">
        ${loyalty.nextTier
          ? `<strong>${formatRp(loyalty.remainingSpend)}</strong> ${t('tierNextPrompt')} <strong>${loyalty.nextTier.name} (${loyalty.nextTier.discount}% OFF + ${t('free')} ${t('delivery')})</strong>.`
          : `✓ ${t('tierMaxReached')}`}
      </p>
      <div class="grid grid-cols-3 gap-1.5 text-center pt-1">
        ${CLUB_TIERS.map(ct => {
          const reached = loyalty.totalSpend >= ct.minSpend || promo?.tierId === ct.id;
          return `<div class="p-2 rounded-xl border ${reached?'border-forest bg-emerald-50':'border-stone-200 bg-stone-50'}">
            <div class="text-[10px] font-bold ${reached?'text-forest':'text-stone-500'}">${ct.discount}% OFF</div>
            <div class="text-[11px] font-semibold text-stone-900 truncate mt-0.5">${ct.name}</div>
            <div class="text-[9px] text-stone-400 mt-0.5">${ct.minSpend===0?'Member':formatRp(ct.minSpend)}</div>
          </div>`;
        }).join('')}
      </div>
    </div>`;

const recycleSection = `
    <div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3 shadow-sm">
      <div class="flex items-start justify-between gap-2">
        <div><span class="text-[10px] font-bold uppercase tracking-widest text-forest">${t('ecoTag')}</span><h3 class="font-serif text-xl font-semibold text-stone-900 mt-0.5">${t('ecoTitle')}</h3><p class="text-xs text-stone-500 mt-0.5">${t('ecoSub')}</p></div>
        <span class="px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${pts>=100?'bg-emerald-100 text-forest':'bg-stone-100 text-stone-700'}">${pts} / 100 pts</span>
      </div>
      <div class="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden"><div class="h-full bg-forest transition-all duration-300" style="width:${pct}%"></div></div>
      <div class="space-y-2 text-xs">
        ${[['g900','900g Glass Bottle (10 pts • 10 = 100 pts)'],['g460','460g Glass Bottle (7 pts • 15 = 105 pts)'],['g280','280g Glass Jar (5 pts • 20 = 100 pts)'],['pet','PET Plastic Bottle Any Size (5 pts • 20 = 100 pts)']].map(([k,l]) => `<div class="flex items-center justify-between bg-stone-50 px-3 py-2 rounded-xl border border-stone-200"><span class="text-stone-700 font-medium text-[11px] pr-2">${l}</span><div class="flex items-center gap-2 shrink-0"><button onclick="adjRecycle('${k}',-1)" class="w-6 h-6 rounded-full bg-white border text-xs font-bold">−</button><span class="w-5 text-center font-bold">${state.recycle[k]}</span><button onclick="adjRecycle('${k}',1)" class="w-6 h-6 rounded-full bg-forest text-white text-xs font-bold">+</button></div></div>`).join('')}
      </div>
      <div class="grid grid-cols-2 gap-2">
        <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">${t('freeChoiceLabel')}</label><select onchange="state.recycle.reward=this.value" class="w-full rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs"><option ${state.recycle.reward==='Red Honey 140g'?'selected':''}>Red Honey 140g</option><option ${state.recycle.reward==='Black Honey 140g'?'selected':''}>Black Honey 140g</option></select></div>
        <div><label class="block text-[10px] font-bold uppercase text-stone-500 mb-1">${t('photoProofLabel')}</label><label class="w-full py-2 px-3 rounded-xl border border-dashed border-forest bg-emerald-50 text-forest text-xs font-semibold flex items-center justify-center cursor-pointer">📷 ${state.recycle.files.length?`${state.recycle.files.length} Photo(s)`:t('uploadPhoto')}<input type="file" accept="image/*" multiple onchange="handleRecyclePhotos(this)" class="hidden" /></label></div>
      </div>
      ${state.recycle.photos.length ? `<div class="flex gap-2 overflow-x-auto py-1">${state.recycle.photos.map(src => `<img src="${src}" class="w-14 h-14 rounded-xl object-cover border border-stone-200 shrink-0" />`).join('')}</div>` : ''}
      <button onclick="claimRecycleReward()" class="w-full py-3 rounded-xl ${pts>=100?'bg-forest text-white shadow-sm':'bg-stone-200 text-stone-500'} text-xs font-semibold transition">${pts>=100?`${t('claimBtnReady')} ${state.recycle.reward} via WhatsApp →`:`${100-pts} ${t('claimBtnWait')}`}</button>
      <p class="text-[10px] text-stone-400 leading-relaxed">${t('ecoFootnote')}</p>
    </div>`;

  const tiersHtml = CLUB_TIERS.map(ct => {
    const unlocked = promo?.tierId === ct.id || loyalty.totalSpend >= ct.minSpend;
    const descText = state.lang === 'id' ? ct.descId : ct.desc;
    return `<div class="bg-white rounded-2xl p-4 relative ${unlocked?'border-2 border-forest shadow-sm':'border border-stone-200'}">${ct.popular?'<span class="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-forest text-white text-[10px] font-bold">POPULAR</span>':''}<div class="flex items-start justify-between"><div><span class="text-[11px] font-semibold text-stone-400">${ct.tier}</span><h3 class="font-serif text-xl font-semibold">${ct.name}</h3></div><span class="text-lg font-bold text-forest">${ct.discount}% OFF</span></div><p class="text-xs text-stone-500 mt-1">${descText}</p><div class="mt-3 pt-2 border-t border-stone-100 text-[11px] font-semibold ${unlocked?'text-forest':'text-stone-400'}">${unlocked?`✓ ${t('unlockedWith')} ${promo?.code || ct.name}`:`🔒 ${t('lockedHint')}`}</div></div>`;
  }).join('');

  el.innerHTML = `${memberSection}${promoSection}${tierUpgradeSection}${recycleSection}${tiersHtml}`;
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

function askOrderStatusWa(idx) {
  const o = state.orders[idx];
  if (!o) return;
  openOfficialWhatsApp(`Hello Baduy Forest Honey! Could you share the OTW / Resi status for my order ${o.id}?`);
}

function openOrderResiLink(idx) {
  const o = state.orders[idx];
  if (o?.resi && o.resi.startsWith('http')) window.open(o.resi, '_blank', 'noopener');
}

function renderAccount() {
  const el = document.getElementById('account-content'); if (!el) return;
  const promo = getActivePromo(), p = state.profile, fullName = getFullName();
  const loyalty = getLoyaltyStats();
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
          ${p.phone?`<p class="text-xs text-stone-600 font-medium mt-0.5">📱 ${esc(p.phone)}</p>`:`<p class="text-[11px] text-amber-700 mt-0.5">${t('addWaPrompt')}</p>`}
          <div class="flex flex-wrap items-center gap-1.5 mt-2">
            ${p.googleVerified?`<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-forest text-[10px] font-bold">✓ Google Verified</span>`:''}
            ${state.member?`<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold">Card: ${esc(state.member.cardNo)}</span>`:''}
            ${syncStatusBadge}
          </div>
        </div>
        <button onclick="openEditProfileModal()" class="px-3 py-1.5 rounded-full border border-stone-200 bg-stone-50 text-[11px] font-semibold text-stone-800 shrink-0">${t('editBtn')}</button>
      </div>
      ${!p.googleVerified ? `<div class="px-4 pb-3 pt-1 border-t border-stone-100 space-y-2"><div class="text-[10px] font-bold uppercase tracking-wider text-stone-400 text-center">${t('linkGoogleTitle')}</div><div id="google-btn-wrap" class="flex justify-center"><button onclick="if(window.google?.accounts?.id){renderGoogleButton();}else{showToast('Loading Google Sign-In...');}" class="w-full py-2 px-4 rounded-full border border-stone-300 bg-white flex items-center justify-center gap-2 text-xs font-semibold text-stone-800"><span class="font-bold text-blue-600">G</span> ${t('continueGoogle')}</button></div><button onclick="openRestoreAccountModal()" class="w-full text-center text-xs font-semibold text-forest pt-0.5">${t('restoreLink')}</button></div>` : `<div class="px-4 py-2 bg-stone-50 border-t border-stone-100 flex items-center justify-between text-[11px]"><button onclick="syncFromCloud({manual:true})" class="font-semibold text-forest">${t('syncNow')}</button><button onclick="signOutGoogle()" class="font-semibold text-stone-600">${t('signOut')}</button></div>`}
      <div onclick="switchTab('club')" class="bg-amber-100 border-t border-amber-200 px-4 py-2.5 flex items-center justify-between cursor-pointer">
        <span class="text-xs font-semibold text-amber-950">★ ${state.member?`${t('viewCardBanner')} (${state.member.cardNo})`:t('joinBanner')}</span><span class="text-xs font-bold text-amber-900">→</span>
      </div>
    </div>`;
  const menuCard = `
    <div class="bg-white rounded-2xl border border-stone-200 divide-y divide-stone-100 shadow-sm overflow-hidden">
      <button onclick="openEditProfileModal()" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div><div class="text-xs font-semibold text-stone-900">${t('menuPersonal')}</div><div class="text-[11px] text-stone-400 line-clamp-1">${p.address?esc(p.address):t('menuPersonalSub')}</div></div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="openRestoreAccountModal()" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div><div class="text-xs font-semibold text-stone-900">${t('menuSync')}</div><div class="text-[11px] text-stone-400">${t('menuSyncSub')}</div></div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="switchTab('club')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div><div class="text-xs font-semibold text-stone-900">${t('menuClub')}</div><div class="text-[11px] text-stone-400">${promo?`Active: ${promo.code} (${promo.discount}% OFF)`:t('menuClubSubDefault')}</div></div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="openPurityHalalModal()" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div><div class="text-xs font-semibold text-stone-900">🔬 ${t('trustTitle')} • ☪</div><div class="text-[11px] text-stone-400">${t('trustSub')}</div></div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="openInfoModal('${t('menuTerms')}','<p><strong>1. Authentic Harvest:</strong> All Baduy Forest Honey is raw, unheated, lab-tested, and 100% Halal wild-harvested from Banten, West Java.</p><p><strong>2. Orders & Payment:</strong> Orders are confirmed via official WhatsApp (0813-2161-5334) prior to dispatch.</p><p><strong>3. Recycling Rewards:</strong> 100 points from clean empty Baduy containers redeems 1× 140g Red or Black Honey.</p>')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div class="text-xs font-semibold text-stone-900">${t('menuTerms')}</div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="openInfoModal('${t('menuPrivacy')}','<p><strong>Account Protection:</strong> Linking your Google account and +62 WhatsApp number keeps your membership and orders verified across devices.</p><p><strong>Safe Payments:</strong> We never ask for card numbers, PINs, or OTPs inside this app.</p>')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div class="text-xs font-semibold text-stone-900">${t('menuPrivacy')}</div><span class="text-stone-400 text-sm">›</span></button>
      <button onclick="openOfficialWhatsApp('Hello Baduy Forest Honey! I need help with my account or order.')" class="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-stone-50"><div class="text-xs font-semibold text-stone-900">${t('menuHelp')}</div><span class="text-stone-400 text-sm">›</span></button>
    </div>`;

  const activityStatsBar = `
    <div class="grid grid-cols-3 gap-2">
      <div class="bg-stone-50 rounded-xl p-2.5 text-center border border-stone-200">
        <div class="text-[10px] font-bold uppercase text-stone-400">${t('statOrders')}</div>
        <div class="text-sm font-bold text-stone-900 mt-0.5">${loyalty.totalOrders}</div>
      </div>
      <div class="bg-emerald-50 rounded-xl p-2.5 text-center border border-forest/20">
        <div class="text-[10px] font-bold uppercase text-forest">${t('statSaved')}</div>
        <div class="text-xs font-bold text-forest mt-0.5">${formatRp(loyalty.totalSaved)}</div>
      </div>
      <div class="bg-stone-50 rounded-xl p-2.5 text-center border border-stone-200">
        <div class="text-[10px] font-bold uppercase text-stone-400">${t('statSpend')}</div>
        <div class="text-xs font-bold text-stone-900 mt-0.5">${formatRp(loyalty.totalSpend)}</div>
      </div>
    </div>`;

  const ordersHtml = state.orders.map((o, idx) => {
    const isOtw = o.status === 'otw';
    const savedAmt = parseDiscountAmount(o);
    return `<div class="bg-stone-50 rounded-xl p-3 border border-stone-200 space-y-1.5">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="text-xs font-bold">${esc(o.id)}</span>
          ${o.date ? `<span class="text-[10px] text-stone-400">• ${esc(o.date)}</span>` : ''}
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isOtw?'bg-emerald-100 text-forest':'bg-amber-100 text-amber-900'}">${isOtw?t('statusOtw'):t('statusPrep')}</span>
        </div>
        <span class="text-xs font-bold">${formatRp(o.total)}</span>
      </div>
      <p class="text-[11px] text-stone-600">${esc(o.items)}</p>
      ${o.promoCode ? `
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="inline-block px-2 py-0.5 rounded bg-emerald-100 text-forest text-[10px] font-bold">🏷️ ${esc(o.promoCode)}</span>
          ${savedAmt > 0 ? `<span class="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold">${t('savedLabel')} ${formatRp(savedAmt)}</span>` : ''}
          ${o.shippingText === 'FREE' ? `<span class="inline-block px-2 py-0.5 rounded bg-emerald-50 text-forest text-[10px] font-semibold">✓ ${t('free')} ${t('delivery')}</span>` : ''}
        </div>` : ''}
      ${o.resi?`<p class="text-[11px] font-mono font-semibold text-forest">📦 Resi / Track: ${esc(o.resi)}</p>`:''}
      ${o.address?`<p class="text-[11px] text-stone-500">📍 ${esc(o.recipientName)} — ${esc(o.address)}</p>`:''}
      <div class="flex items-center justify-between pt-1.5 border-t border-stone-200 text-[11px]">
        <span class="text-stone-400 truncate pr-2">${esc(o.courier)} • ${esc(o.payment)}</span>
        <div class="flex items-center gap-2.5 shrink-0">
          <button type="button" onclick="reorderOrder(${idx})" class="px-2.5 py-1 rounded-full bg-white border border-stone-200 text-stone-800 font-semibold">${t('reorderBtn')}</button>
          ${isOtw&&o.resi&&o.resi.startsWith('http')
            ? `<button type="button" onclick="openOrderResiLink(${idx})" class="text-forest font-semibold">${t('liveMap')}</button>`
            : `<button type="button" onclick="askOrderStatusWa(${idx})" class="text-forest font-semibold">${isOtw?t('trackWa'):t('askOtwWa')}</button>`}
        </div>
      </div>
    </div>`;
  }).join('');

const recycleActivityHtml = state.recycleHistory.map(rh => `
    <div class="bg-emerald-50 rounded-xl p-3 border border-forest/20 space-y-1">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold text-forest">♻️ ${t('recycleActivityTitle')}</span>
        <span class="text-[10px] text-stone-400">${esc(rh.date)}</span>
      </div>
      <p class="text-[11px] text-stone-700"><strong>${rh.points} pts</strong> → Free <strong>${esc(rh.reward)}</strong></p>
      <p class="text-[10px] text-stone-500">${esc(rh.summary)}</p>
    </div>`).join('');

  const combinedActivity = (ordersHtml || recycleActivityHtml)
    ? `${ordersHtml}${recycleActivityHtml}`
    : `<p class="text-xs text-stone-400 py-4 text-center">${t('noOrders')}</p>`;

  el.innerHTML = `${profileHeader}${state.member?renderMemberCardHtml():''}${menuCard}<div class="bg-white rounded-2xl border border-stone-200 p-4 space-y-3 shadow-sm"><div class="flex items-center justify-between"><div class="text-[11px] font-bold uppercase text-stone-700">${t('activityTitle')}</div>${cloudReady?`<button onclick="syncFromCloud({manual:true})" class="text-[10px] font-semibold text-forest">${t('refreshStatus')}</button>`:''}</div>${activityStatsBar}${combinedActivity}</div><div class="text-center space-y-1 pt-1"><p class="text-[11px] text-stone-400">Baduy Forest Honey • App Version 2.6</p><button onclick="openSellerOtwModal()" class="text-[10px] text-stone-400 underline">${t('sellerOtwBtn')}</button></div>`;
  if (!p.googleVerified) renderGoogleButton();
}

function showToast(msg) {
  let tEl = document.getElementById('bf-toast');
  if (!tEl) { tEl = document.createElement('div'); tEl.id = 'bf-toast'; tEl.className = 'fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-medium shadow-lg transition-opacity pointer-events-none text-center max-w-xs'; document.body.appendChild(tEl); }
  tEl.textContent = msg; tEl.style.opacity = '1'; clearTimeout(window._bfT); window._bfT = setTimeout(() => { tEl.style.opacity = '0'; }, 2400);
}

function initApp() {
  injectThemeStyles();
  applyThemeAndLang();
  evaluateAutoTierUpgrade(false);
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
