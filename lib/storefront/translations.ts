export type Language = 'id' | 'en' | 'ja' | 'zh' | 'th';

export interface LanguageOption {
  code: Language;
  label: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'id', label: 'ID' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: 'JP' },
  { code: 'zh', label: 'CN' },
  { code: 'th', label: 'TH' },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TranslationSchema {
  // Navigation & Micro Bar
  badge21: string;
  navGuarantee: string;
  navHours: string;
  searchPlaceholder: string;
  searchHint: string;
  searchNoResults: string;
  cart: string;
  collections: string;
  all: string;

  // Hero
  heroCurated: string;
  heroTitle: string;
  heroDesc: string;
  heroBadge1: string;
  heroBadge2: string;
  heroBadge3: string;
  heroExploreBtn: string;
  heroConsultBtn: string;
  vodkaHighlight: string;
  whiskeyHighlight: string;

  // Catalog & Filters
  catalogBadge: string;
  allDrinksTitle: string;
  collectionTitle: string;
  catalogSubtitle: string;
  homePicksTitle: string;
  homePicksSubtitle: string;
  viewAllProducts: string;
  fullCatalogBadge: string;
  fullCatalogTitle: string;
  backHome: string;
  showingLabel: string;
  productsLabel: string;
  filterTitle: string;
  productsCount: string;
  resetFilter: string;
  abvLabel: string;
  sortPopular: string;
  sortRating: string;
  sortPriceAsc: string;
  sortPriceDesc: string;
  sortAbvDesc: string;
  sortAbvAsc: string;
  sortNameAsc: string;
  sortNameDesc: string;
  brandLabel: string;
  allBrands: string;
  advancedFilter: string;
  priceRange: string;
  originLabel: string;
  allOrigins: string;
  inStockOnly: string;
  noProductsMatch: string;
  noProductsDesc: string;
  showAllDrinksBtn: string;

  // Product Card
  viewDetails: string;
  inStock: string;
  outOfStock: string;
  addToCart: string;

  // Add to Cart Modal
  modalTitle: string;
  modalSubtitle: string;
  alcoholLevel: string;
  servingTemp: string;
  tasteProfile: string;
  quantity: string;
  stockAvailable: string;
  notesLabel: string;
  notesPlaceholder: string;
  totalPurchase: string;
  addedToCartSuccess: string;
  addToCartModalBtn: string;

  // Cart Drawer
  yourCart: string;
  clearCart: string;
  emptyCartTitle: string;
  emptyCartDesc: string;
  promoPlaceholder: string;
  usePromoBtn: string;
  removePromo: string;
  subtotal: string;
  promoDiscount: string;
  shipping: string;
  freeBadge: string;
  calculatedAtCheckout: string;
  total: string;
  checkoutBtn: string;
  orderWhatsAppBtn: string;

  // Checkout Modal
  checkoutModalTitle: string;
  orderSuccessTitle: string;
  thankYouOrder: string;
  orderReadyToProcess: string;
  orderCode: string;
  recipientName: string;
  cityArea: string;
  deliveryService: string;
  paymentMethod: string;
  sendWhatsAppBtn: string;
  finishBtn: string;
  recipientAndAddress: string;
  whatsappNumber: string;
  fullAddress: string;
  confirmAgeCheckout: string;
  confirmAgeCheckbox: string;
  agreePoliciesCheckout: string;
  policiesLink: string;
  buyingMeansAgree: string;
  totalPayment: string;
  confirmAndPayBtn: string;

  // Testimonials
  testimonialsBadge: string;
  testimonialsTitle: string;
  testimonialsDesc: string;
  writeReviewBtn: string;
  helpful: string;

  // FAQs
  faqBadge: string;
  faqTitle: string;
  faqDesc: string;
  faqs: FAQItem[];
  faqContactTitle: string;
  faqContactDesc: string;
  faqContactBtn: string;

  // Footer
  footerTagline: string;
  categoriesTitle: string;
  servicesContactTitle: string;
  footerWarning: string;
  footerCopyright: string;

  // Age Gate
  ageGateBadge: string;
  ageGateTitle: string;
  ageGateDesc: string;
  accessDenied: string;
  accessDeniedDesc: string;
  leavePage: string;
  confirmAgeBtn: string;
  denyAgeBtn: string;

  // PWA Modal
  pwaBadge: string;
  pwaTitle: string;
  pwaDesc: string;
  pwaInstallBtn: string;
  pwaDontShowAgain: string;
  pwaCloseBtn: string;
}

export const translations: Record<Language, TranslationSchema> = {
  id: {
    // Navigation & Micro Bar
    badge21: '21+ ONLY',
    navGuarantee: '100% Originalitas Terjamin • Pengiriman Dingin & Cepat',
    navHours: 'Operasional: 10:00 - 02:00 WIB',
    searchPlaceholder: 'Cari Vodka, Macallan, Corona, Soju, Wine...',
    searchHint: 'Ketik nama, brand, atau kategori minuman',
    searchNoResults: 'Tidak ada produk yang cocok',
    cart: 'Keranjang',
    collections: 'Koleksi',
    all: 'Semua Minuman',

    // Hero
    heroCurated: 'CURATED SPIRITS & LIQUOR',
    heroTitle: 'Katalog Eksklusif Whiskey, Vodka, Wine & Bir Dingin',
    heroDesc: 'Pilihan terlengkap botol minuman beralkohol original di Indonesia. Dikirim cepat dalam kondisi dingin optimal siap dinikmati.',
    heroBadge1: '100% Asli & Tersegel',
    heroBadge2: 'Express Cold Delivery',
    heroBadge3: '4.9/5 Ulasan Terpercaya',
    heroExploreBtn: 'Buka Katalog',
    heroConsultBtn: 'Konsultasi Party / Event',
    vodkaHighlight: 'Vodka Super-Premium',
    whiskeyHighlight: 'Single Malt & Blended',

    // Catalog & Filters
    catalogBadge: 'KATALOG RESMI TIPIS2',
    allDrinksTitle: 'Semua Koleksi Minuman',
    collectionTitle: 'Koleksi',
    catalogSubtitle: 'Pilih minuman original, lalu masukkan langsung ke keranjang belanja Anda.',
    homePicksTitle: 'Pilihan Minggu Ini',
    homePicksSubtitle: '20 produk pilihan. Lihat katalog lengkap untuk seluruh koleksi.',
    viewAllProducts: 'Lihat Semua Produk',
    fullCatalogBadge: 'KATALOG LENGKAP',
    fullCatalogTitle: 'Semua Koleksi Minuman',
    backHome: 'Beranda',
    showingLabel: 'Menampilkan',
    productsLabel: 'produk',
    filterTitle: 'Filter & Urutkan Katalog',
    productsCount: 'produk',
    resetFilter: 'Reset Filter',
    abvLabel: 'Kadar ABV%:',
    sortPopular: 'Paling Populer',
    sortRating: 'Rating Tertinggi',
    sortPriceAsc: 'Harga: Rendah ke Tinggi',
    sortPriceDesc: 'Harga: Tinggi ke Rendah',
    sortAbvDesc: 'Alkohol: Tinggi ke Rendah (% ABV)',
    sortAbvAsc: 'Alkohol: Rendah ke Tinggi (% ABV)',
    sortNameAsc: 'Nama: A-Z',
    sortNameDesc: 'Nama: Z-A',
    brandLabel: 'Brand',
    allBrands: 'Semua Brand',
    advancedFilter: 'Filter Lanjutan',
    priceRange: 'Rentang Harga',
    originLabel: 'Asal / Negara',
    allOrigins: 'Semua Asal',
    inStockOnly: 'Stok tersedia saja',
    noProductsMatch: 'Tidak Ada Minuman yang Sesuai',
    noProductsDesc: 'Coba kurangi kata kunci pencarian atau reset filter kadar alkohol / kategori Anda.',
    showAllDrinksBtn: 'Tampilkan Semua Minuman',

    // Product Card
    viewDetails: 'Lihat Detail',
    inStock: 'Tersedia',
    outOfStock: 'Stok Habis',
    addToCart: '+ Tambah',

    // Add to Cart Modal
    modalTitle: 'Pilih & Tambah ke Keranjang',
    modalSubtitle: 'Sesuaikan jumlah botol dan catatan pengiriman jika diperlukan.',
    alcoholLevel: 'Kadar Alkohol (ABV)',
    servingTemp: 'Saran Penyajian & Suhu',
    tasteProfile: 'Profil Rasa (Tasting Notes)',
    quantity: 'Jumlah Botol',
    stockAvailable: 'Stok Tersedia',
    notesLabel: 'Catatan Khusus Pengiriman / Pesanan',
    notesPlaceholder: 'Contoh: Minta es batu ekstra, jangan terlalu manis, bungkus kado rapi...',
    totalPurchase: 'Total Pembelian',
    addedToCartSuccess: 'berhasil ditambahkan ke keranjang!',
    addToCartModalBtn: 'Tambah ke Keranjang',

    // Cart Drawer
    yourCart: 'Keranjang Pesanan',
    clearCart: 'Kosongkan',
    emptyCartTitle: 'Keranjang Masih Kosong',
    emptyCartDesc: 'Temukan koleksi vodka, whiskey, wine, atau bir dingin favorit Anda di katalog kami.',
    promoPlaceholder: 'KODE PROMO (MISAL: CHEERS10)',
    usePromoBtn: 'Pakai',
    removePromo: 'Hapus',
    subtotal: 'Subtotal Produk',
    promoDiscount: 'Diskon Promo',
    shipping: 'Biaya Pengiriman Dingin',
    freeBadge: 'GRATIS',
    calculatedAtCheckout: 'Dihitung saat checkout',
    total: 'Total Tagihan',
    checkoutBtn: 'Lanjut ke Pembayaran',
    orderWhatsAppBtn: 'Pesan Cepat via WhatsApp',

    // Checkout Modal
    checkoutModalTitle: 'Pengiriman Dingin & Pembayaran',
    orderSuccessTitle: 'Pesanan Berhasil Dibuat',
    thankYouOrder: 'TERIMA KASIH ATAS PESANAN ANDA',
    orderReadyToProcess: 'Pesanan Siap Diproses & Dikirim',
    orderCode: 'Kode Pesanan',
    recipientName: 'Nama Lengkap Penerima',
    cityArea: 'Kota / Wilayah',
    deliveryService: 'Layanan Pengiriman',
    paymentMethod: 'Metode Pembayaran',
    sendWhatsAppBtn: 'Kirim Konfirmasi ke WhatsApp Admin',
    finishBtn: 'Selesai',
    recipientAndAddress: 'Data Penerima & Alamat Pengiriman',
    whatsappNumber: 'Nomor WhatsApp Aktif',
    fullAddress: 'Alamat Lengkap (Jalan, No. Rumah, Unit)',
    confirmAgeCheckout: 'Konfirmasi Usia 21+',
    confirmAgeCheckbox: 'Saya menyatakan bahwa saya telah berusia minimal 21 tahun dan bersedia menunjukkan kartu identitas (KTP/Passport) saat pesanan tiba.',
    agreePoliciesCheckout: 'Saya telah membaca dan setuju dengan',
    policiesLink: 'Aturan Pengiriman & Penukaran',
    buyingMeansAgree: 'Membeli = Setuju',
    totalPayment: 'Total Pembayaran',
    confirmAndPayBtn: 'Konfirmasi & Bayar Sekarang',

    // Testimonials
    testimonialsBadge: 'TESTIMONI PEMBELI TERVERIFIKASI',
    testimonialsTitle: 'Ulasan & Pengalaman Pelanggan',
    testimonialsDesc: 'Ulasan asli dari ribuan penikmat minuman berkualitas di seluruh Indonesia.',
    writeReviewBtn: 'Tulis Ulasan',
    helpful: 'Membantu',

    // FAQs
    faqBadge: 'PERTANYAAN UMUM',
    faqTitle: 'Informasi & Panduan Pesanan',
    faqDesc: 'Semua yang perlu Anda ketahui mengenai keaslian produk, pengiriman dingin instan, dan proses order.',
    faqs: [
      {
        question: 'Apakah semua produk di TIPIS2 dijamin 100% Asli & Tersegel Resmi?',
        answer: 'Ya, seluruh botol yang kami sediakan bersumber langsung dari distributor resmi terdaftar. Kami memberikan jaminan keaslian mutlak dan garansi uang kembali jika terbukti tidak original.'
      },
      {
        question: 'Berapa lama estimasi pengiriman untuk pesanan saya?',
        answer: 'Untuk area Jabodetabek dan kota besar, tersedia pengiriman Instant (1-2 Jam sampai dalam kondisi dingin) dan Same Day. Untuk pengiriman luar kota, kami menggunakan packing kayu khusus ekspedisi kilat berasuransi.'
      },
      {
        question: 'Bagaimana cara memesan jika ingin langsung via WhatsApp?',
        answer: 'Cukup pilih produk di katalog, klik tombol beli atau tambahkan ke keranjang, lalu klik "Pesan Cepat via WhatsApp". Sistem kami otomatis menyusun format rincian pesanan lengkap ke WhatsApp Admin.'
      },
      {
        question: 'Apakah ada syarat usia minimum untuk berbelanja di TIPIS2?',
        answer: 'Sesuai regulasi mengenai penjualan minuman beralkohol, pembeli wajib berusia minimal 21 tahun ke atas. Kurir kami berhak meminta verifikasi kartu identitas (KTP/Passport) saat serah terima barang.'
      },
      {
        question: 'Apakah botol dikirim dalam keadaan dingin siap saji?',
        answer: 'Tentu! Untuk pengiriman Instant, seluruh botol disimpan di chiller penyimpanan khusus dan dikemas dengan insulator pendingin sehingga sampai di tempat Anda dalam suhu dingin ideal siap dinikmati.'
      },
      {
        question: 'Kapan nomor resi pengiriman bisa dikonfirmasi?',
        answer: 'Nomor resi ekspedisi dapat diberikan paling cepat H+1 setelah pesanan dijemput. Hubungi WhatsApp admin cabang yang dipesan untuk mendapatkan resi yang bisa dilacak di website ekspedisi.'
      },
      {
        question: 'Bagaimana jika paket bocor atau rusak saat pengiriman?',
        answer: 'Paket dikemas bubble tebal dan tidak menerima retur. Jika bocor atau rusak, kirim video unboxing tanpa terputus mulai dari paket masih tertutup plus foto ke WhatsApp admin. Kami akan bantu claim ke ekspedisi. Aturan lengkap: /aturan'
      },
      {
        question: 'Apakah pesanan yang sudah dibayar bisa ditukar?',
        answer: 'Tidak. Kesalahan pemilihan minuman yang sudah dibayar tidak bisa ditukar dalam kondisi apa pun. Barang harus dicek dengan video unboxing tanpa terputus. Pesanan pick-up dicek saat pengambilan; setelah dibawa, tidak bisa ditukar.'
      },
      {
        question: 'Bagaimana jika pesanan tidak diambil / pick-up?',
        answer: 'Harap segera menjemput pesanan. Belum bayar dan tidak diambil dalam 24 jam akan tercancel. Sudah dibayar dan tidak diambil dalam 2 minggu setelah pemesanan bukan tanggung jawab TIPIS2. Membeli = Setuju dengan seluruh aturan di /aturan'
      }
    ],
    faqContactTitle: 'Pesanan Khusus Party, Wedding, atau Event?',
    faqContactDesc: 'Hubungi tim representatif kami untuk penawaran harga grosir khusus dan kurasi minuman acara.',
    faqContactBtn: 'Chat WhatsApp Bisnis',

    // Footer
    footerTagline: 'Katalog kurasi minuman beralkohol premium nomor satu di Indonesia. Menghadirkan botol Vodka, Whiskey, Bir, Wine, Gin & Spirits original berkualitas tinggi.',
    categoriesTitle: 'Koleksi Minuman',
    servicesContactTitle: 'Layanan & Hubungi Kami',
    footerWarning: 'Minuman beralkohol hanya diperuntukkan bagi mereka yang telah berusia minimal 21 tahun. Jangan mengemudi setelah mengonsumsi alkohol.',
    footerCopyright: '100% Original & Authentic Spirits Indonesia',

    // Age Gate
    ageGateBadge: 'VERIFIKASI USIA (21+)',
    ageGateTitle: 'Selamat Datang di TIPIS2',
    ageGateDesc: 'Sesuai peraturan mengenai peredaran minuman beralkohol, Anda wajib berusia minimal 21 tahun untuk mengakses katalog ini.',
    accessDenied: 'Akses Dibatasi',
    accessDeniedDesc: 'Maaf, Anda belum memenuhi batas usia minimal 21 tahun untuk melihat katalog minuman beralkohol.',
    leavePage: 'Tinggalkan Halaman Ini',
    confirmAgeBtn: 'Saya Berusia 21 Tahun ke Atas',
    denyAgeBtn: 'Saya Masih di Bawah 21 Tahun',

    // PWA Modal
    pwaBadge: 'APLIKASI RESMI TIPIS2',
    pwaTitle: 'Install Sekarang by PWA',
    pwaDesc: 'Dapatkan akses katalog lebih cepat, notifikasi promo eksklusif, dan pemesanan instan langsung dari layar utama handphone Anda.',
    pwaInstallBtn: 'Install Aplikasi Sekarang',
    pwaDontShowAgain: 'Jangan tampilkan lagi hari ini',
    pwaCloseBtn: 'Nanti Saja',
  },

  en: {
    // Navigation & Micro Bar
    badge21: '21+ ONLY',
    navGuarantee: '100% Guaranteed Authenticity • Fast & Cold Delivery',
    navHours: 'Operating Hours: 10:00 - 02:00 WIB',
    searchPlaceholder: 'Search Vodka, Macallan, Corona, Soju, Wine...',
    searchHint: 'Type a name, brand, or drink category',
    searchNoResults: 'No matching products found',
    cart: 'Cart',
    collections: 'Collections',
    all: 'All Drinks',

    // Hero
    heroCurated: 'CURATED SPIRITS & LIQUOR',
    heroTitle: 'Exclusive Catalog of Chilled Whiskey, Vodka, Wine & Beer',
    heroDesc: 'The most comprehensive collection of authentic premium spirits in Indonesia. Express delivery in optimal chilled condition ready to enjoy.',
    heroBadge1: '100% Authentic & Sealed',
    heroBadge2: 'Express Cold Delivery',
    heroBadge3: '4.9/5 Trusted Rating',
    heroExploreBtn: 'Explore Catalog',
    heroConsultBtn: 'Party / Event Consultation',
    vodkaHighlight: 'Super-Premium Vodka',
    whiskeyHighlight: 'Single Malt & Blended',

    // Catalog & Filters
    catalogBadge: 'OFFICIAL TIPIS2 CATALOG',
    allDrinksTitle: 'All Spirits & Drinks Collection',
    collectionTitle: 'Collection',
    catalogSubtitle: 'Select your bottle, then add it directly to your shopping cart.',
    homePicksTitle: 'This Week’s Picks',
    homePicksSubtitle: '20 featured bottles. Open the full catalog for the complete collection.',
    viewAllProducts: 'View All Products',
    fullCatalogBadge: 'FULL CATALOG',
    fullCatalogTitle: 'All Spirits & Drinks Collection',
    backHome: 'Home',
    showingLabel: 'Showing',
    productsLabel: 'products',
    filterTitle: 'Filter & Sort Catalog',
    productsCount: 'products',
    resetFilter: 'Reset Filters',
    abvLabel: 'ABV% Strength:',
    sortPopular: 'Most Popular',
    sortRating: 'Highest Rating',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortAbvDesc: 'Alcohol: High to Low (% ABV)',
    sortAbvAsc: 'Alcohol: Low to High (% ABV)',
    sortNameAsc: 'Name: A-Z',
    sortNameDesc: 'Name: Z-A',
    brandLabel: 'Brand',
    allBrands: 'All Brands',
    advancedFilter: 'Advanced Filter',
    priceRange: 'Price Range',
    originLabel: 'Origin / Country',
    allOrigins: 'All Origins',
    inStockOnly: 'In stock only',
    noProductsMatch: 'No Matching Drinks Found',
    noProductsDesc: 'Try shortening your search terms or resetting the category and ABV filters.',
    showAllDrinksBtn: 'Show All Drinks',

    // Product Card
    viewDetails: 'View Details',
    inStock: 'In Stock',
    outOfStock: 'Sold Out',
    addToCart: '+ Add',

    // Add to Cart Modal
    modalTitle: 'Select & Add to Cart',
    modalSubtitle: 'Choose bottle quantity and add delivery notes if needed.',
    alcoholLevel: 'Alcohol By Volume (ABV)',
    servingTemp: 'Serving Guide & Temperature',
    tasteProfile: 'Tasting Notes & Flavor Profile',
    quantity: 'Bottle Quantity',
    stockAvailable: 'Available Stock',
    notesLabel: 'Special Instructions for Delivery / Order',
    notesPlaceholder: 'E.g., Extra ice bucket, gift wrapping, not too sweet...',
    totalPurchase: 'Total Amount',
    addedToCartSuccess: 'added to cart successfully!',
    addToCartModalBtn: 'Add to Cart',

    // Cart Drawer
    yourCart: 'Your Order Cart',
    clearCart: 'Clear Cart',
    emptyCartTitle: 'Your Cart is Empty',
    emptyCartDesc: 'Explore our curated catalog of chilled vodka, whiskey, fine wine, and craft beers.',
    promoPlaceholder: 'PROMO CODE (E.G. CHEERS10)',
    usePromoBtn: 'Apply',
    removePromo: 'Remove',
    subtotal: 'Item Subtotal',
    promoDiscount: 'Promo Discount',
    shipping: 'Cold Delivery Shipping',
    freeBadge: 'FREE',
    calculatedAtCheckout: 'Calculated at checkout',
    total: 'Grand Total',
    checkoutBtn: 'Proceed to Checkout',
    orderWhatsAppBtn: 'Quick Order via WhatsApp',

    // Checkout Modal
    checkoutModalTitle: 'Chilled Delivery & Checkout',
    orderSuccessTitle: 'Order Successfully Placed',
    thankYouOrder: 'THANK YOU FOR YOUR ORDER',
    orderReadyToProcess: 'Order Ready for Chilled Dispatch',
    orderCode: 'Order ID',
    recipientName: 'Recipient Full Name',
    cityArea: 'City / Region',
    deliveryService: 'Delivery Service',
    paymentMethod: 'Payment Method',
    sendWhatsAppBtn: 'Send Confirmation to WhatsApp Admin',
    finishBtn: 'Done',
    recipientAndAddress: 'Recipient Info & Delivery Address',
    whatsappNumber: 'Active WhatsApp Phone',
    fullAddress: 'Full Address (Street, Building/Apartment, Unit)',
    confirmAgeCheckout: 'Age Verification 21+',
    confirmAgeCheckbox: 'I confirm that I am at least 21 years old and agree to present a valid government ID upon delivery.',
    agreePoliciesCheckout: 'I have read and agree to the',
    policiesLink: 'Shipping & Exchange Policy',
    buyingMeansAgree: 'To buy is to agree',
    totalPayment: 'Total Payment',
    confirmAndPayBtn: 'Confirm & Place Order',

    // Testimonials
    testimonialsBadge: 'VERIFIED CUSTOMER REVIEWS',
    testimonialsTitle: 'Customer Experiences & Reviews',
    testimonialsDesc: 'Authentic reviews from thousands of spirits connoisseurs across Indonesia.',
    writeReviewBtn: 'Write a Review',
    helpful: 'Helpful',

    // FAQs
    faqBadge: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle: 'Essential Information & Ordering Guide',
    faqDesc: 'Everything you need to know regarding authentic products, instant cold delivery, and order processing.',
    faqs: [
      {
        question: 'Are all products at TIPIS2 100% Genuine and Sealed?',
        answer: 'Yes, all bottles in our catalog are directly sourced from registered official distributors. We provide a 100% authenticity guarantee.'
      },
      {
        question: 'What is the estimated delivery time for my order?',
        answer: 'For Greater Jakarta (Jabodetabek) and major cities, we offer Instant Delivery (1-2 hours chilled) and Same Day services. For inter-city orders, we utilize insured wooden crates.'
      },
      {
        question: 'How can I place an order directly through WhatsApp?',
        answer: 'Simply select your items in the catalog, click buy or add to cart, and choose "Quick Order via WhatsApp". Our system automatically formats the full order summary for our admin.'
      },
      {
        question: 'Is there a minimum age requirement to shop at TIPIS2?',
        answer: 'In compliance with regulations regarding alcoholic beverages, all customers must be at least 21 years old. Couriers may request valid ID verification upon delivery.'
      },
      {
        question: 'Are the beverages delivered cold and ready to drink?',
        answer: 'Yes! For all Instant deliveries, bottles are pre-chilled in our dedicated temperature-controlled storage and packed with thermal protection so they arrive ice-cold and ready to pour.'
      }
    ],
    faqContactTitle: 'Planning a Party, Wedding, or Event?',
    faqContactDesc: 'Contact our team for customized wholesale rates and event consultation.',
    faqContactBtn: 'Chat WhatsApp Business',

    // Footer
    footerTagline: 'Indonesia’s leading curated catalog for premium spirits and liquors. Offering authentic sealed Vodka, Whiskey, Craft Beer, Wine, Gin & Spirits.',
    categoriesTitle: 'Drink Categories',
    servicesContactTitle: 'Customer Care & Contact',
    footerWarning: 'Alcoholic beverages are intended solely for individuals aged 21 and above. Please do not drink and drive.',
    footerCopyright: '100% Authentic & Sealed Spirits Indonesia',

    // Age Gate
    ageGateBadge: 'AGE VERIFICATION (21+)',
    ageGateTitle: 'Welcome to TIPIS2',
    ageGateDesc: 'In compliance with regulations regarding alcoholic beverages, you must be at least 21 years old to enter this catalog.',
    accessDenied: 'Access Restricted',
    accessDeniedDesc: 'Sorry, you must be at least 21 years old to view our alcoholic beverage catalog.',
    leavePage: 'Leave This Page',
    confirmAgeBtn: 'I am 21 Years of Age or Older',
    denyAgeBtn: 'I am Under 21 Years Old',

    // PWA Modal
    pwaBadge: 'OFFICIAL TIPIS2 APP',
    pwaTitle: 'Install Sekarang by PWA',
    pwaDesc: 'Get faster access, instant ordering, and cold beverage delivery directly from your mobile home screen.',
    pwaInstallBtn: 'Install App Now',
    pwaDontShowAgain: 'Don’t show again today',
    pwaCloseBtn: 'Not Now',
  },

  ja: {
    // Navigation & Micro Bar
    badge21: '21歳以上限定',
    navGuarantee: '100% 正規品保証 • 厳選保冷・迅速配達',
    navHours: '営業時間: 10:00 - 02:00 WIB',
    searchPlaceholder: 'ウォッカ、マッカラン、コロナ、焼酎、ワインを検索...',
    searchHint: '銘柄・ブランド・カテゴリーを入力',
    searchNoResults: '該当する商品がありません',
    cart: 'カート',
    collections: 'コレクション',
    all: 'すべての銘柄',

    // Hero
    heroCurated: '厳選されたプレミアム・スピリッツ',
    heroTitle: '冷えたウイスキー、ウォッカ、ワイン＆ビールの厳選カタログ',
    heroDesc: 'インドネシア屈指の最高級銘酒コレクション。最適な保冷状態で迅速にお届けします。',
    heroBadge1: '100% 正規品・未開封',
    heroBadge2: '急速保冷配送 (Cold Delivery)',
    heroBadge3: '4.9/5 高評価レビュー',
    heroExploreBtn: 'カタログを見る',
    heroConsultBtn: 'パーティ・イベント相談',
    vodkaHighlight: 'スーパープレミアム・ウォッカ',
    whiskeyHighlight: 'シングルモルト＆ブレンデッド',

    // Catalog & Filters
    catalogBadge: 'TIPIS2 公式カタログ',
    allDrinksTitle: 'すべての銘酒コレクション',
    collectionTitle: 'コレクション',
    catalogSubtitle: '銘柄を選んで、そのままカートに追加してください。',
    homePicksTitle: '今週のおすすめ',
    homePicksSubtitle: '厳選20本。全コレクションはカタログページへ。',
    viewAllProducts: 'すべての商品を見る',
    fullCatalogBadge: '全カタログ',
    fullCatalogTitle: 'すべての銘酒コレクション',
    backHome: 'ホーム',
    showingLabel: '表示中',
    productsLabel: '件の銘柄',
    filterTitle: 'カタログの絞り込み＆並べ替え',
    productsCount: '件の銘柄',
    resetFilter: 'リセット',
    abvLabel: 'アルコール度数 (ABV%):',
    sortPopular: '人気順',
    sortRating: '評価の高い順',
    sortPriceAsc: '価格の安い順',
    sortPriceDesc: '価格の高い順',
    sortAbvDesc: '度数の高い順 (% ABV)',
    sortAbvAsc: '度数の低い順 (% ABV)',
    sortNameAsc: '名前: A-Z',
    sortNameDesc: '名前: Z-A',
    brandLabel: 'ブランド',
    allBrands: 'すべてのブランド',
    advancedFilter: '詳細フィルター',
    priceRange: '価格帯',
    originLabel: '原産地',
    allOrigins: 'すべての原産地',
    inStockOnly: '在庫ありのみ',
    noProductsMatch: '該当する銘柄が見つかりません',
    noProductsDesc: '検索キーワードを変更するか、度数・カテゴリーのフィルターを解除してください。',
    showAllDrinksBtn: 'すべての銘柄を表示',

    // Product Card
    viewDetails: '詳細を見る',
    inStock: '在庫あり',
    outOfStock: '在庫切れ',
    addToCart: '+ 追加',

    // Add to Cart Modal
    modalTitle: '銘柄の選択とカートへの追加',
    modalSubtitle: '数量と配達時の指定を行えます。',
    alcoholLevel: 'アルコール度数 (ABV)',
    servingTemp: 'おすすめの飲み方・適正温度',
    tasteProfile: '味わいの特徴 (Tasting Notes)',
    quantity: '注文本数',
    stockAvailable: '現在の在庫数',
    notesLabel: '配達・ご注文時の特記事項',
    notesPlaceholder: '例: アイスバケツ追加希望、ギフト包装、甘さ控えめ...',
    totalPurchase: '合計金額',
    addedToCartSuccess: 'をカートに追加しました！',
    addToCartModalBtn: 'カートに追加する',

    // Cart Drawer
    yourCart: 'ご注文カート',
    clearCart: 'カートをクリア',
    emptyCartTitle: 'カートは空です',
    emptyCartDesc: 'ウォッカ、ウイスキー、ワイン、クラフトビールの厳選カタログをご覧ください。',
    promoPlaceholder: 'プロモコード（例: CHEERS10）',
    usePromoBtn: '適用',
    removePromo: '削除',
    subtotal: '商品小計',
    promoDiscount: 'プロモ割引',
    shipping: '保冷配送料',
    freeBadge: '無料',
    calculatedAtCheckout: 'ご注文手続き時に計算',
    total: 'お支払い合計',
    checkoutBtn: 'ご注文手続きへ進む',
    orderWhatsAppBtn: 'WhatsAppでクイック注文',

    // Checkout Modal
    checkoutModalTitle: '配送先とお支払い情報',
    orderSuccessTitle: 'ご注文を受け付けました',
    thankYouOrder: 'ご注文ありがとうございます',
    orderReadyToProcess: '冷涼梱包で発送準備中',
    orderCode: '注文番号',
    recipientName: 'お名前（フルネーム）',
    cityArea: '都市／エリア',
    deliveryService: '配送方法',
    paymentMethod: '支払方法',
    sendWhatsAppBtn: 'WhatsApp管理者に確認を送信',
    finishBtn: '完了',
    recipientAndAddress: 'お届け先・連絡先情報',
    whatsappNumber: 'WhatsApp連絡先電話番号',
    fullAddress: '住所詳細（番地・建物名・号室）',
    confirmAgeCheckout: '年齢確認 (21歳以上)',
    confirmAgeCheckbox: '私は21歳以上であることを誓約し、受取時の公的身分証提示に同意します。',
    agreePoliciesCheckout: '配送・交換ポリシーに同意します：',
    policiesLink: '配送・交換ポリシー',
    buyingMeansAgree: '購入＝同意',
    totalPayment: 'お支払い合計',
    confirmAndPayBtn: '注文を確定して支払う',

    // Testimonials
    testimonialsBadge: '認証済み購入者レビュー',
    testimonialsTitle: 'お客様の体験と評価',
    testimonialsDesc: 'インドネシア全国の愛飲家から寄せられたリアルな口コミです。',
    writeReviewBtn: 'レビューを書く',
    helpful: '役に立った',

    // FAQs
    faqBadge: 'よくあるご質問 (FAQ)',
    faqTitle: 'ご利用ガイド＆よくある質問',
    faqDesc: '真正性、即時保冷配達、ご注文の流れについてご案内します。',
    faqs: [
      {
        question: 'TIPIS2の商品はすべて100%正規品ですか？',
        answer: 'はい、すべてのボトルは公認の正規取扱店より仕入れております。完全返金保証をお約束します。'
      },
      {
        question: '注文から配達までの所要時間はどのくらいですか？',
        answer: 'ジャカルタ首都圏および主要都市では、即時配達（1-2時間で保冷お届け）および当日配送が利用可能です。地方都市へは特製木箱による保険付き航空便でお届けします。'
      },
      {
        question: 'WhatsAppから直接注文することはできますか？',
        answer: 'はい、カタログでお酒を選び「WhatsAppでクイック注文」をクリックすると、注文内容が自動的にフォーマットされて専属スタッフに送信されます。'
      },
      {
        question: '年齢制限はありますか？',
        answer: 'アルコール飲料のご購入は21歳以上の方に限られます。配達時に身分証明書の確認をお願いする場合があります。'
      },
      {
        question: 'お酒は冷えた状態で届きますか？',
        answer: 'はい！即時配達では専用の保冷セラーから取り出し、保冷バッグで梱包してお届けするため、届いてすぐに冷たい状態でお楽しみいただけます。'
      }
    ],
    faqContactTitle: 'パーティー、結婚式、イベントをご検討中ですか？',
    faqContactDesc: '専属スタッフにお問い合わせいただければ、特別卸売価格とプランをご提案します。',
    faqContactBtn: 'ビジネスWhatsAppで相談',

    // Footer
    footerTagline: 'インドネシア最高峰の厳選洋酒カタログ。高品質なウォッカ、ウイスキー、ビール、ワイン、ジンを提供しています。',
    categoriesTitle: 'カテゴリー一覧',
    servicesContactTitle: 'カスタマーサポート',
    footerWarning: 'アルコール飲料は21歳以上の方のみを対象としています。飲酒運転は絶対におやめください。',
    footerCopyright: '100% 正規品保証・厳選酒類',

    // Age Gate
    ageGateBadge: '年齢確認 (21歳以上)',
    ageGateTitle: 'TIPIS2 へようこそ',
    ageGateDesc: '酒類関連法規に基づき、当カタログへのアクセスには21歳以上である必要があります。',
    accessDenied: 'アクセスが制限されています',
    accessDeniedDesc: '21歳未満の方は酒類カタログをご覧いただけません。',
    leavePage: 'ページを離れる',
    confirmAgeBtn: '私は21歳以上です',
    denyAgeBtn: '私は21歳未満です',

    // PWA Modal
    pwaBadge: 'TIPIS2 公式アプリ',
    pwaTitle: 'Install Sekarang by PWA',
    pwaDesc: 'ホーム画面に追加して、素早いアクセスと保冷即時配達をより快適にご利用ください。',
    pwaInstallBtn: '今すぐアプリをインストール',
    pwaDontShowAgain: '本日は再表示しない',
    pwaCloseBtn: 'あとで',
  },

  zh: {
    // Navigation & Micro Bar
    badge21: '仅限21岁以上',
    navGuarantee: '100% 官方正品保障 • 极速冰镇冷链配送',
    navHours: '营业时间: 10:00 - 02:00 WIB',
    searchPlaceholder: '搜索 伏特加、麦卡伦、科罗娜、真露、红酒...',
    searchHint: '输入酒品名称、品牌或分类',
    searchNoResults: '未找到匹配的商品',
    cart: '购物车',
    collections: '精选系列',
    all: '全部酒品',

    // Hero
    heroCurated: '臻选优质烈酒与佳酿',
    heroTitle: '冰镇威士忌、伏特加、葡萄酒与啤酒精选名录',
    heroDesc: '印度尼西亚最完备的正品酒类目录。极速冰鲜冷链配送，1-2小时内送达即享。',
    heroBadge1: '100% 官方正品密封',
    heroBadge2: '急速冰镇配送 (Cold Delivery)',
    heroBadge3: '4.9/5 真实好评',
    heroExploreBtn: '探索精选目录',
    heroConsultBtn: '派对/活动酒水定制',
    vodkaHighlight: '顶级奢华伏特加',
    whiskeyHighlight: '单一麦芽与调配威士忌',

    // Catalog & Filters
    catalogBadge: 'TIPIS2 官方甄选名录',
    allDrinksTitle: '全部酒品精选系列',
    collectionTitle: '精选系列',
    catalogSubtitle: '选择酒品后，直接添加至您的购物车。',
    homePicksTitle: '本周精选',
    homePicksSubtitle: '精选20款酒品。完整系列请进入全部目录。',
    viewAllProducts: '查看全部商品',
    fullCatalogBadge: '完整目录',
    fullCatalogTitle: '全部酒品精选系列',
    backHome: '返回首页',
    showingLabel: '共显示',
    productsLabel: '款酒品',
    filterTitle: '筛选与排序',
    productsCount: '款酒品',
    resetFilter: '重置筛选',
    abvLabel: '酒精度 (ABV%):',
    sortPopular: '最受欢迎',
    sortRating: '评分最高',
    sortPriceAsc: '价格：从低到高',
    sortPriceDesc: '价格：从高到低',
    sortAbvDesc: '酒精度：从高到低 (% ABV)',
    sortAbvAsc: '酒精度：从低到高 (% ABV)',
    sortNameAsc: '名称：A-Z',
    sortNameDesc: '名称：Z-A',
    brandLabel: '品牌',
    allBrands: '全部品牌',
    advancedFilter: '高级筛选',
    priceRange: '价格区间',
    originLabel: '产地',
    allOrigins: '全部产地',
    inStockOnly: '仅显示有货',
    noProductsMatch: '未找到符合条件的酒品',
    noProductsDesc: '请尝试精简搜索词，或重置分类与酒精度筛选条件。',
    showAllDrinksBtn: '查看全部酒品',

    // Product Card
    viewDetails: '查看详情',
    inStock: '现货充足',
    outOfStock: '已售罄',
    addToCart: '+ 加入',

    // Add to Cart Modal
    modalTitle: '选择规格并加入购物车',
    modalSubtitle: '可选择瓶装数量，并填写配送备注。',
    alcoholLevel: '酒精度数 (ABV)',
    servingTemp: '侍酒温度与品鉴建议',
    tasteProfile: '风味特征 (Tasting Notes)',
    quantity: '订购瓶数',
    stockAvailable: '现货库存',
    notesLabel: '配送员/订单特别备注',
    notesPlaceholder: '例如：需要额外冰桶、礼盒包装、微甜...',
    totalPurchase: '购买总额',
    addedToCartSuccess: '已成功加入购物车！',
    addToCartModalBtn: '加入购物车',

    // Cart Drawer
    yourCart: '我的订购单',
    clearCart: '清空购物车',
    emptyCartTitle: '购物车空空如也',
    emptyCartDesc: '快去浏览我们为您精心甄选的冰镇伏特加、威士忌、葡萄酒与精酿啤酒。',
    promoPlaceholder: '优惠券代码 (如: CHEERS10)',
    usePromoBtn: '使用',
    removePromo: '移除',
    subtotal: '商品小计',
    promoDiscount: '优惠折扣',
    shipping: '冷链极速运费',
    freeBadge: '免运费',
    calculatedAtCheckout: '结账时自动核算',
    total: '实付总计',
    checkoutBtn: '前往结账支付',
    orderWhatsAppBtn: 'WhatsApp 极速下单',

    // Checkout Modal
    checkoutModalTitle: '冷链收货与结算',
    orderSuccessTitle: '订单提交成功',
    thankYouOrder: '感谢您的订购',
    orderReadyToProcess: '订单已备妥，即将冰冷发货',
    orderCode: '订单编号',
    recipientName: '收货人姓名',
    cityArea: '所在城市 / 区域',
    deliveryService: '配送方式',
    paymentMethod: '支付渠道',
    sendWhatsAppBtn: '发送订单至 WhatsApp 客服',
    finishBtn: '完成',
    recipientAndAddress: '收货人信息与详细地址',
    whatsappNumber: 'WhatsApp 联络电话',
    fullAddress: '详细收货地址 (街道、公寓名、单元号)',
    confirmAgeCheckout: '年龄确认 (年满21周岁)',
    confirmAgeCheckbox: '我声明我已年满21周岁，并同意在签收时出示有效身份证件核验。',
    agreePoliciesCheckout: '我已阅读并同意',
    policiesLink: '配送与换货规则',
    buyingMeansAgree: '下单即视为同意',
    totalPayment: '应付总额',
    confirmAndPayBtn: '确认并下单支付',

    // Testimonials
    testimonialsBadge: '真实认证买家评价',
    testimonialsTitle: '顾客体验与口碑',
    testimonialsDesc: '来自印尼全境数千位品酒爱好者的真实反馈。',
    writeReviewBtn: '写评价',
    helpful: '有帮助',

    // FAQs
    faqBadge: '常见问题答疑',
    faqTitle: '订购指南与重要提示',
    faqDesc: '关于正品保障、即时冷链配送及订购流程的全部说明。',
    faqs: [
      {
        question: 'TIPIS2 销售的酒品是否保证100%正品？',
        answer: '是的，我们所有酒品均直接来自官方授权正规总代理，假一赔十，品质绝无妥协。'
      },
      {
        question: '下单后的配送时效通常需要多久？',
        answer: '大雅加达地区（Jabodetabek）及主要城市支持极速闪送（1-2小时冰镇送达）及当日达。跨岛外地订单采用加固实木防震箱保价发货。'
      },
      {
        question: '如何通过 WhatsApp 直接下单？',
        answer: '您只需在目录中挑选好酒水，点击“WhatsApp 极速下单”，系统将自动生成完备的订单明细并直接跳转至 WhatsApp 客服。'
      },
      {
        question: '在 TIPIS2 购买酒水是否有最低年龄限制？',
        answer: '根据相关酒类法规，购买者必须年满21周岁。我们的配送员在交货时有权核对您的有效身份证件。'
      },
      {
        question: '送达的酒水是否是冰镇好的可以直接饮用？',
        answer: '是的！所有闪送订单均存放于专业恒温酒柜，并配备专用保温袋与冰袋，送达时冰爽怡人，开瓶即享最佳口感。'
      }
    ],
    faqContactTitle: '需要派对、婚礼宴请或批量供货？',
    faqContactDesc: '欢迎联系我们的专属顾问团队，获取大宗批发特惠方案。',
    faqContactBtn: '商务 WhatsApp 咨询',

    // Footer
    footerTagline: '印度尼西亚首屈一指的甄选烈酒与佳酿目录。提供官方正品伏特加、威士忌、精酿啤酒、葡萄酒及金酒。',
    categoriesTitle: '酒水分类',
    servicesContactTitle: '客户关怀与联系',
    footerWarning: '酒类产品仅限21岁及以上成年人购买。酒后切勿驾车。',
    footerCopyright: '100% 官方正品优质烈酒',

    // Age Gate
    ageGateBadge: '法定年龄验证 (21+)',
    ageGateTitle: '欢迎光临 TIPIS2',
    ageGateDesc: '根据关于酒精饮料销售的法律法规，您必须年满21周岁方可浏览本目录。',
    accessDenied: '访问受限',
    accessDeniedDesc: '很抱歉，您尚未达到法定最低21岁年龄要求，无法访问酒类商品。',
    leavePage: '离开当前页面',
    confirmAgeBtn: '我已年满 21 周岁',
    denyAgeBtn: '我还未满 21 周岁',

    // PWA Modal
    pwaBadge: 'TIPIS2 官方应用',
    pwaTitle: 'Install Sekarang by PWA',
    pwaDesc: '安装到手机主屏幕，享受更流畅的选酒体验与冰镇闪送极速送达服务。',
    pwaInstallBtn: '立即安装应用程序',
    pwaDontShowAgain: '今天不再显示',
    pwaCloseBtn: '稍后再说',
  },

  th: {
    // Navigation & Micro Bar
    badge21: 'อายุ 21+ เท่านั้น',
    navGuarantee: 'รับประกันของแท้ 100% • ส่งด่วนแบบเย็นฉ่ำ ปลอดภัย',
    navHours: 'เวลาทำการ: 10:00 - 02:00 น.',
    searchPlaceholder: 'ค้นหา วอดก้า, แมคคัลแลน, โคโรน่า, โซจู, ไวน์...',
    searchHint: 'พิมพ์ชื่อ แบรนด์ หรือหมวดหมู่เครื่องดื่ม',
    searchNoResults: 'ไม่พบสินค้าที่ตรงกัน',
    cart: 'ตะกร้า',
    collections: 'หมวดหมู่',
    all: 'เครื่องดื่มทั้งหมด',

    // Hero
    heroCurated: 'สุราระดับพรีเมียมคัดสรรพิเศษ',
    heroTitle: 'แคตตาล็อกวิสกี้ วอดก้า ไวน์ และเบียร์เย็นฉ่ำระดับพรีเมียม',
    heroDesc: 'ศูนย์รวมเครื่องดื่มแอลกอฮอล์ของแท้ที่ครบครันที่สุดในอินโดนีเซีย พร้อมส่งด่วนในอุณหภูมิเย็นฉ่ำถึงมือคุณใน 1-2 ชั่วโมง',
    heroBadge1: 'ของแท้ 100% ปิดผนึกแน่นหนา',
    heroBadge2: 'จัดส่งด่วนแบบเย็นฉ่ำ',
    heroBadge3: 'คะแนนรีวิว 4.9/5',
    heroExploreBtn: 'ดูแคตตาล็อก',
    heroConsultBtn: 'ปรึกษาจัดเลี้ยง / อีเวนต์',
    vodkaHighlight: 'วอดก้าระดับพรีเมียม',
    whiskeyHighlight: 'ซิงเกิลมอลต์ & เบลนด์',

    // Catalog & Filters
    catalogBadge: 'แคตตาล็อกทางการ TIPIS2',
    allDrinksTitle: 'รวมคอลเลกชันเครื่องดื่มทั้งหมด',
    collectionTitle: 'หมวดหมู่',
    catalogSubtitle: 'เลือกขวดที่ต้องการ แล้วเพิ่มลงในตะกร้าได้ทันที',
    homePicksTitle: 'แนะนำประจำสัปดาห์',
    homePicksSubtitle: '20 รายการคัดสรร ดูแคตตาล็อกเต็มสำหรับสินค้าทั้งหมด',
    viewAllProducts: 'ดูสินค้าทั้งหมด',
    fullCatalogBadge: 'แคตตาล็อกเต็ม',
    fullCatalogTitle: 'รวมคอลเลกชันเครื่องดื่มทั้งหมด',
    backHome: 'หน้าแรก',
    showingLabel: 'แสดงทั้งหมด',
    productsLabel: 'รายการ',
    filterTitle: 'กรองและจัดเรียงสินค้า',
    productsCount: 'รายการ',
    resetFilter: 'รีเซ็ตตัวกรอง',
    abvLabel: 'ระดับแอลกอฮอล์ (ABV%):',
    sortPopular: 'ยอดนิยมที่สุด',
    sortRating: 'คะแนนสูงสุด',
    sortPriceAsc: 'ราคา: ต่ำไปสูง',
    sortPriceDesc: 'ราคา: สูงไปต่ำ',
    sortAbvDesc: 'แอลกอฮอล์: สูงไปต่ำ (% ABV)',
    sortAbvAsc: 'แอลกอฮอล์: ต่ำไปสูง (% ABV)',
    sortNameAsc: 'ชื่อ: A-Z',
    sortNameDesc: 'ชื่อ: Z-A',
    brandLabel: 'แบรนด์',
    allBrands: 'ทุกแบรนด์',
    advancedFilter: 'ตัวกรองขั้นสูง',
    priceRange: 'ช่วงราคา',
    originLabel: 'แหล่งผลิต',
    allOrigins: 'ทุกแหล่งผลิต',
    inStockOnly: 'เฉพาะสินค้ามีสต็อก',
    noProductsMatch: 'ไม่พบรายการที่ค้นหา',
    noProductsDesc: 'ลองเปลี่ยนคำค้นหา หรือรีเซ็ตตัวกรองหมวดหมู่และระดับแอลกอฮอล์',
    showAllDrinksBtn: 'แสดงสินค้าทั้งหมด',

    // Product Card
    viewDetails: 'ดูรายละเอียด',
    inStock: 'พร้อมส่ง',
    outOfStock: 'สินค้าหมด',
    addToCart: '+ เพิ่ม',

    // Add to Cart Modal
    modalTitle: 'เลือกขนาดและเพิ่มลงในตะกร้า',
    modalSubtitle: 'เลือกจำนวนขวด และระบุหมายเหตุการจัดส่งได้',
    alcoholLevel: 'ระดับแอลกอฮอล์ (ABV)',
    servingTemp: 'คำแนะนำการเสิร์ฟ & อุณหภูมิ',
    tasteProfile: 'เอกลักษณ์รสชาติ (Tasting Notes)',
    quantity: 'จำนวนขวด',
    stockAvailable: 'จำนวนสต็อกคงเหลือ',
    notesLabel: 'หมายเหตุพิเศษสำหรับการจัดส่ง / คำสั่งซื้อ',
    notesPlaceholder: 'เช่น: ขอถังน้ำแข็งเพิ่ม, ห่อของขวัญ, ไม่หวานมาก...',
    totalPurchase: 'ยอดรวมการสั่งซื้อ',
    addedToCartSuccess: 'เพิ่มลงในตะกร้าเรียบร้อยแล้ว!',
    addToCartModalBtn: 'เพิ่มลงในตะกร้า',

    // Cart Drawer
    yourCart: 'ตะกร้าสินค้าของคุณ',
    clearCart: 'ล้างตะกร้า',
    emptyCartTitle: 'ตะกร้าสินค้าว่างเปล่า',
    emptyCartDesc: 'เลือกชมวอดก้า วิสกี้ ไวน์ชั้นเลิศ หรือเบียร์คราฟต์เย็นฉ่ำในแคตตาล็อกของเรา',
    promoPlaceholder: 'โค้ดส่วนลด (เช่น CHEERS10)',
    usePromoBtn: 'ใช้โค้ด',
    removePromo: 'ลบ',
    subtotal: 'ยอดรวมสินค้า',
    promoDiscount: 'ส่วนลดโปรโมชั่น',
    shipping: 'ค่าจัดส่งแบบเย็นฉ่ำ',
    freeBadge: 'ฟรี',
    calculatedAtCheckout: 'คำนวณในขั้นตอนชำระเงิน',
    total: 'ยอดชำระสุทธิ',
    checkoutBtn: 'ดำเนินการชำระเงิน',
    orderWhatsAppBtn: 'สั่งด่วนผ่าน WhatsApp',

    // Checkout Modal
    checkoutModalTitle: 'การจัดส่งแบบเย็นฉ่ำ & ชำระเงิน',
    orderSuccessTitle: 'สั่งซื้อสำเร็จเรียบร้อย',
    thankYouOrder: 'ขอขอบพระคุณสำหรับการสั่งซื้อ',
    orderReadyToProcess: 'สินค้าพร้อมจัดส่งในสภาพเย็นฉ่ำ',
    orderCode: 'รหัสคำสั่งซื้อ',
    recipientName: 'ชื่อ-นามสกุลผู้รับ',
    cityArea: 'เมือง / พื้นที่จัดส่ง',
    deliveryService: 'บริการจัดส่ง',
    paymentMethod: 'ช่องทางการชำระเงิน',
    sendWhatsAppBtn: 'ส่งข้อความยืนยันไปยัง WhatsApp แอดมิน',
    finishBtn: 'เสร็จสิ้น',
    recipientAndAddress: 'ข้อมูลผู้รับและที่อยู่จัดส่ง',
    whatsappNumber: 'เบอร์ WhatsApp ที่ติดต่อได้',
    fullAddress: 'ที่อยู่โดยละเอียด (ถนน, ตึก/คอนโด, ห้อง)',
    confirmAgeCheckout: 'ยืนยันอายุ 21 ปีขึ้นไป',
    confirmAgeCheckbox: 'ข้าพเจ้ายืนยันว่ามีอายุ 21 ปีบริบูรณ์ขึ้นไป และยินยอมแสดงบัตรประชาชนหรือหนังสือเดินทางเมื่อรับสินค้า',
    agreePoliciesCheckout: 'ข้าพเจ้าได้อ่านและยอมรับ',
    policiesLink: 'นโยบายการจัดส่งและการเปลี่ยนสินค้า',
    buyingMeansAgree: 'การซื้อ = ยอมรับเงื่อนไข',
    totalPayment: 'ยอดชำระทั้งหมด',
    confirmAndPayBtn: 'ยืนยันและชำระเงินทันที',

    // Testimonials
    testimonialsBadge: 'รีวิวจากลูกค้าผู้ซื้อจริง',
    testimonialsTitle: 'ความประทับใจและรีวิวจากลูกค้า',
    testimonialsDesc: 'รีวิวจริงจากผู้รักเครื่องดื่มพรีเมียมหลายพันคนทั่วอินโดนีเซีย',
    writeReviewBtn: 'เขียนรีวิว',
    helpful: 'มีประโยชน์',

    // FAQs
    faqBadge: 'คำถามที่พบบ่อย (FAQ)',
    faqTitle: 'ข้อมูลสำคัญและคำแนะนำการสั่งซื้อ',
    faqDesc: 'ทุกสิ่งที่คุณควรรู้เกี่ยวกับสินค้าแท้ การส่งเย็นด่วน และขั้นตอนการสั่งซื้อ',
    faqs: [
      {
        question: 'สินค้าทุกชิ้นใน TIPIS2 การันตีของแท้ 100% หรือไม่?',
        answer: 'ใช่ครับ สุราและเครื่องดื่มทุกขวดในแคตตาล็อกของเรานำเข้าจากตัวแทนจำหน่ายอย่างเป็นทางการ พร้อมรับประกันความแท้ 100%'
      },
      {
        question: 'ระยะเวลาจัดส่งโดยประมาณนานเท่าไร?',
        answer: 'สำหรับเขตพื้นที่จาการ์ตาและปริมณฑล (Jabodetabek) มีบริการจัดส่งด่วน Instant (1-2 ชม. แบบเย็นฉ่ำ) และส่งภายในวัน ส่วนต่างจังหวัดจะจัดส่งด้วยกล่องไม้พิเศษป้องกันการกระแทก'
      },
      {
        question: 'สามารถสั่งซื้อผ่าน WhatsApp ได้อย่างไร?',
        answer: 'เพียงเลือกเครื่องดื่มที่ต้องการ แล้วกดปุ่ม "สั่งด่วนผ่าน WhatsApp" ระบบจะสรุปรายการทั้งหมดและส่งไปยัง WhatsApp แอดมินทันที'
      },
      {
        question: 'มีข้อกำหนดอายุขั้นต่ำในการสั่งซื้อหรือไม่?',
        answer: 'ตามกฎหมาย ผู้ซื้อต้องมีอายุตั้งแต่ 21 ปีบริบูรณ์ขึ้นไป พนักงานส่งของอาจขอตรวจสอบบัตรประชาชนเมื่อส่งมอบสินค้า'
      },
      {
        question: 'เครื่องดื่มจะจัดส่งในสภาพเย็นพร้อมดื่มหรือไม่?',
        answer: 'แน่นอนครับ! สำหรับการจัดส่งด่วนแบบ Instant ขวดเครื่องดื่มจะถูกแช่เย็นในห้องควบคุมอุณหภูมิและบรรจุในถุงเก็บความเย็นอย่างดี ส่งถึงมือคุณในสภาพเย็นฉ่ำพร้อมดื่มได้ทันที'
      }
    ],
    faqContactTitle: 'ต้องการสั่งซื้อจำนวนมากสำหรับปาร์ตี้ งานแต่ง หรืองานอีเวนต์?',
    faqContactDesc: 'ติดต่อทีมงานของเราเพื่อรับข้อเสนอราคาส่งสุดพิเศษและคำแนะนำการจัดเลี้ยง',
    faqContactBtn: 'แชท WhatsApp ธุรกิจ',

    // Footer
    footerTagline: 'แคตตาล็อกสุราและเครื่องดื่มแอลกอฮอล์ระดับพรีเมียมอันดับหนึ่งในอินโดนีเซีย จำหน่ายวอดก้า วิสกี้ เบียร์ ไวน์ และยิน ของแท้คุณภาพสูง',
    categoriesTitle: 'หมวดหมู่เครื่องดื่ม',
    servicesContactTitle: 'บริการลูกค้าและติดต่อเรา',
    footerWarning: 'เครื่องดื่มแอลกอฮอล์สำหรับผู้มีอายุ 21 ปีขึ้นไปเท่านั้น เมาไม่ขับ เพื่อความปลอดภัยของทุกคน',
    footerCopyright: 'เครื่องดื่มของแท้ 100% คุณภาพระดับพรีเมียม',

    // Age Gate
    ageGateBadge: 'การตรวจสอบอายุตามกฎหมาย (21+)',
    ageGateTitle: 'ยินดีต้อนรับสู่ TIPIS2',
    ageGateDesc: 'ตามกฎหมายเกี่ยวกับการจำหน่ายเครื่องดื่มแอลกอฮอล์ คุณต้องมีอายุอย่างน้อย 21 ปีเพื่อเข้าชมแคตตาล็อกนี้',
    accessDenied: 'จำกัดการเข้าถึง',
    accessDeniedDesc: 'ขออภัย คุณยังไม่ถึงเกณฑ์อายุ 21 ปีตามที่กำหนด',
    leavePage: 'ออกจากหน้านี้',
    confirmAgeBtn: 'ข้าพเจ้ามีอายุ 21 ปีขึ้นไป',
    denyAgeBtn: 'ข้าพเจ้าอายุต่ำกว่า 21 ปี',

    // PWA Modal
    pwaBadge: 'แอปพลิเคชันทางการ TIPIS2',
    pwaTitle: 'Install Sekarang by PWA',
    pwaDesc: 'ติดตั้งลงบนหน้าจอมือถือของคุณเพื่อการสั่งซื้อเครื่องดื่มเย็นฉ่ำที่สะดวกรวดเร็วยิ่งขึ้น',
    pwaInstallBtn: 'ติดตั้งแอปทันที',
    pwaDontShowAgain: 'ไม่ต้องแสดงอีกในวันนี้',
    pwaCloseBtn: 'ไว้คราวหลัง',
  },
};
