// Auto-generated browser bundle for Cafe Pingopi POS
(() => {
'use strict';

// === menuData.js ===
/**
 * Daftar menu lengkap Cafe Pingopi dengan 4 kategori (total 32 variasi menu):
 * Paketan (8), Makanan (8), Minuman (8), dan Snack (8).
 */
const MENU_ITEMS = [
    // === PAKETAN (8) ===
    {
        id: 'PKT-01',
        name: 'Paket Nongkrong Berdua',
        category: 'Paketan',
        price: 68000,
        originalPrice: 82000,
        discountBadge: 'Hemat 17%',
        description: '2 Es Kopi Susu Pingopi + 1 Kentang Goreng Truffle + 1 Pisang Bakar.',
        tag: 'Best Seller',
        emoji: '☕🍟',
        accentColor: '#d1fae5',
        available: true,
    },
    {
        id: 'PKT-02',
        name: 'Paket Kopi & Croissant',
        category: 'Paketan',
        price: 38000,
        originalPrice: 45000,
        discountBadge: 'Hemat 15%',
        description: '1 Caramel Macchiato (Hot/Ice) + 1 Butter Croissant hangat.',
        tag: 'Sarapan',
        emoji: '🥐☕',
        accentColor: '#fef3c7',
        available: true,
    },
    {
        id: 'PKT-03',
        name: 'Paket Kenyang Pingopi',
        category: 'Paketan',
        price: 52000,
        originalPrice: 60000,
        discountBadge: 'Favorit',
        description: '1 Chicken Katsu Rice Bowl + 1 Lychee Tea Segar + 1 Tahu Walik.',
        tag: 'Komplit',
        emoji: '🍛🧋',
        accentColor: '#dcfce7',
        available: true,
    },
    {
        id: 'PKT-04',
        name: 'Paket Ramean Mabar (4 Orang)',
        category: 'Paketan',
        price: 125000,
        originalPrice: 150000,
        discountBadge: 'Hemat 25K',
        description: '4 Minuman Pilihan + 2 Snack Platter + 2 Nasi Goreng Pingopi.',
        tag: 'Grup',
        emoji: '🍽️🥤',
        accentColor: '#e0f2fe',
        available: true,
    },
    {
        id: 'PKT-05',
        name: 'Paket Nugas Produktif',
        category: 'Paketan',
        price: 36000,
        originalPrice: 44000,
        discountBadge: 'Hemat 18%',
        description: '1 Iced Americano House Blend + 1 Roti Bakar Kaya & Keju.',
        tag: 'WFC',
        emoji: '💻☕',
        accentColor: '#ede9fe',
        available: true,
    },
    {
        id: 'PKT-06',
        name: 'Paket Sore Manis',
        category: 'Paketan',
        price: 44000,
        originalPrice: 52000,
        discountBadge: 'Promo Sore',
        description: '1 Iced Matcha Latte + 1 Croffle Caramel Almond renyah.',
        tag: 'Sweet',
        emoji: '🧇🍵',
        accentColor: '#fce7f3',
        available: true,
    },
    {
        id: 'PKT-07',
        name: 'Paket Pedas Mantap',
        category: 'Paketan',
        price: 42000,
        originalPrice: 49000,
        discountBadge: 'Hemat 7K',
        description: '1 Ayam Geprek Sambal Matah + 1 Lemon Tea Mint Dingin.',
        tag: 'Pedas',
        emoji: '🌶️🍗',
        accentColor: '#fee2e2',
        available: true,
    },
    {
        id: 'PKT-08',
        name: 'Paket Date Night Pingopi',
        category: 'Paketan',
        price: 118000,
        originalPrice: 138000,
        discountBadge: 'Couple',
        description: '2 Spaghetti Carbonara + 2 Red Velvet Latte + 1 Churros Kayu Manis.',
        tag: 'Berdua',
        emoji: '🍝💖',
        accentColor: '#fae8ff',
        available: true,
    },
    // === MAKANAN (8) ===
    {
        id: 'MKN-01',
        name: 'Nasi Goreng Pingopi Spesial',
        category: 'Makanan',
        price: 32000,
        description: 'Nasi goreng bumbu rempah khas dengan telur mata sapi, ayam suwir, dan acar.',
        tag: 'Pedas Sedang',
        emoji: '🍳',
        accentColor: '#ffedd5',
        available: true,
    },
    {
        id: 'MKN-02',
        name: 'Chicken Katsu Rice Bowl',
        category: 'Makanan',
        price: 35000,
        description: 'Ayam katsu renyah dengan saus teriyaki/mentai di atas nasi hangat.',
        tag: 'Favorit',
        emoji: '🍗',
        accentColor: '#fef9c3',
        available: true,
    },
    {
        id: 'MKN-03',
        name: 'Spaghetti Creamy Carbonara',
        category: 'Makanan',
        price: 38000,
        description: 'Pasta spaghetti saus keju creamy dengan smoked beef dan taburan parsley.',
        tag: 'Western',
        emoji: '🍝',
        accentColor: '#fef3c7',
        available: true,
    },
    {
        id: 'MKN-04',
        name: 'Mie Tek-Tek Kuah Pingopi',
        category: 'Makanan',
        price: 28000,
        description: 'Mie kuah gurih hangat dengan sawi, telur orak-arik, dan kerupuk.',
        tag: 'Hangat',
        emoji: '🍜',
        accentColor: '#fee2e2',
        available: true,
    },
    {
        id: 'MKN-05',
        name: 'Ayam Geprek Sambal Matah',
        category: 'Makanan',
        price: 31000,
        description: 'Ayam goreng tepung renyah digeprek dengan sambal matah Bali segar & nasi.',
        tag: 'Pedas Segar',
        emoji: '🌶️',
        accentColor: '#ffedd5',
        available: true,
    },
    {
        id: 'MKN-06',
        name: 'Beef Burger & Cheese Fries',
        category: 'Makanan',
        price: 45000,
        description: 'Patty daging sapi juicy, keju cheddar leleh, selada segar, dan kentang keju.',
        tag: 'Signature',
        emoji: '🍔',
        accentColor: '#fef3c7',
        available: true,
    },
    {
        id: 'MKN-07',
        name: 'Rice Bowl Beef Bulgogi',
        category: 'Makanan',
        price: 42000,
        description: 'Irisan daging sapi panggang saus bulgogi manis gurih dengan wijen & telur.',
        tag: 'Korean',
        emoji: '🥩',
        accentColor: '#dcfce7',
        available: true,
    },
    {
        id: 'MKN-08',
        name: 'Soto Ayam Lamongan Hangat',
        category: 'Makanan',
        price: 29000,
        description: 'Kuah kuning gurih dengan koya, suwiran ayam, soun, telur rebus, dan nasi.',
        tag: 'Nusantara',
        emoji: '🍲',
        accentColor: '#fef9c3',
        available: true,
    },
    // === MINUMAN (8) ===
    {
        id: 'MNM-01',
        name: 'Es Kopi Susu Gula Aren',
        category: 'Minuman',
        price: 22000,
        description: 'Espresso arabika house blend dengan susu segar dan gula aren organik.',
        tag: 'Signature',
        emoji: '🧋',
        accentColor: '#ede9fe',
        available: true,
    },
    {
        id: 'MNM-02',
        name: 'Iced Matcha Latte',
        category: 'Minuman',
        price: 26000,
        description: 'Pure Uji Matcha Jepang berpadu dengan susu creamy dan es batu.',
        tag: 'Non-Kopi',
        emoji: '🍵',
        accentColor: '#dcfce7',
        available: true,
    },
    {
        id: 'MNM-03',
        name: 'Caramel Macchiato',
        category: 'Minuman',
        price: 28000,
        description: 'Espresso, susu steamed lembut, dan sirup karamel manis legit.',
        tag: 'Kopi',
        emoji: '☕',
        accentColor: '#ffedd5',
        available: true,
    },
    {
        id: 'MNM-04',
        name: 'Lychee Tea Segar',
        category: 'Minuman',
        price: 20000,
        description: 'Teh melati dingin dengan buah leci utuh dan sensasi segar.',
        tag: 'Fresh',
        emoji: '🍹',
        accentColor: '#fce7f3',
        available: true,
    },
    {
        id: 'MNM-05',
        name: 'Iced Americano House Blend',
        category: 'Minuman',
        price: 19000,
        description: 'Double shot espresso arabika Gayo disajikan dingin tanpa gula.',
        tag: 'Strong',
        emoji: '🖤',
        accentColor: '#e2e8f0',
        available: true,
    },
    {
        id: 'MNM-06',
        name: 'Red Velvet Latte',
        category: 'Minuman',
        price: 27000,
        description: 'Minuman red velvet creamy dengan sentuhan cokelat dan foam susu lembut.',
        tag: 'Sweet',
        emoji: '🥤',
        accentColor: '#ffe4e6',
        available: true,
    },
    {
        id: 'MNM-07',
        name: 'Chocolate Hazelnut Cream',
        category: 'Minuman',
        price: 26000,
        description: 'Cokelat Belgia pekat berpadu aroma hazelnut panggang dan whipped cream.',
        tag: 'Cokelat',
        emoji: '🍫',
        accentColor: '#fef3c7',
        available: true,
    },
    {
        id: 'MNM-08',
        name: 'Lemon Tea Mint Dingin',
        category: 'Minuman',
        price: 18000,
        description: 'Perpaduan teh hitam pilihan, perasan lemon segar, dan daun mint.',
        tag: 'Segar',
        emoji: '🍋',
        accentColor: '#fef9c3',
        available: true,
    },
    // === SNACK (8) ===
    {
        id: 'SNK-01',
        name: 'Kentang Goreng Truffle',
        category: 'Snack',
        price: 22000,
        description: 'French fries renyah berbumbu truffle parmesan dengan saus sambal & mayo.',
        tag: 'Crispy',
        emoji: '🍟',
        accentColor: '#fef9c3',
        available: true,
    },
    {
        id: 'SNK-02',
        name: 'Pisang Bakar Coklat Keju',
        category: 'Snack',
        price: 20000,
        description: 'Pisang kepok bakar mentega dengan topping coklat lumer dan keju parut.',
        tag: 'Manis',
        emoji: '🍌',
        accentColor: '#fef3c7',
        available: true,
    },
    {
        id: 'SNK-03',
        name: 'Tahu Walik Crispy',
        category: 'Snack',
        price: 18000,
        description: 'Tahu goreng isi adonan ayam gurih disajikan dengan sambal kecap pedas.',
        tag: 'Gurih',
        emoji: '🥟',
        accentColor: '#ffedd5',
        available: true,
    },
    {
        id: 'SNK-04',
        name: 'Churros Kayu Manis',
        category: 'Snack',
        price: 24000,
        description: 'Churros renyah bertabur gula kayu manis dengan saus celup dark chocolate.',
        tag: 'Dessert',
        emoji: '🥨',
        accentColor: '#fae8ff',
        available: true,
    },
    {
        id: 'SNK-05',
        name: 'Roti Bakar Kaya & Keju',
        category: 'Snack',
        price: 21000,
        description: 'Roti panggang tebal isi selai srikaya pandan dan keju cheddar melimpah.',
        tag: 'Klasik',
        emoji: '🍞',
        accentColor: '#dcfce7',
        available: true,
    },
    {
        id: 'SNK-06',
        name: 'Onion Rings Renyah',
        category: 'Snack',
        price: 20000,
        description: 'Cincin bawang bombay balut tepung krispi keemasan dengan saus tartar.',
        tag: 'Crunchy',
        emoji: '🧅',
        accentColor: '#ffedd5',
        available: true,
    },
    {
        id: 'SNK-07',
        name: 'Dimsum Ayam Udang (4 pcs)',
        category: 'Snack',
        price: 25000,
        description: 'Dimsum kukus hangat isi daging ayam dan udang dengan chili oil spesial.',
        tag: 'Gurih',
        emoji: '🥠',
        accentColor: '#fee2e2',
        available: true,
    },
    {
        id: 'SNK-08',
        name: 'Croffle Caramel Almond',
        category: 'Snack',
        price: 26000,
        description: 'Croissant waffle renyah berlapis saus karamel dan taburan almond panggang.',
        tag: 'Pastry',
        emoji: '🧇',
        accentColor: '#fef3c7',
        available: true,
    },
];
/**
 * Daftar kode promo yang valid di Cafe Pingopi.
 */
const PROMO_CODES = {
    PINGOPI10: { type: 'percent', value: 10, label: 'Diskon 10%' },
    HEMAT5K: { type: 'flat', value: 5000, label: 'Potongan Rp 5.000' },
};
/**
 * Daftar pesanan meja aktif awal (kosong agar data riwayat bersih saat dimulai).
 */
const INITIAL_ACTIVE_TABLES = [];
/**
 * Daftar opsi kustomisasi varian / add-ons awal yang dapat dikelola Admin.
 */
const INITIAL_ADDONS = [
    // Sugar Level
    { id: 'ADN-01', group: 'Sugar Level', name: 'Normal Sugar (100%)', extraPrice: 0, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    { id: 'ADN-02', group: 'Sugar Level', name: 'Less Sugar (50%)', extraPrice: 0, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    { id: 'ADN-03', group: 'Sugar Level', name: 'No Sugar (0%)', extraPrice: 0, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    { id: 'ADN-04', group: 'Sugar Level', name: 'Extra Gula Aren', extraPrice: 3000, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    // Ice Level
    { id: 'ADN-05', group: 'Ice Level', name: 'Normal Ice', extraPrice: 0, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    { id: 'ADN-06', group: 'Ice Level', name: 'Less Ice', extraPrice: 0, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    { id: 'ADN-07', group: 'Ice Level', name: 'Disajikan Hangat (Hot)', extraPrice: 0, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    // Pilihan Susu
    { id: 'ADN-08', group: 'Pilihan Susu', name: 'Fresh Milk (Standar)', extraPrice: 0, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    { id: 'ADN-09', group: 'Pilihan Susu', name: 'Oat Milk', extraPrice: 6000, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    { id: 'ADN-10', group: 'Pilihan Susu', name: 'Soy Milk (Kedelai)', extraPrice: 5000, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    // Ukuran Gelas
    { id: 'ADN-11', group: 'Ukuran Gelas', name: 'Regular Cup (12 oz)', extraPrice: 0, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    { id: 'ADN-12', group: 'Ukuran Gelas', name: 'Large Cup (16 oz)', extraPrice: 5000, active: true, applicableCategories: ['Minuman', 'Paketan'] },
    // Topping Tambahan (Makanan & Snack)
    { id: 'ADN-13', group: 'Topping Tambahan', name: 'Telur Mata Sapi', extraPrice: 5000, active: true, applicableCategories: ['Makanan', 'Paketan'] },
    { id: 'ADN-14', group: 'Topping Tambahan', name: 'Keju Mozzarella Leleh', extraPrice: 6000, active: true, applicableCategories: ['Makanan', 'Snack', 'Paketan'] },
    { id: 'ADN-15', group: 'Topping Tambahan', name: 'Saus Mentai Spesial', extraPrice: 4000, active: true, applicableCategories: ['Makanan', 'Snack'] },
];
/**
 * Master Data Bahan Baku dalam satuan terkecil (gr, ml, pcs) yang disesuaikan
 * 100% sama persis dengan seluruh 32 pilihan menu & varian Add-on Cafe Pingopi.
 */
const INITIAL_INGREDIENTS = [
    // Bahan Utama Minuman & Varian Susu/Gelas
    { id: 'ING-KOPI', name: 'Biji Kopi Arabika House Blend', unit: 'gr', currentStock: 1000, minStock: 180 },
    { id: 'ING-SUSU', name: 'Susu UHT Fresh Milk', unit: 'ml', currentStock: 1000, minStock: 500 },
    { id: 'ING-OAT', name: 'Oat Milk Barista', unit: 'ml', currentStock: 1000, minStock: 360 },
    { id: 'ING-SOY', name: 'Soy Milk (Susu Kedelai)', unit: 'ml', currentStock: 1000, minStock: 360 },
    { id: 'ING-AREN', name: 'Gula Aren Organik Cair', unit: 'ml', currentStock: 600, minStock: 150 },
    { id: 'ING-MATCHA', name: 'Bubuk Uji Matcha Jepang', unit: 'gr', currentStock: 500, minStock: 100 },
    { id: 'ING-REDVELVET', name: 'Bubuk Red Velvet', unit: 'gr', currentStock: 500, minStock: 100 },
    { id: 'ING-COKLAT', name: 'Bubuk Dark Chocolate Belgia', unit: 'gr', currentStock: 700, minStock: 150 },
    { id: 'ING-KARAMEL', name: 'Sirup Karamel', unit: 'ml', currentStock: 600, minStock: 120 },
    { id: 'ING-HAZELNUT', name: 'Sirup Hazelnut', unit: 'ml', currentStock: 600, minStock: 120 },
    { id: 'ING-TEH-MELATI', name: 'Daun Teh Melati', unit: 'gr', currentStock: 400, minStock: 80 },
    { id: 'ING-LECI', name: 'Buah Leci & Sirup Leci', unit: 'gr', currentStock: 800, minStock: 160 },
    { id: 'ING-TEH-HITAM', name: 'Daun Teh Hitam Pilihan', unit: 'gr', currentStock: 400, minStock: 80 },
    { id: 'ING-LEMON-MINT', name: 'Buah Lemon Segar & Daun Mint', unit: 'gr', currentStock: 700, minStock: 150 },
    // Bahan Utama Makanan Berat
    { id: 'ING-NASI', name: 'Beras / Nasi Putih Pulen', unit: 'gr', currentStock: 4000, minStock: 800 },
    { id: 'ING-AYAM', name: 'Daging Ayam Fillet (Katsu/Geprek/Suwir)', unit: 'gr', currentStock: 2500, minStock: 500 },
    { id: 'ING-PASTA', name: 'Pasta Spaghetti', unit: 'gr', currentStock: 1800, minStock: 400 },
    { id: 'ING-SMOKED-BEEF', name: 'Smoked Beef Carbonara', unit: 'gr', currentStock: 800, minStock: 150 },
    { id: 'ING-MIE', name: 'Mie Telur Tek-Tek', unit: 'gr', currentStock: 1800, minStock: 400 },
    { id: 'ING-SAWI-BUMBU', name: 'Sayur Sawi & Bumbu Rempah Mie/Nasgor', unit: 'gr', currentStock: 1200, minStock: 250 },
    { id: 'ING-SAMBAL-MATAH', name: 'Sambal Matah Bali Segar', unit: 'gr', currentStock: 700, minStock: 150 },
    { id: 'ING-BURGER-PATTY', name: 'Patty Daging Sapi Burger', unit: 'pcs', currentStock: 25, minStock: 6 },
    { id: 'ING-BURGER-BUN', name: 'Roti Burger Bun', unit: 'pcs', currentStock: 25, minStock: 6 },
    { id: 'ING-BEEF-BULGOGI', name: 'Daging Sapi Slice Saus Bulgogi', unit: 'gr', currentStock: 1600, minStock: 350 },
    { id: 'ING-SOTO-KOYA', name: 'Soun & Bumbu Kuah Soto Lamongan', unit: 'gr', currentStock: 1000, minStock: 200 },
    { id: 'ING-TELUR', name: 'Telur Ayam Segar', unit: 'pcs', currentStock: 40, minStock: 10 },
    { id: 'ING-KEJU', name: 'Keju Cheddar & Mozzarella', unit: 'gr', currentStock: 900, minStock: 200 },
    { id: 'ING-SAUS-MENTAI', name: 'Saus Teriyaki & Mentai Spesial', unit: 'ml', currentStock: 700, minStock: 150 },
    // Bahan Utama Snack
    { id: 'ING-KENTANG', name: 'Kentang Goreng Truffle (French Fries)', unit: 'gr', currentStock: 2400, minStock: 500 },
    { id: 'ING-PISANG', name: 'Pisang Kepok Bakar', unit: 'pcs', currentStock: 40, minStock: 10 },
    { id: 'ING-TAHU-WALIK', name: 'Tahu Walik Crispy Isi Ayam', unit: 'pcs', currentStock: 60, minStock: 15 },
    { id: 'ING-CHURROS', name: 'Churros Kayu Manis', unit: 'pcs', currentStock: 50, minStock: 12 },
    { id: 'ING-ROTI-BAKAR', name: 'Roti Tawar Tebal Panggang', unit: 'pcs', currentStock: 36, minStock: 8 },
    { id: 'ING-SRIKAYA', name: 'Selai Srikaya Pandan', unit: 'gr', currentStock: 600, minStock: 120 },
    { id: 'ING-ONION-RING', name: 'Bawang Bombay Onion Rings', unit: 'gr', currentStock: 1500, minStock: 300 },
    { id: 'ING-DIMSUM', name: 'Dimsum Ayam Udang', unit: 'pcs', currentStock: 60, minStock: 16 },
    { id: 'ING-CROISSANT', name: 'Butter Croissant & Croffle Dough', unit: 'pcs', currentStock: 35, minStock: 8 },
    { id: 'ING-ALMOND', name: 'Kacang Almond Panggang', unit: 'gr', currentStock: 400, minStock: 80 },
    // Kemasan Saji
    { id: 'ING-CUP-REG', name: 'Gelas Plastik Regular (12 oz)', unit: 'pcs', currentStock: 50, minStock: 12 },
    { id: 'ING-CUP-LRG', name: 'Gelas Plastik Large (16 oz)', unit: 'pcs', currentStock: 40, minStock: 10 },
    { id: 'ING-BOWL', name: 'Paper Bowl / Box Kemasan Makanan & Snack', unit: 'pcs', currentStock: 80, minStock: 20 },
];
/**
 * Pemetaan Takaran Resep (Bill of Materials / BOM) 1-ke-1 untuk seluruh 32 Menu Cafe Pingopi.
 */
const INITIAL_MENU_RECIPES = {
    // === MINUMAN (8 Menu) ===
    // MNM-01: Es Kopi Susu Gula Aren = Kopi 18 gr + Susu UHT 120 ml + Gula Aren 20 ml + Gelas 1 pcs
    'MNM-01': [
        { ingredientId: 'ING-KOPI', amount: 18 },
        { ingredientId: 'ING-SUSU', amount: 120 },
        { ingredientId: 'ING-AREN', amount: 20 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
    ],
    // MNM-02: Iced Matcha Latte
    'MNM-02': [
        { ingredientId: 'ING-MATCHA', amount: 20 },
        { ingredientId: 'ING-SUSU', amount: 140 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
    ],
    // MNM-03: Caramel Macchiato
    'MNM-03': [
        { ingredientId: 'ING-KOPI', amount: 18 },
        { ingredientId: 'ING-SUSU', amount: 130 },
        { ingredientId: 'ING-KARAMEL', amount: 20 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
    ],
    // MNM-04: Lychee Tea Segar
    'MNM-04': [
        { ingredientId: 'ING-TEH-MELATI', amount: 10 },
        { ingredientId: 'ING-LECI', amount: 45 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
    ],
    // MNM-05: Iced Americano House Blend
    'MNM-05': [
        { ingredientId: 'ING-KOPI', amount: 18 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
    ],
    // MNM-06: Red Velvet Latte
    'MNM-06': [
        { ingredientId: 'ING-REDVELVET', amount: 22 },
        { ingredientId: 'ING-SUSU', amount: 140 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
    ],
    // MNM-07: Chocolate Hazelnut Cream
    'MNM-07': [
        { ingredientId: 'ING-COKLAT', amount: 25 },
        { ingredientId: 'ING-HAZELNUT', amount: 15 },
        { ingredientId: 'ING-SUSU', amount: 130 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
    ],
    // MNM-08: Lemon Tea Mint Dingin
    'MNM-08': [
        { ingredientId: 'ING-TEH-HITAM', amount: 10 },
        { ingredientId: 'ING-LEMON-MINT', amount: 40 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
    ],
    // === MAKANAN (8 Menu) ===
    // MKN-01: Nasi Goreng Pingopi Spesial
    'MKN-01': [
        { ingredientId: 'ING-NASI', amount: 200 },
        { ingredientId: 'ING-AYAM', amount: 80 },
        { ingredientId: 'ING-TELUR', amount: 1 },
        { ingredientId: 'ING-SAWI-BUMBU', amount: 30 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // MKN-02: Chicken Katsu Rice Bowl
    'MKN-02': [
        { ingredientId: 'ING-NASI', amount: 200 },
        { ingredientId: 'ING-AYAM', amount: 120 },
        { ingredientId: 'ING-SAUS-MENTAI', amount: 25 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // MKN-03: Spaghetti Creamy Carbonara
    'MKN-03': [
        { ingredientId: 'ING-PASTA', amount: 160 },
        { ingredientId: 'ING-SMOKED-BEEF', amount: 50 },
        { ingredientId: 'ING-SUSU', amount: 60 },
        { ingredientId: 'ING-KEJU', amount: 25 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // MKN-04: Mie Tek-Tek Kuah Pingopi
    'MKN-04': [
        { ingredientId: 'ING-MIE', amount: 150 },
        { ingredientId: 'ING-TELUR', amount: 1 },
        { ingredientId: 'ING-SAWI-BUMBU', amount: 40 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // MKN-05: Ayam Geprek Sambal Matah
    'MKN-05': [
        { ingredientId: 'ING-NASI', amount: 200 },
        { ingredientId: 'ING-AYAM', amount: 130 },
        { ingredientId: 'ING-SAMBAL-MATAH', amount: 35 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // MKN-06: Beef Burger & Cheese Fries
    'MKN-06': [
        { ingredientId: 'ING-BURGER-PATTY', amount: 1 },
        { ingredientId: 'ING-BURGER-BUN', amount: 1 },
        { ingredientId: 'ING-KEJU', amount: 25 },
        { ingredientId: 'ING-KENTANG', amount: 100 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // MKN-07: Rice Bowl Beef Bulgogi
    'MKN-07': [
        { ingredientId: 'ING-NASI', amount: 200 },
        { ingredientId: 'ING-BEEF-BULGOGI', amount: 110 },
        { ingredientId: 'ING-TELUR', amount: 1 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // MKN-08: Soto Ayam Lamongan Hangat
    'MKN-08': [
        { ingredientId: 'ING-NASI', amount: 180 },
        { ingredientId: 'ING-AYAM', amount: 90 },
        { ingredientId: 'ING-SOTO-KOYA', amount: 45 },
        { ingredientId: 'ING-TELUR', amount: 1 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // === SNACK (8 Menu) ===
    // SNK-01: Kentang Goreng Truffle
    'SNK-01': [
        { ingredientId: 'ING-KENTANG', amount: 180 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // SNK-02: Pisang Bakar Coklat Keju
    'SNK-02': [
        { ingredientId: 'ING-PISANG', amount: 2 },
        { ingredientId: 'ING-COKLAT', amount: 20 },
        { ingredientId: 'ING-KEJU', amount: 20 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // SNK-03: Tahu Walik Crispy
    'SNK-03': [
        { ingredientId: 'ING-TAHU-WALIK', amount: 5 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // SNK-04: Churros Kayu Manis
    'SNK-04': [
        { ingredientId: 'ING-CHURROS', amount: 4 },
        { ingredientId: 'ING-COKLAT', amount: 25 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // SNK-05: Roti Bakar Kaya & Keju
    'SNK-05': [
        { ingredientId: 'ING-ROTI-BAKAR', amount: 2 },
        { ingredientId: 'ING-SRIKAYA', amount: 30 },
        { ingredientId: 'ING-KEJU', amount: 25 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // SNK-06: Onion Rings Renyah
    'SNK-06': [
        { ingredientId: 'ING-ONION-RING', amount: 150 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // SNK-07: Dimsum Ayam Udang (4 pcs)
    'SNK-07': [
        { ingredientId: 'ING-DIMSUM', amount: 4 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // SNK-08: Croffle Caramel Almond
    'SNK-08': [
        { ingredientId: 'ING-CROISSANT', amount: 2 },
        { ingredientId: 'ING-KARAMEL', amount: 20 },
        { ingredientId: 'ING-ALMOND', amount: 15 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // === PAKETAN (8 Menu — Akumulasi presisi dari menu di dalam masing-masing paket) ===
    // PKT-01: Paket Nongkrong Berdua (2 Es Kopi Susu + 1 Kentang Goreng Truffle + 1 Pisang Bakar)
    'PKT-01': [
        { ingredientId: 'ING-KOPI', amount: 36 },
        { ingredientId: 'ING-SUSU', amount: 240 },
        { ingredientId: 'ING-AREN', amount: 40 },
        { ingredientId: 'ING-CUP-REG', amount: 2 },
        { ingredientId: 'ING-KENTANG', amount: 180 },
        { ingredientId: 'ING-PISANG', amount: 2 },
        { ingredientId: 'ING-COKLAT', amount: 20 },
        { ingredientId: 'ING-KEJU', amount: 20 },
        { ingredientId: 'ING-BOWL', amount: 2 },
    ],
    // PKT-02: Paket Kopi & Croissant (1 Caramel Macchiato + 1 Butter Croissant)
    'PKT-02': [
        { ingredientId: 'ING-KOPI', amount: 18 },
        { ingredientId: 'ING-SUSU', amount: 130 },
        { ingredientId: 'ING-KARAMEL', amount: 20 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
        { ingredientId: 'ING-CROISSANT', amount: 1 },
    ],
    // PKT-03: Paket Kenyang Pingopi (1 Chicken Katsu Rice Bowl + 1 Lychee Tea Segar + 1 Tahu Walik)
    'PKT-03': [
        { ingredientId: 'ING-NASI', amount: 200 },
        { ingredientId: 'ING-AYAM', amount: 120 },
        { ingredientId: 'ING-SAUS-MENTAI', amount: 25 },
        { ingredientId: 'ING-TEH-MELATI', amount: 10 },
        { ingredientId: 'ING-LECI', amount: 45 },
        { ingredientId: 'ING-TAHU-WALIK', amount: 5 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
        { ingredientId: 'ING-BOWL', amount: 2 },
    ],
    // PKT-04: Paket Ramean Mabar 4 Orang (2 Kopi Susu & 2 Lychee Tea + Kentang & Tahu Walik + 2 Nasi Goreng)
    'PKT-04': [
        { ingredientId: 'ING-KOPI', amount: 36 },
        { ingredientId: 'ING-SUSU', amount: 240 },
        { ingredientId: 'ING-AREN', amount: 40 },
        { ingredientId: 'ING-TEH-MELATI', amount: 20 },
        { ingredientId: 'ING-LECI', amount: 90 },
        { ingredientId: 'ING-KENTANG', amount: 180 },
        { ingredientId: 'ING-TAHU-WALIK', amount: 5 },
        { ingredientId: 'ING-NASI', amount: 400 },
        { ingredientId: 'ING-AYAM', amount: 160 },
        { ingredientId: 'ING-TELUR', amount: 2 },
        { ingredientId: 'ING-SAWI-BUMBU', amount: 60 },
        { ingredientId: 'ING-CUP-REG', amount: 4 },
        { ingredientId: 'ING-BOWL', amount: 4 },
    ],
    // PKT-05: Paket Nugas Produktif (1 Iced Americano + 1 Roti Bakar Kaya & Keju)
    'PKT-05': [
        { ingredientId: 'ING-KOPI', amount: 18 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
        { ingredientId: 'ING-ROTI-BAKAR', amount: 2 },
        { ingredientId: 'ING-SRIKAYA', amount: 30 },
        { ingredientId: 'ING-KEJU', amount: 25 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // PKT-06: Paket Sore Manis (1 Iced Matcha Latte + 1 Croffle Caramel Almond)
    'PKT-06': [
        { ingredientId: 'ING-MATCHA', amount: 20 },
        { ingredientId: 'ING-SUSU', amount: 140 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
        { ingredientId: 'ING-CROISSANT', amount: 2 },
        { ingredientId: 'ING-KARAMEL', amount: 20 },
        { ingredientId: 'ING-ALMOND', amount: 15 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // PKT-07: Paket Pedas Mantap (1 Ayam Geprek Sambal Matah + 1 Lemon Tea Mint Dingin)
    'PKT-07': [
        { ingredientId: 'ING-NASI', amount: 200 },
        { ingredientId: 'ING-AYAM', amount: 130 },
        { ingredientId: 'ING-SAMBAL-MATAH', amount: 35 },
        { ingredientId: 'ING-TEH-HITAM', amount: 10 },
        { ingredientId: 'ING-LEMON-MINT', amount: 40 },
        { ingredientId: 'ING-CUP-REG', amount: 1 },
        { ingredientId: 'ING-BOWL', amount: 1 },
    ],
    // PKT-08: Paket Date Night Pingopi (2 Spaghetti Carbonara + 2 Red Velvet Latte + 1 Churros Kayu Manis)
    'PKT-08': [
        { ingredientId: 'ING-PASTA', amount: 320 },
        { ingredientId: 'ING-SMOKED-BEEF', amount: 100 },
        { ingredientId: 'ING-SUSU', amount: 400 },
        { ingredientId: 'ING-KEJU', amount: 50 },
        { ingredientId: 'ING-REDVELVET', amount: 44 },
        { ingredientId: 'ING-CHURROS', amount: 4 },
        { ingredientId: 'ING-COKLAT', amount: 25 },
        { ingredientId: 'ING-CUP-REG', amount: 2 },
        { ingredientId: 'ING-BOWL', amount: 3 },
    ],
};
/**
 * Aturan komposisi bahan untuk Varian / Add-on (substitusi maupun penambahan takaran).
 */
const INITIAL_ADDON_BOM_RULES = [
    // Sugar Level
    { addonId: 'ADN-02', replacesIngredientId: 'ING-AREN', ingredientId: 'ING-AREN', amount: 10 },
    { addonId: 'ADN-03', replacesIngredientId: 'ING-AREN', amount: 0 },
    { addonId: 'ADN-04', ingredientId: 'ING-AREN', amount: 15 },
    // Pilihan Susu: Oat Milk & Soy Milk menggantikan Susu UHT menjadi 120 ml susu alternatif
    { addonId: 'ADN-09', replacesIngredientId: 'ING-SUSU', ingredientId: 'ING-OAT', amount: 120 },
    { addonId: 'ADN-10', replacesIngredientId: 'ING-SUSU', ingredientId: 'ING-SOY', amount: 120 },
    // Ukuran Gelas Large menggantikan Gelas Regular -> Gelas Large
    { addonId: 'ADN-12', replacesIngredientId: 'ING-CUP-REG', ingredientId: 'ING-CUP-LRG', amount: 1 },
    // Topping Tambahan
    { addonId: 'ADN-13', ingredientId: 'ING-TELUR', amount: 1 },
    { addonId: 'ADN-14', ingredientId: 'ING-KEJU', amount: 25 },
    { addonId: 'ADN-15', ingredientId: 'ING-SAUS-MENTAI', amount: 20 },
];

// === posLogic.js ===
const TAX_RATE = 0.1; // Pajak Restoran (PB1) 10%
/**
 * Memformat angka menjadi format mata uang Rupiah (contoh: Rp 25.000).
 */
function formatRupiah(amount) {
    const rounded = Math.round(amount);
    const formatted = Math.abs(rounded)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return rounded < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
}
/**
 * Menghitung harga satuan item keranjang termasuk tambahan varian/add-ons.
 */
function getCartItemUnitPrice(item) {
    const addonTotal = (item.selectedAddons ?? []).reduce((sum, addon) => sum + addon.extraPrice, 0);
    return item.menu.price + addonTotal;
}
/**
 * Membuat kunci unik baris keranjang berdasarkan ID menu dan kombinasi add-ons.
 */
function buildCartKey(menuId, addons) {
    if (!addons || addons.length === 0)
        return menuId;
    const sortedIds = addons
        .map((a) => a.id)
        .sort()
        .join('+');
    return `${menuId}__${sortedIds}`;
}
/**
 * Menyaring daftar menu berdasarkan kategori dan kata kunci pencarian.
 */
function filterMenuItems(items, category, keyword) {
    const normalizedQuery = keyword.trim().toLowerCase();
    return items.filter((item) => {
        const matchCategory = category === 'Semua' || item.category === category;
        const matchKeyword = normalizedQuery === '' ||
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            item.tag.toLowerCase().includes(normalizedQuery);
        return matchCategory && matchKeyword;
    });
}
/**
 * Menambahkan menu (beserta opsi varian/add-ons jika ada) ke keranjang.
 * Jika kombinasi menu + varian sudah ada, jumlahnya ditambah 1.
 */
function addItemToCart(cart, menu, selectedAddons) {
    if (!menu.available) {
        return cart;
    }
    const key = buildCartKey(menu.id, selectedAddons);
    const existingIndex = cart.findIndex((entry) => (entry.cartKey ?? buildCartKey(entry.menu.id, entry.selectedAddons)) === key);
    if (existingIndex !== -1) {
        return cart.map((entry, idx) => idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry);
    }
    return [
        ...cart,
        {
            cartKey: key,
            menu,
            quantity: 1,
            selectedAddons: selectedAddons && selectedAddons.length > 0 ? [...selectedAddons] : undefined,
        },
    ];
}
/**
 * Mengubah jumlah item di keranjang berdasarkan cartKey atau menuId (+1 atau -1).
 * Jika jumlah menjadi <= 0, item dihapus dari keranjang.
 */
function updateCartItemQuantity(cart, keyOrMenuId, delta) {
    const updated = [];
    let matched = false;
    for (const item of cart) {
        const itemKey = item.cartKey ?? item.menu.id;
        if (!matched && (itemKey === keyOrMenuId || item.menu.id === keyOrMenuId)) {
            matched = true;
            const nextQty = item.quantity + delta;
            if (nextQty > 0) {
                updated.push({ ...item, quantity: nextQty });
            }
        }
        else {
            updated.push(item);
        }
    }
    return updated;
}
/**
 * Menghitung ringkasan pesanan: subtotal (termasuk add-ons), diskon promo, pajak 10%, dan total akhir.
 */
function calculateOrderSummary(cart, promoCode) {
    let subtotal = 0;
    let totalItems = 0;
    for (const item of cart) {
        subtotal += getCartItemUnitPrice(item) * item.quantity;
        totalItems += item.quantity;
    }
    let discount = 0;
    let promoApplied = null;
    const cleanCode = promoCode ? promoCode.trim().toUpperCase() : '';
    if (cleanCode && PROMO_CODES[cleanCode] && subtotal > 0) {
        const promo = PROMO_CODES[cleanCode];
        promoApplied = `${cleanCode} (${promo.label})`;
        if (promo.type === 'percent') {
            discount = Math.round((subtotal * promo.value) / 100);
        }
        else {
            discount = Math.min(promo.value, subtotal);
        }
    }
    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = Math.round(taxableAmount * TAX_RATE);
    const total = taxableAmount + tax;
    return {
        subtotal,
        discount,
        promoApplied,
        tax,
        total,
        totalItems,
    };
}
/**
 * Membuat nomor struk unik berbasis tanggal dan nomor acak.
 */
function generateReceiptNumber(now = new Date()) {
    const pad = (n) => n.toString().padStart(2, '0');
    const datePart = `${now.getFullYear().toString().slice(-2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
    const timePart = `${pad(now.getHours())}${pad(now.getMinutes())}`;
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    return `PNG-${datePart}-${timePart}-${randomSuffix}`;
}
/**
 * Memvalidasi input pembayaran dan menghasilkan struk transaksi jika valid.
 */
function validateAndProcessPayment(cart, tableNumber, customerName, cashierName, serviceType, payment) {
    if (cart.length === 0) {
        return {
            success: false,
            message: 'Keranjang pesanan masih kosong. Silakan pilih menu terlebih dahulu.',
            change: 0,
        };
    }
    const summary = calculateOrderSummary(cart, payment.promoCode);
    let change = 0;
    let cashReceived = undefined;
    let cardLast4 = undefined;
    if (payment.method === 'Tunai') {
        const paid = payment.cashReceived ?? 0;
        if (Number.isNaN(paid) || paid <= 0) {
            return {
                success: false,
                message: 'Masukkan nominal uang tunai yang valid.',
                change: 0,
            };
        }
        if (paid < summary.total) {
            const kurang = formatRupiah(summary.total - paid);
            return {
                success: false,
                message: `Uang tunai kurang ${kurang} dari total pembayaran.`,
                change: 0,
            };
        }
        cashReceived = paid;
        change = paid - summary.total;
    }
    else if (payment.method === 'Kartu') {
        const digits = (payment.cardLast4 ?? '').trim();
        if (!/^\d{4}$/.test(digits)) {
            return {
                success: false,
                message: 'Masukkan 4 digit terakhir kartu debit/kredit.',
                change: 0,
            };
        }
        cardLast4 = digits;
    }
    const now = new Date();
    const verificationStatus = payment.method === 'Tunai' ? 'Menunggu Konfirmasi' : 'Terverifikasi';
    const receipt = {
        receiptNumber: generateReceiptNumber(now),
        timestamp: now.toLocaleString('id-ID', {
            dateStyle: 'medium',
            timeStyle: 'short',
        }),
        createdAtIso: now.toISOString(),
        tableNumber: serviceType === 'Dine In' ? tableNumber || 'Meja 1' : '-',
        customerName: customerName.trim() || 'Tamu Pingopi',
        cashierName: cashierName.trim() || 'Barista Pingopi',
        serviceType,
        items: cart.map((item) => ({
            ...item,
            selectedAddons: item.selectedAddons ? [...item.selectedAddons] : undefined,
        })),
        summary,
        paymentMethod: payment.method,
        verificationStatus,
        cashReceived,
        change,
        cardLast4,
    };
    return {
        success: true,
        message: 'Pembayaran berhasil diproses!',
        change,
        receipt,
    };
}
/**
 * Menghasilkan representasi teks struk pembayaran (untuk cetak/terminal).
 */
function formatReceiptText(receipt) {
    const lines = [
        '========================================',
        '             CAFE PINGOPI               ',
        '   Jl. Kopi Nusantara No. 24, Malang    ',
        '========================================',
        `No. Struk : ${receipt.receiptNumber}`,
        `Waktu     : ${receipt.timestamp}`,
        `Kasir     : ${receipt.cashierName}`,
        `Pelanggan : ${receipt.customerName}`,
        `Layanan   : ${receipt.serviceType}${receipt.serviceType === 'Dine In' ? ` (${receipt.tableNumber})` : ''}`,
        '----------------------------------------',
    ];
    for (const item of receipt.items) {
        const unitPrice = getCartItemUnitPrice(item);
        const lineTotal = formatRupiah(unitPrice * item.quantity);
        lines.push(`${item.menu.name}`);
        if (item.selectedAddons && item.selectedAddons.length > 0) {
            const addonLabel = item.selectedAddons.map((a) => a.name).join(', ');
            lines.push(`  + Varian: ${addonLabel}`);
        }
        lines.push(`  ${item.quantity} x ${formatRupiah(unitPrice)} = ${lineTotal}`);
    }
    lines.push('----------------------------------------');
    lines.push(`Subtotal   : ${formatRupiah(receipt.summary.subtotal)}`);
    if (receipt.summary.discount > 0) {
        lines.push(`Diskon     : -${formatRupiah(receipt.summary.discount)}`);
    }
    lines.push(`Pajak 10%  : ${formatRupiah(receipt.summary.tax)}`);
    lines.push(`TOTAL      : ${formatRupiah(receipt.summary.total)}`);
    lines.push('----------------------------------------');
    lines.push(`Metode     : ${receipt.paymentMethod} (${receipt.verificationStatus})`);
    if (receipt.paymentMethod === 'Tunai' && receipt.cashReceived !== undefined) {
        lines.push(`Tunai      : ${formatRupiah(receipt.cashReceived)}`);
        lines.push(`Kembalian  : ${formatRupiah(receipt.change)}`);
    }
    else if (receipt.paymentMethod === 'Kartu' && receipt.cardLast4) {
        lines.push(`Kartu      : **** **** **** ${receipt.cardLast4}`);
    }
    else {
        lines.push(`Status     : LUNAS via ${receipt.paymentMethod}`);
    }
    lines.push('========================================');
    lines.push('  Terima kasih telah berkunjung ke      ');
    lines.push('            CAFE PINGOPI!               ');
    lines.push('========================================');
    return lines.join('\n');
}
// ============================================================================
// FUNGSI MODUL ADMIN (Autentikasi, Analitik, CRUD Menu, Verifikasi, Laporan CSV)
// ============================================================================
/**
 * Memvalidasi kredensial login Admin (username: admin123, password: admin123).
 */
function authenticateAdmin(username, password) {
    const cleanUser = username.trim().toLowerCase();
    return (cleanUser === 'admin123' || cleanUser === 'admin') && password === 'admin123';
}
/**
 * Menambah menu baru atau memperbarui menu yang sudah ada berdasarkan ID (CRUD).
 */
function upsertMenuItem(items, targetItem) {
    const exists = items.some((m) => m.id === targetItem.id);
    if (exists) {
        return items.map((m) => (m.id === targetItem.id ? { ...targetItem } : m));
    }
    return [{ ...targetItem }, ...items];
}
/**
 * Menghapus item menu dari katalog berdasarkan ID.
 */
function deleteMenuItem(items, menuId) {
    return items.filter((m) => m.id !== menuId);
}
/**
 * Mengubah cepat status ketersediaan menu (Ready <-> Sold Out) tanpa menghapus.
 */
function toggleMenuAvailability(items, menuId) {
    return items.map((m) => m.id === menuId ? { ...m, available: !m.available } : m);
}
/**
 * Menyaring riwayat transaksi berdasarkan periode: harian, mingguan, bulanan, atau semua.
 */
function filterReceiptsByPeriod(receipts, period, now = new Date()) {
    if (period === 'semua')
        return receipts;
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const msPerDay = 24 * 60 * 60 * 1000;
    return receipts.filter((r) => {
        const txTime = new Date(r.createdAtIso).getTime();
        if (Number.isNaN(txTime))
            return true;
        if (period === 'harian') {
            return txTime >= startOfToday;
        }
        if (period === 'mingguan') {
            return txTime >= now.getTime() - 7 * msPerDay;
        }
        if (period === 'bulanan') {
            return txTime >= now.getTime() - 30 * msPerDay;
        }
        return true;
    });
}
/**
 * Menghitung statistik ringkasan analitik harian pada Dashboard Admin.
 */
function calculateDashboardStats(receipts, menuItems, now = new Date()) {
    const todayReceipts = filterReceiptsByPeriod(receipts, 'harian', now);
    const todayOrders = todayReceipts.length;
    const todayRevenue = todayReceipts.reduce((sum, r) => sum + r.summary.total, 0);
    const averageOrderValue = todayOrders > 0 ? Math.round(todayRevenue / todayOrders) : 0;
    let readyMenuCount = 0;
    let soldOutMenuCount = 0;
    for (const m of menuItems) {
        if (m.available)
            readyMenuCount++;
        else
            soldOutMenuCount++;
    }
    return {
        todayRevenue,
        todayOrders,
        averageOrderValue,
        readyMenuCount,
        soldOutMenuCount,
    };
}
/**
 * Menghitung daftar produk terlaris (Best Seller) untuk grafik analitik stok.
 */
function calculateBestSellers(receipts, limit = 6) {
    const map = new Map();
    for (const r of receipts) {
        for (const item of r.items) {
            const unitPrice = getCartItemUnitPrice(item);
            const prev = map.get(item.menu.id);
            if (prev) {
                prev.quantitySold += item.quantity;
                prev.revenue += unitPrice * item.quantity;
            }
            else {
                map.set(item.menu.id, {
                    menu: item.menu,
                    quantitySold: item.quantity,
                    revenue: unitPrice * item.quantity,
                });
            }
        }
    }
    const sorted = Array.from(map.values()).sort((a, b) => b.quantitySold - a.quantitySold || b.revenue - a.revenue);
    const maxQty = sorted.length > 0 ? sorted[0].quantitySold : 1;
    return sorted.slice(0, limit).map((entry) => ({
        menuId: entry.menu.id,
        name: entry.menu.name,
        category: entry.menu.category,
        emoji: entry.menu.emoji,
        quantitySold: entry.quantitySold,
        revenue: entry.revenue,
        percentage: Math.max(8, Math.round((entry.quantitySold / maxQty) * 100)),
    }));
}
/**
 * Mengonfirmasi / memverifikasi status pembayaran transaksi di kasir/admin.
 */
function toggleReceiptVerification(receipts, receiptNumber) {
    return receipts.map((r) => r.receiptNumber === receiptNumber
        ? {
            ...r,
            verificationStatus: r.verificationStatus === 'Terverifikasi'
                ? 'Menunggu Konfirmasi'
                : 'Terverifikasi',
        }
        : r);
}
/**
 * Menghasilkan konten file CSV (kompatibel Microsoft Excel dengan UTF-8 BOM) dari daftar transaksi.
 */
function generateSalesCsv(receipts) {
    const escapeCsv = (val) => {
        const str = String(val).replace(/"/g, '""');
        return `"${str}"`;
    };
    const headers = [
        'No. Struk',
        'Waktu Transaksi',
        'Pelanggan',
        'Layanan',
        'Meja',
        'Metode Pembayaran',
        'Status Verifikasi',
        'Daftar Pesanan',
        'Subtotal (Rp)',
        'Diskon (Rp)',
        'Pajak 10% (Rp)',
        'Total Bayar (Rp)',
    ];
    const rows = receipts.map((r) => {
        const itemsSummary = r.items
            .map((i) => {
            const addonText = i.selectedAddons && i.selectedAddons.length > 0
                ? ` [${i.selectedAddons.map((a) => a.name).join('; ')}]`
                : '';
            return `${i.menu.name}${addonText} x${i.quantity}`;
        })
            .join(' | ');
        return [
            r.receiptNumber,
            r.timestamp,
            r.customerName,
            r.serviceType,
            r.tableNumber,
            r.paymentMethod,
            r.verificationStatus,
            itemsSummary,
            r.summary.subtotal,
            r.summary.discount,
            r.summary.tax,
            r.summary.total,
        ]
            .map(escapeCsv)
            .join(',');
    });
    return '\uFEFF' + [headers.map(escapeCsv).join(','), ...rows].join('\r\n');
}
// ============================================================================
// SISTEM PENCATATAN BAHAN BAKU OTOMATIS, RESEP (BOM), RESTOCK, WASTE & OPNAME
// ============================================================================
/**
 * Menghitung total pemakaian bahan baku dari keranjang pesanan:
 * Bahan Terpakai = Takaran Resep (termasuk substitusi/tambahan Add-on) x Quantity.
 */
function calculateCartIngredientUsage(cart, menuRecipes, addonRules) {
    const totalUsage = new Map();
    for (const item of cart) {
        const baseRecipe = menuRecipes[item.menu.id] ?? [];
        const perUnitMap = new Map();
        for (const bom of baseRecipe) {
            perUnitMap.set(bom.ingredientId, (perUnitMap.get(bom.ingredientId) ?? 0) + bom.amount);
        }
        if (item.selectedAddons && item.selectedAddons.length > 0) {
            for (const chosen of item.selectedAddons) {
                const matchingRules = addonRules.filter((r) => r.addonId === chosen.id);
                for (const rule of matchingRules) {
                    if (rule.replacesIngredientId) {
                        perUnitMap.delete(rule.replacesIngredientId);
                        if (rule.ingredientId && rule.amount > 0) {
                            perUnitMap.set(rule.ingredientId, (perUnitMap.get(rule.ingredientId) ?? 0) + rule.amount);
                        }
                    }
                    else if (rule.ingredientId && rule.amount > 0) {
                        perUnitMap.set(rule.ingredientId, (perUnitMap.get(rule.ingredientId) ?? 0) + rule.amount);
                    }
                }
            }
        }
        for (const [ingId, unitAmount] of perUnitMap.entries()) {
            const used = unitAmount * item.quantity;
            if (used > 0) {
                totalUsage.set(ingId, (totalUsage.get(ingId) ?? 0) + used);
            }
        }
    }
    return totalUsage;
}
/**
 * Menyinkronkan ketersediaan menu (Ready / Auto Sold-Out) terhadap sisa stok bahan baku.
 * Jika salah satu bahan utama pada resep habis atau kurang dari takaran 1 porsi,
 * menu otomatis diubah menjadi Sold Out (available = false).
 */
function syncMenuAvailabilityWithStock(menus, ingredients, menuRecipes, manuallyDisabledIds = new Set()) {
    const stockMap = new Map();
    for (const ing of ingredients) {
        stockMap.set(ing.id, ing.currentStock);
    }
    const newlyAutoSoldOut = [];
    const updatedMenus = menus.map((menu) => {
        if (manuallyDisabledIds.has(menu.id)) {
            return { ...menu, available: false };
        }
        const recipe = menuRecipes[menu.id];
        if (!recipe || recipe.length === 0) {
            return menu;
        }
        const canMakeOnePortion = recipe.every((bom) => {
            const availableStock = stockMap.get(bom.ingredientId);
            return availableStock !== undefined && availableStock >= bom.amount && availableStock > 0;
        });
        if (!canMakeOnePortion && menu.available) {
            const soldOutMenu = { ...menu, available: false };
            newlyAutoSoldOut.push(soldOutMenu);
            return soldOutMenu;
        }
        if (canMakeOnePortion && !menu.available) {
            return { ...menu, available: true };
        }
        return menu;
    });
    return { menus: updatedMenus, newlyAutoSoldOut };
}
/**
 * Memotong stok bahan baku secara otomatis saat transaksi dinyatakan berhasil,
 * mencatat log mutasi, mendeteksi stok menipis (<= threshold), dan memicu Auto Sold-Out.
 */
function deductStockFromOrder(cart, receiptNumber, ingredients, menus, menuRecipes, addonRules, manuallyDisabledIds = new Set()) {
    const usageMap = calculateCartIngredientUsage(cart, menuRecipes, addonRules);
    const nowLabel = new Date().toLocaleString('id-ID', {
        dateStyle: 'short',
        timeStyle: 'short',
    });
    const newLogs = [];
    const lowStockAlerts = [];
    const depletedIngredients = [];
    const updatedIngredients = ingredients.map((ing) => {
        const used = usageMap.get(ing.id) ?? 0;
        if (used <= 0)
            return ing;
        const finalStock = Math.max(0, ing.currentStock - used);
        const updated = { ...ing, currentStock: finalStock };
        newLogs.push({
            id: `LOG-${Date.now()}-${ing.id}-${Math.floor(Math.random() * 1000)}`,
            timestamp: nowLabel,
            ingredientId: ing.id,
            ingredientName: ing.name,
            unit: ing.unit,
            type: 'penjualan',
            delta: -used,
            finalStock,
            note: `Pemotongan otomatis Struk ${receiptNumber}`,
        });
        if (finalStock === 0) {
            depletedIngredients.push(updated);
        }
        else if (finalStock <= ing.minStock) {
            lowStockAlerts.push(updated);
        }
        return updated;
    });
    const syncResult = syncMenuAvailabilityWithStock(menus, updatedIngredients, menuRecipes, manuallyDisabledIds);
    return {
        ingredients: updatedIngredients,
        menus: syncResult.menus,
        newLogs,
        lowStockAlerts,
        depletedIngredients,
        autoSoldOutMenus: syncResult.newlyAutoSoldOut,
    };
}
/**
 * Mengelola input Belanja Bahan Baru (Restock), Bahan Rusak/Tumpah (Waste),
 * serta Penyesuaian Cek Fisik Gudang (Stock Opname).
 */
function adjustIngredientStock(ingredients, menus, menuRecipes, ingredientId, mutationType, inputAmount, note, manuallyDisabledIds = new Set()) {
    const cleanAmount = Math.max(0, Math.round(inputAmount));
    const nowLabel = new Date().toLocaleString('id-ID', {
        dateStyle: 'short',
        timeStyle: 'short',
    });
    const newLogs = [];
    const lowStockAlerts = [];
    const depletedIngredients = [];
    const updatedIngredients = ingredients.map((ing) => {
        if (ing.id !== ingredientId)
            return ing;
        let finalStock = ing.currentStock;
        if (mutationType === 'restock') {
            finalStock = ing.currentStock + cleanAmount;
        }
        else if (mutationType === 'waste') {
            finalStock = Math.max(0, ing.currentStock - cleanAmount);
        }
        else if (mutationType === 'opname') {
            finalStock = cleanAmount;
        }
        const delta = finalStock - ing.currentStock;
        const updated = { ...ing, currentStock: finalStock };
        const defaultNote = mutationType === 'restock'
            ? 'Belanja / Restock bahan baku'
            : mutationType === 'waste'
                ? 'Bahan tumpah / rusak (Waste)'
                : 'Penyesuaian fisik gudang (Stock Opname)';
        newLogs.push({
            id: `LOG-${Date.now()}-${ing.id}-${Math.floor(Math.random() * 1000)}`,
            timestamp: nowLabel,
            ingredientId: ing.id,
            ingredientName: ing.name,
            unit: ing.unit,
            type: mutationType,
            delta,
            finalStock,
            note: note.trim() || defaultNote,
        });
        if (mutationType !== 'restock') {
            if (finalStock === 0) {
                depletedIngredients.push(updated);
            }
            else if (finalStock <= ing.minStock) {
                lowStockAlerts.push(updated);
            }
        }
        return updated;
    });
    const syncResult = syncMenuAvailabilityWithStock(menus, updatedIngredients, menuRecipes, manuallyDisabledIds);
    return {
        ingredients: updatedIngredients,
        menus: syncResult.menus,
        newLogs,
        lowStockAlerts,
        depletedIngredients,
        autoSoldOutMenus: syncResult.newlyAutoSoldOut,
    };
}

// === app.js ===
const cloneRecipes = () => {
    const copy = {};
    for (const [k, list] of Object.entries(INITIAL_MENU_RECIPES)) {
        copy[k] = list.map((b) => ({ ...b }));
    }
    return copy;
};
const state = {
    menuItems: MENU_ITEMS.map((m) => ({ ...m })),
    addons: INITIAL_ADDONS.map((a) => ({ ...a })),
    ingredients: INITIAL_INGREDIENTS.map((i) => ({ ...i })),
    menuRecipes: cloneRecipes(),
    addonBomRules: INITIAL_ADDON_BOM_RULES.map((r) => ({ ...r })),
    inventoryLogs: [],
    manuallyDisabledIds: new Set(),
    selectedBomMenuId: 'MNM-01',
    inventoryCategoryFilter: 'Semua',
    activeCategory: 'Semua',
    adminCategoryFilter: 'Semua',
    searchKeyword: '',
    serviceType: 'Dine In',
    tableNumber: 'Meja 4',
    customerName: 'Tamu Pingopi',
    cashierName: 'Rina (Kasir)',
    cart: [],
    paymentMethod: 'QRIS',
    promoCode: '',
    cashReceived: '',
    cardLast4: '',
    activeTables: [...INITIAL_ACTIVE_TABLES],
    receiptHistory: [],
    currentReceipt: null,
    activeNav: 'menu',
    previousPosNav: 'menu',
    isAdminLoggedIn: false,
    activeAdminTab: 'dashboard',
    reportPeriod: 'harian',
    notifications: [],
    soundEnabled: true,
    pickerTargetMenu: null,
    uploadedMenuDataUrl: '',
    errorMessage: null,
};
const CATEGORIES = [
    { key: 'Semua', label: 'Semua Menu', icon: '⊞' },
    { key: 'Paketan', label: 'Paketan', icon: '🎁' },
    { key: 'Makanan', label: 'Makanan', icon: '🍽️' },
    { key: 'Minuman', label: 'Minuman', icon: '☕' },
    { key: 'Snack', label: 'Snack', icon: '🍟' },
];
const ACCENT_PALETTE = {
    Paketan: '#d1fae5',
    Makanan: '#ffedd5',
    Minuman: '#ede9fe',
    Snack: '#fef9c3',
};
// ============================================================================
// REAL-TIME NOTIFICATION (SOUND CHIME + FLOATING TOAST)
// ============================================================================
function playNotificationChime() {
    if (!state.soundEnabled)
        return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx)
            return;
        const ctx = new AudioCtx();
        const playTone = (freq, startOffset, duration) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.12, ctx.currentTime + startOffset);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + startOffset);
            osc.stop(ctx.currentTime + startOffset + duration);
        };
        playTone(880, 0, 0.18);
        playTone(1174.66, 0.16, 0.28);
    }
    catch {
        // Ignore audio context restriction if browser blocks autoplay
    }
}
function showToast(title, message) {
    const container = document.getElementById('toastContainer');
    if (!container)
        return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML = `<strong>${title}</strong><p>${message}</p>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 4200);
}
function pushNotification(type, title, message) {
    const nowStr = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
    });
    state.notifications.unshift({
        id: `NTF-${Date.now()}-${Math.floor(Math.random() * 100)}`,
        type,
        title,
        message,
        time: nowStr,
        read: state.activeNav === 'admin' && state.activeAdminTab === 'dashboard',
    });
    playNotificationChime();
    showToast(title, message);
    renderNotifBadge();
    if (state.isAdminLoggedIn) {
        renderAdminDashboard();
    }
}
function renderNotifBadge() {
    const badge = document.getElementById('adminNotifBadge');
    if (!badge)
        return;
    const unread = state.notifications.filter((n) => !n.read).length;
    if (unread > 0) {
        badge.textContent = String(unread);
        badge.classList.remove('hidden');
    }
    else {
        badge.classList.add('hidden');
    }
}
// ============================================================================
// POS VIEWS (CATEGORIES, MENU GRID, VARIANT PICKER, CART, RECEIPT)
// ============================================================================
function getCategoryCount(category) {
    if (category === 'Semua')
        return state.menuItems.length;
    return state.menuItems.filter((item) => item.category === category).length;
}
function getCartQuantityForMenu(menuId) {
    return state.cart
        .filter((c) => c.menu.id === menuId)
        .reduce((sum, c) => sum + c.quantity, 0);
}
function getApplicableAddons(category) {
    return state.addons.filter((a) => a.active && a.applicableCategories.includes(category));
}
function renderCategories() {
    const container = document.getElementById('categoryList');
    if (!container)
        return;
    container.innerHTML = CATEGORIES.map((cat) => {
        const isActive = state.activeCategory === cat.key;
        const count = getCategoryCount(cat.key);
        return `
      <button
        type="button"
        class="category-card ${isActive ? 'active' : ''}"
        data-category="${cat.key}"
      >
        <span class="category-icon">${cat.icon}</span>
        <div class="category-meta">
          <span class="category-name">${cat.label}</span>
          <span class="category-count">${count} Item</span>
        </div>
      </button>
    `;
    }).join('');
    container.querySelectorAll('.category-card').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.activeCategory = btn.dataset.category || 'Semua';
            renderCategories();
            renderMenuGrid();
        });
    });
}
function renderMenuGrid() {
    const grid = document.getElementById('menuGrid');
    if (!grid)
        return;
    const filtered = filterMenuItems(state.menuItems, state.activeCategory, state.searchKeyword);
    if (filtered.length === 0) {
        grid.innerHTML = `
      <div class="empty-menu-state">
        <div class="empty-emoji">🔍</div>
        <h3>Menu tidak ditemukan</h3>
        <p>Coba kata kunci lain atau pilih kategori "Semua Menu".</p>
      </div>
    `;
        return;
    }
    grid.innerHTML = filtered
        .map((item) => {
        const qty = getCartQuantityForMenu(item.id);
        const isSelected = qty > 0;
        const hasVariants = getApplicableAddons(item.category).length > 0;
        const visualContent = item.imageUrl
            ? `<img src="${item.imageUrl}" alt="${item.name}" class="menu-photo" />`
            : `<span class="menu-emoji" aria-hidden="true">${item.emoji}</span>`;
        let actionHtml = '';
        if (!item.available) {
            actionHtml = `<button type="button" class="btn-SoldOut" disabled>Habis (Sold Out)</button>`;
        }
        else if (qty === 0) {
            actionHtml = `
          <div class="menu-actions-row">
            <button type="button" class="btn-add-dish" data-add-id="${item.id}">+ Pesan</button>
            ${hasVariants
                ? `<button type="button" class="btn-variant" data-variant-id="${item.id}" title="Kustomisasi Varian">⚙️ Varian</button>`
                : ''}
          </div>
        `;
        }
        else {
            actionHtml = `
          <div class="menu-actions-row">
            <div class="qty-stepper" style="flex: 1;">
              <button type="button" class="qty-btn" data-dec-id="${item.id}" aria-label="Kurangi">−</button>
              <span class="qty-value">${qty}</span>
              <button type="button" class="qty-btn" data-inc-id="${item.id}" aria-label="Tambah">+</button>
            </div>
            ${hasVariants
                ? `<button type="button" class="btn-variant" data-variant-id="${item.id}" title="Tambah dengan Varian Lain">⚙️+</button>`
                : ''}
          </div>
        `;
        }
        return `
        <article class="menu-card ${isSelected ? 'in-cart' : ''} ${!item.available ? 'sold-out' : ''}">
          <div class="menu-thumb" style="background: ${item.accentColor};">
            ${!item.available
            ? `<span class="soldout-badge">SOLD OUT</span>`
            : item.discountBadge
                ? `<span class="discount-badge">${item.discountBadge}</span>`
                : ''}
            ${visualContent}
            <span class="menu-cat-pill">${item.category}</span>
          </div>
          <div class="menu-body">
            <h3 class="menu-title">${item.name}</h3>
            <p class="menu-desc">${item.description}</p>
            <div class="menu-price-row">
              <div class="price-group">
                <span class="menu-price">${formatRupiah(item.price)}</span>
                ${item.originalPrice
            ? `<span class="menu-old-price">${formatRupiah(item.originalPrice)}</span>`
            : ''}
              </div>
              <span class="menu-tag">${item.tag}</span>
            </div>
            ${actionHtml}
          </div>
        </article>
      `;
    })
        .join('');
    grid.querySelectorAll('[data-add-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const menu = state.menuItems.find((m) => m.id === btn.dataset.addId);
            if (menu) {
                state.cart = addItemToCart(state.cart, menu);
                state.errorMessage = null;
                renderAllOrderViews();
            }
        });
    });
    grid.querySelectorAll('[data-inc-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const menu = state.menuItems.find((m) => m.id === btn.dataset.incId);
            if (menu) {
                state.cart = addItemToCart(state.cart, menu);
                state.errorMessage = null;
                renderAllOrderViews();
            }
        });
    });
    grid.querySelectorAll('[data-dec-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.cart = updateCartItemQuantity(state.cart, btn.dataset.decId, -1);
            state.errorMessage = null;
            renderAllOrderViews();
        });
    });
    grid.querySelectorAll('[data-variant-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const menu = state.menuItems.find((m) => m.id === btn.dataset.variantId);
            if (menu) {
                openAddonPickerModal(menu);
            }
        });
    });
}
function openAddonPickerModal(menu) {
    state.pickerTargetMenu = menu;
    const modal = document.getElementById('addonPickerModal');
    const title = document.getElementById('addonPickerTitle');
    const body = document.getElementById('addonPickerBody');
    if (!modal || !title || !body)
        return;
    title.textContent = `Varian — ${menu.name}`;
    const applicable = getApplicableAddons(menu.category);
    const grouped = new Map();
    for (const addon of applicable) {
        const list = grouped.get(addon.group) ?? [];
        list.push(addon);
        grouped.set(addon.group, list);
    }
    body.innerHTML = Array.from(grouped.entries())
        .map(([groupName, options]) => {
        const isMulti = groupName === 'Topping Tambahan';
        const inputType = isMulti ? 'checkbox' : 'radio';
        return `
        <div class="picker-group">
          <h4>${groupName} ${isMulti ? '(Bisa pilih >1)' : '(Pilih 1)'}</h4>
          <div class="picker-options">
            ${options
            .map((opt, idx) => `
                <label class="picker-opt-label">
                  <input
                    type="${inputType}"
                    name="picker_${groupName.replace(/\s+/g, '_')}"
                    value="${opt.id}"
                    ${!isMulti && idx === 0 ? 'checked' : ''}
                  />
                  <span>
                    ${opt.name}
                    ${opt.extraPrice > 0 ? `<strong>(+${formatRupiah(opt.extraPrice)})</strong>` : ''}
                  </span>
                </label>
              `)
            .join('')}
          </div>
        </div>
      `;
    })
        .join('');
    modal.classList.remove('hidden');
}
function renderActiveTables() {
    const container = document.getElementById('activeTablesBar');
    if (!container)
        return;
    if (state.activeTables.length === 0) {
        container.innerHTML = '';
        return;
    }
    container.innerHTML = state.activeTables
        .slice(0, 4)
        .map((t) => `
      <div class="table-pill">
        <span class="table-badge ${t.status === 'Siap' ? 'ready' : 'process'}">${t.tableCode}</span>
        <div class="table-info">
          <div class="table-customer">${t.customerName}</div>
          <div class="table-sub">${t.itemCount} Item • ${t.serviceType}</div>
        </div>
        <span class="status-tag ${t.status === 'Siap' ? 'ready' : 'process'}">${t.status}</span>
      </div>
    `)
        .join('');
}
function renderCartAndSummary() {
    const cartContainer = document.getElementById('cartItems');
    const summaryContainer = document.getElementById('orderSummaryBox');
    const paymentExtra = document.getElementById('paymentExtraBox');
    const errorBox = document.getElementById('paymentError');
    if (!cartContainer || !summaryContainer || !paymentExtra || !errorBox)
        return;
    if (state.errorMessage) {
        errorBox.textContent = state.errorMessage;
        errorBox.classList.remove('hidden');
    }
    else {
        errorBox.classList.add('hidden');
    }
    if (state.cart.length === 0) {
        cartContainer.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <p>Belum ada pesanan</p>
        <span>Pilih menu Paketan, Makanan, Minuman, atau Snack di sebelah kiri.</span>
      </div>
    `;
    }
    else {
        cartContainer.innerHTML = state.cart
            .map((item) => {
            const unitPrice = getCartItemUnitPrice(item);
            const key = item.cartKey ?? item.menu.id;
            const addonsDesc = item.selectedAddons && item.selectedAddons.length > 0
                ? `<div class="cart-addons-text">+ ${item.selectedAddons.map((a) => a.name).join(', ')}</div>`
                : '';
            return `
          <div class="cart-item">
            <div class="cart-thumb" style="background: ${item.menu.accentColor};">${item.menu.emoji}</div>
            <div class="cart-info">
              <div class="cart-name">${item.menu.name}</div>
              ${addonsDesc}
              <div class="cart-unit">${formatRupiah(unitPrice)} × ${item.quantity}</div>
            </div>
            <div class="cart-right">
              <div class="cart-subtotal">${formatRupiah(unitPrice * item.quantity)}</div>
              <div class="cart-mini-ctrl">
                <button type="button" data-cart-dec="${key}">−</button>
                <button type="button" data-cart-inc="${key}">+</button>
              </div>
            </div>
          </div>
        `;
        })
            .join('');
        cartContainer.querySelectorAll('[data-cart-inc]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.cart = updateCartItemQuantity(state.cart, btn.dataset.cartInc, 1);
                renderAllOrderViews();
            });
        });
        cartContainer.querySelectorAll('[data-cart-dec]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.cart = updateCartItemQuantity(state.cart, btn.dataset.cartDec, -1);
                renderAllOrderViews();
            });
        });
    }
    const summary = calculateOrderSummary(state.cart, state.promoCode);
    summaryContainer.innerHTML = `
    <div class="summary-row">
      <span>Subtotal (${summary.totalItems} item)</span>
      <span>${formatRupiah(summary.subtotal)}</span>
    </div>
    ${summary.discount > 0
        ? `<div class="summary-row discount-row">
            <span>Promo (${summary.promoApplied})</span>
            <span>−${formatRupiah(summary.discount)}</span>
          </div>`
        : ''}
    <div class="summary-row">
      <span>Pajak Restoran (10%)</span>
      <span>${formatRupiah(summary.tax)}</span>
    </div>
    <div class="summary-divider"></div>
    <div class="summary-row total-row">
      <span>Total Bayar</span>
      <span>${formatRupiah(summary.total)}</span>
    </div>
  `;
    if (state.paymentMethod === 'Tunai') {
        const cashNum = Number(state.cashReceived) || 0;
        const previewChange = cashNum >= summary.total && summary.total > 0 ? cashNum - summary.total : 0;
        paymentExtra.innerHTML = `
      <div class="payment-detail-card">
        <label for="cashInput">Nominal Uang Tunai (Rp)</label>
        <input
          id="cashInput"
          type="number"
          min="0"
          step="1000"
          placeholder="Contoh: 100000"
          value="${state.cashReceived}"
        />
        <div class="quick-cash-row">
          <button type="button" class="quick-cash-btn" data-cash="${summary.total}">Uang Pas</button>
          <button type="button" class="quick-cash-btn" data-cash="50000">50K</button>
          <button type="button" class="quick-cash-btn" data-cash="100000">100K</button>
        </div>
        ${cashNum > 0 && summary.total > 0
            ? `<div class="change-preview ${cashNum < summary.total ? 'insufficient' : ''}">
                ${cashNum >= summary.total
                ? `Estimasi Kembalian: <strong>${formatRupiah(previewChange)}</strong>`
                : `Kurang: <strong>${formatRupiah(summary.total - cashNum)}</strong>`}
              </div>`
            : ''}
      </div>
    `;
        const cashInput = document.getElementById('cashInput');
        cashInput?.addEventListener('input', () => {
            state.cashReceived = cashInput.value;
            state.errorMessage = null;
            const previewEl = paymentExtra.querySelector('.change-preview');
            const val = Number(cashInput.value) || 0;
            if (previewEl && summary.total > 0) {
                if (val >= summary.total) {
                    previewEl.className = 'change-preview';
                    previewEl.innerHTML = `Estimasi Kembalian: <strong>${formatRupiah(val - summary.total)}</strong>`;
                }
                else {
                    previewEl.className = 'change-preview insufficient';
                    previewEl.innerHTML = `Kurang: <strong>${formatRupiah(summary.total - val)}</strong>`;
                }
            }
            else if (!previewEl && val > 0) {
                renderCartAndSummary();
            }
        });
        paymentExtra.querySelectorAll('.quick-cash-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.cashReceived = btn.dataset.cash || '';
                state.errorMessage = null;
                renderCartAndSummary();
            });
        });
    }
    else if (state.paymentMethod === 'Kartu') {
        paymentExtra.innerHTML = `
      <div class="payment-detail-card">
        <label for="cardLast4Input">4 Digit Terakhir Kartu Debit / Kredit</label>
        <input
          id="cardLast4Input"
          type="text"
          maxlength="4"
          inputmode="numeric"
          placeholder="Contoh: 4821"
          value="${state.cardLast4}"
        />
      </div>
    `;
        const cardInput = document.getElementById('cardLast4Input');
        cardInput?.addEventListener('input', () => {
            state.cardLast4 = cardInput.value.replace(/\D/g, '').slice(0, 4);
            cardInput.value = state.cardLast4;
            state.errorMessage = null;
        });
    }
    else {
        paymentExtra.innerHTML = `
      <div class="payment-detail-card qris-hint">
        <span>⚡</span>
        <div>
          <strong>Pembayaran Otomatis (${state.paymentMethod})</strong>
          <p>Status pembayaran akan otomatis terverifikasi saat pesanan dibuat.</p>
        </div>
      </div>
    `;
    }
}
function renderReceiptModal(receipt) {
    const modal = document.getElementById('receiptModal');
    const body = document.getElementById('receiptBody');
    if (!modal || !body)
        return;
    const itemsHtml = receipt.items
        .map((item) => {
        const unitPrice = getCartItemUnitPrice(item);
        const addonLine = item.selectedAddons && item.selectedAddons.length > 0
            ? `<div style="font-size:11px;color:#555;">+ ${item.selectedAddons
                .map((a) => a.name)
                .join(', ')}</div>`
            : '';
        return `
        <div class="rcp-item">
          <div class="rcp-item-name">${item.menu.name}</div>
          ${addonLine}
          <div class="rcp-item-line">
            <span>${item.quantity} × ${formatRupiah(unitPrice)}</span>
            <span>${formatRupiah(unitPrice * item.quantity)}</span>
          </div>
        </div>
      `;
    })
        .join('');
    let paymentInfoHtml = `
    <div class="rcp-row"><span>Metode Bayar</span><strong>${receipt.paymentMethod}</strong></div>
    <div class="rcp-row"><span>Status</span><span>${receipt.verificationStatus}</span></div>
  `;
    if (receipt.paymentMethod === 'Tunai' && receipt.cashReceived !== undefined) {
        paymentInfoHtml += `
      <div class="rcp-row"><span>Tunai Diterima</span><span>${formatRupiah(receipt.cashReceived)}</span></div>
      <div class="rcp-row"><span>Kembalian</span><strong>${formatRupiah(receipt.change)}</strong></div>
    `;
    }
    else if (receipt.paymentMethod === 'Kartu' && receipt.cardLast4) {
        paymentInfoHtml += `
      <div class="rcp-row"><span>No. Kartu</span><span>•••• •••• •••• ${receipt.cardLast4}</span></div>
    `;
    }
    else {
        paymentInfoHtml += `
      <div class="qris-box">
        <div class="qris-pattern" aria-label="Kode Pembayaran">
          <div class="qr-sq"></div><div class="qr-sq"></div><div class="qr-sq"></div>
          <div class="qr-mid">${receipt.paymentMethod === 'Virtual Account' ? 'VA' : receipt.paymentMethod}</div>
        </div>
        <small>Pembayaran ${receipt.paymentMethod} Terverifikasi • LUNAS</small>
      </div>
    `;
    }
    body.innerHTML = `
    <div class="receipt-paper" id="printableReceipt">
      <div class="rcp-header">
        <div class="rcp-logo">☕</div>
        <h3>CAFE PINGOPI</h3>
        <p>Jl. Kopi Nusantara No. 24, Malang</p>
        <p>Telp: (0341) 555-0192</p>
      </div>
      <div class="rcp-dashed"></div>
      <div class="rcp-meta">
        <div class="rcp-row"><span>No. Struk</span><span>${receipt.receiptNumber}</span></div>
        <div class="rcp-row"><span>Waktu</span><span>${receipt.timestamp}</span></div>
        <div class="rcp-row"><span>Kasir</span><span>${receipt.cashierName}</span></div>
        <div class="rcp-row"><span>Pelanggan</span><span>${receipt.customerName}</span></div>
        <div class="rcp-row"><span>Layanan</span><span>${receipt.serviceType}${receipt.serviceType === 'Dine In' ? ` (${receipt.tableNumber})` : ''}</span></div>
      </div>
      <div class="rcp-dashed"></div>
      <div class="rcp-items">${itemsHtml}</div>
      <div class="rcp-dashed"></div>
      <div class="rcp-totals">
        <div class="rcp-row"><span>Subtotal</span><span>${formatRupiah(receipt.summary.subtotal)}</span></div>
        ${receipt.summary.discount > 0
        ? `<div class="rcp-row"><span>Diskon</span><span>−${formatRupiah(receipt.summary.discount)}</span></div>`
        : ''}
        <div class="rcp-row"><span>Pajak (10%)</span><span>${formatRupiah(receipt.summary.tax)}</span></div>
        <div class="rcp-row rcp-grand"><span>TOTAL</span><span>${formatRupiah(receipt.summary.total)}</span></div>
      </div>
      <div class="rcp-dashed"></div>
      <div class="rcp-payment">${paymentInfoHtml}</div>
      <div class="rcp-dashed"></div>
      <div class="rcp-footer">
        <p>Terima kasih sudah mampir ke Cafe Pingopi!</p>
        <small>Simpan struk ini sebagai bukti pembayaran yang sah.</small>
      </div>
    </div>
  `;
    modal.classList.remove('hidden');
}
function renderHistoryView() {
    const historyList = document.getElementById('historyList');
    const clearBtn = document.getElementById('clearHistoryBtn');
    if (!historyList)
        return;
    if (state.receiptHistory.length === 0) {
        clearBtn?.classList.add('hidden');
        historyList.innerHTML = `
      <div class="empty-menu-state">
        <div class="empty-emoji">🧾</div>
        <h3>Belum ada riwayat transaksi</h3>
        <p>Transaksi yang sudah dibayar akan muncul di sini dan struknya dapat dilihat kembali.</p>
      </div>
    `;
        return;
    }
    clearBtn?.classList.remove('hidden');
    historyList.innerHTML = state.receiptHistory
        .map((r, idx) => `
      <div class="history-card">
        <div>
          <div class="history-id">${r.receiptNumber}</div>
          <div class="history-meta">${r.customerName} • ${r.serviceType} • ${r.timestamp}</div>
          <div class="history-items-count">${r.summary.totalItems} item • ${r.paymentMethod} (${r.verificationStatus})</div>
        </div>
        <div class="history-actions">
          <strong>${formatRupiah(r.summary.total)}</strong>
          <button type="button" class="btn-view-receipt" data-history-idx="${idx}">Lihat Struk</button>
          <button type="button" class="btn-delete-receipt" data-delete-idx="${idx}" title="Hapus struk ini">Hapus</button>
        </div>
      </div>
    `)
        .join('');
    historyList.querySelectorAll('[data-history-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const r = state.receiptHistory[Number(btn.dataset.historyIdx)];
            if (r) {
                state.currentReceipt = r;
                renderReceiptModal(r);
            }
        });
    });
    historyList.querySelectorAll('[data-delete-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.deleteIdx);
            state.receiptHistory.splice(idx, 1);
            if (state.receiptHistory.length === 0) {
                state.activeTables = [];
                renderActiveTables();
            }
            renderHistoryView();
            if (state.isAdminLoggedIn)
                renderAdminAll();
        });
    });
}
// ============================================================================
// ADMIN PANEL RENDERERS (MODUL 1, 2, & 3)
// ============================================================================
function renderAdminDashboard() {
    const statsGrid = document.getElementById('adminStatsGrid');
    const chartEl = document.getElementById('bestSellerChart');
    const notifList = document.getElementById('adminNotifList');
    if (!statsGrid || !chartEl || !notifList)
        return;
    const stats = calculateDashboardStats(state.receiptHistory, state.menuItems);
    statsGrid.innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Pendapatan Hari Ini</div>
      <div class="stat-value">${formatRupiah(stats.todayRevenue)}</div>
      <div class="stat-sub">Akumulasi transaksi hari ini</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Pesanan Masuk Hari Ini</div>
      <div class="stat-value">${stats.todayOrders} Pesanan</div>
      <div class="stat-sub">Dine In, Take Away & Delivery</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Rata-rata Nilai Transaksi</div>
      <div class="stat-value">${formatRupiah(stats.averageOrderValue)}</div>
      <div class="stat-sub">Average Order Value (AOV)</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Ketersediaan Stok Menu</div>
      <div class="stat-value">${stats.readyMenuCount} Ready</div>
      <div class="stat-sub" style="color:${stats.soldOutMenuCount > 0 ? '#d9383a' : '#0b6e3c'};">
        ${stats.soldOutMenuCount} Menu Sold Out
      </div>
    </div>
  `;
    const bestSellers = calculateBestSellers(state.receiptHistory, 6);
    if (bestSellers.length === 0) {
        chartEl.innerHTML = `
      <p style="font-size:12.5px;color:#6b7b73;padding:18px 0;">
        Belum ada data produk terjual. Buat pesanan di menu kasir untuk melihat grafik Best Seller otomatis.
      </p>
    `;
    }
    else {
        chartEl.innerHTML = bestSellers
            .map((b) => `
        <div class="bs-row">
          <div class="bs-meta">
            <span>${b.emoji} ${b.name} <small style="color:#6b7b73;">(${b.category})</small></span>
            <span>${b.quantitySold} terjual • ${formatRupiah(b.revenue)}</span>
          </div>
          <div class="bs-track">
            <div class="bs-fill" style="width: ${b.percentage}%;"></div>
          </div>
        </div>
      `)
            .join('');
    }
    if (state.notifications.length === 0) {
        notifList.innerHTML = `
      <p style="font-size:12.5px;color:#6b7b73;padding:18px 0;">
        Belum ada notifikasi masuk. Pesanan baru atau klik "⚡ Tes Notifikasi Masuk" akan muncul di sini.
      </p>
    `;
    }
    else {
        notifList.innerHTML = state.notifications
            .map((n) => `
        <div class="notif-card ${n.read ? '' : 'unread'}">
          <div class="notif-top">
            <span>${n.title}</span>
            <span class="notif-time">${n.time}</span>
          </div>
          <div class="notif-msg">${n.message}</div>
        </div>
      `)
            .join('');
    }
}
function renderAdminCatalog() {
    const filterBar = document.getElementById('adminCategoryFilterBar');
    const tbody = document.getElementById('adminMenuTableBody');
    const addonContainer = document.getElementById('adminAddonGroups');
    if (!filterBar || !tbody || !addonContainer)
        return;
    filterBar.innerHTML = CATEGORIES.map((c) => `
      <button
        type="button"
        class="filter-pill-btn ${state.adminCategoryFilter === c.key ? 'active' : ''}"
        data-admin-cat="${c.key}"
      >
        ${c.icon} ${c.label} (${getCategoryCount(c.key)})
      </button>
    `).join('');
    filterBar.querySelectorAll('[data-admin-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.adminCategoryFilter = btn.dataset.adminCat;
            renderAdminCatalog();
        });
    });
    const filteredMenus = filterMenuItems(state.menuItems, state.adminCategoryFilter, '');
    tbody.innerHTML = filteredMenus
        .map((m) => {
        const thumbInner = m.imageUrl
            ? `<img src="${m.imageUrl}" alt="${m.name}" />`
            : m.emoji;
        return `
        <tr>
          <td>
            <div class="tbl-menu-cell">
              <div class="tbl-thumb" style="background:${m.accentColor};">${thumbInner}</div>
              <div>
                <strong>${m.name}</strong>
                <div style="font-size:11px;color:#6b7b73;">${m.description}</div>
              </div>
            </div>
          </td>
          <td><strong>${m.category}</strong><div style="font-size:11px;color:#6b7b73;">${m.tag}</div></td>
          <td><strong>${formatRupiah(m.price)}</strong></td>
          <td>
            <button
              type="button"
              class="stock-toggle-btn ${m.available ? 'ready' : 'soldout'}"
              data-toggle-stock="${m.id}"
            >
              ${m.available ? '● Ready' : '✕ Sold Out'}
            </button>
          </td>
          <td>
            <div class="tbl-actions">
              <button type="button" class="btn-tbl" data-edit-menu="${m.id}">Ubah</button>
              <button type="button" class="btn-tbl danger" data-del-menu="${m.id}">Hapus</button>
            </div>
          </td>
        </tr>
      `;
    })
        .join('');
    tbody.querySelectorAll('[data-toggle-stock]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.toggleStock;
            state.menuItems = toggleMenuAvailability(state.menuItems, id);
            const updated = state.menuItems.find((x) => x.id === id);
            if (updated && !updated.available) {
                state.manuallyDisabledIds.add(id);
                pushNotification('stok', '⚠️ Stok Menu Habis (Sold Out)', `${updated.name} ditandai Sold Out manual dan dikunci pada katalog kasir.`);
            }
            else {
                state.manuallyDisabledIds.delete(id);
            }
            renderAdminAll();
            renderCategories();
            renderMenuGrid();
        });
    });
    tbody.querySelectorAll('[data-edit-menu]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = state.menuItems.find((x) => x.id === btn.dataset.editMenu);
            if (target)
                openMenuCrudModal(target);
        });
    });
    tbody.querySelectorAll('[data-del-menu]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.delMenu;
            state.menuItems = deleteMenuItem(state.menuItems, id);
            state.cart = state.cart.filter((c) => c.menu.id !== id);
            renderAdminAll();
            renderCategories();
            renderAllOrderViews();
        });
    });
    // Render Add-on Groups
    const groups = [
        'Sugar Level',
        'Ice Level',
        'Pilihan Susu',
        'Ukuran Gelas',
        'Topping Tambahan',
    ];
    addonContainer.innerHTML = groups
        .map((group) => {
        const list = state.addons.filter((a) => a.group === group);
        return `
        <div class="addon-group-box">
          <h4>${group}</h4>
          ${list.length === 0
            ? `<div style="font-size:11.5px;color:#6b7b73;">Belum ada opsi</div>`
            : list
                .map((a) => `
                    <div class="addon-chip-row">
                      <div>
                        <strong>${a.name}</strong>
                        <div style="font-size:11px;color:#6b7b73;">
                          ${a.extraPrice > 0 ? `+${formatRupiah(a.extraPrice)}` : 'Gratis (+Rp 0)'}
                        </div>
                      </div>
                      <div class="tbl-actions">
                        <button type="button" class="btn-tbl" data-toggle-addon="${a.id}">
                          ${a.active ? 'Aktif' : 'Nonaktif'}
                        </button>
                        <button type="button" class="btn-tbl danger" data-del-addon="${a.id}">✕</button>
                      </div>
                    </div>
                  `)
                .join('')}
        </div>
      `;
    })
        .join('');
    addonContainer.querySelectorAll('[data-toggle-addon]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.toggleAddon;
            state.addons = state.addons.map((a) => a.id === id ? { ...a, active: !a.active } : a);
            renderAdminCatalog();
            renderMenuGrid();
        });
    });
    addonContainer.querySelectorAll('[data-del-addon]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.delAddon;
            state.addons = state.addons.filter((a) => a.id !== id);
            renderAdminCatalog();
            renderMenuGrid();
        });
    });
}
function renderAdminFinance() {
    const summaryCards = document.getElementById('financeSummaryCards');
    const tbody = document.getElementById('adminFinanceTableBody');
    if (!summaryCards || !tbody)
        return;
    const filtered = filterReceiptsByPeriod(state.receiptHistory, state.reportPeriod);
    const totalTx = filtered.length;
    const grossSubtotal = filtered.reduce((s, r) => s + r.summary.subtotal, 0);
    const totalTax = filtered.reduce((s, r) => s + r.summary.tax, 0);
    const totalGrand = filtered.reduce((s, r) => s + r.summary.total, 0);
    summaryCards.innerHTML = `
    <div class="fin-mini-card">
      <span>Transaksi (${state.reportPeriod.toUpperCase()})</span>
      <strong>${totalTx} Struk</strong>
    </div>
    <div class="fin-mini-card">
      <span>Penjualan Menu (Subtotal)</span>
      <strong>${formatRupiah(grossSubtotal)}</strong>
    </div>
    <div class="fin-mini-card">
      <span>Pajak Restoran Terkumpul</span>
      <strong>${formatRupiah(totalTax)}</strong>
    </div>
    <div class="fin-mini-card">
      <span>Total Pendapatan Masuk</span>
      <strong style="color:var(--primary);">${formatRupiah(totalGrand)}</strong>
    </div>
  `;
    if (filtered.length === 0) {
        tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center;color:#6b7b73;padding:24px;">
          Belum ada data transaksi pada periode <strong>${state.reportPeriod}</strong>.
        </td>
      </tr>
    `;
        return;
    }
    tbody.innerHTML = filtered
        .map((r) => `
      <tr>
        <td>
          <strong>${r.receiptNumber}</strong>
          <div style="font-size:11px;color:#6b7b73;">${r.timestamp}</div>
        </td>
        <td>
          <strong>${r.customerName}</strong>
          <div style="font-size:11px;color:#6b7b73;">${r.serviceType} (${r.tableNumber})</div>
        </td>
        <td><strong>${r.paymentMethod}</strong></td>
        <td>
          <span class="verify-badge ${r.verificationStatus === 'Terverifikasi' ? 'verified' : 'pending'}">
            ${r.verificationStatus}
          </span>
        </td>
        <td><strong>${formatRupiah(r.summary.total)}</strong></td>
        <td>
          <div class="tbl-actions">
            <button type="button" class="btn-tbl" data-verify-rcp="${r.receiptNumber}">
              ${r.verificationStatus === 'Terverifikasi' ? 'Batalkan' : '✓ Konfirmasi'}
            </button>
            <button type="button" class="btn-tbl" data-open-rcp="${r.receiptNumber}">
              Struk
            </button>
          </div>
        </td>
      </tr>
    `)
        .join('');
    tbody.querySelectorAll('[data-verify-rcp]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const no = btn.dataset.verifyRcp;
            state.receiptHistory = toggleReceiptVerification(state.receiptHistory, no);
            renderAdminFinance();
            renderHistoryView();
        });
    });
    tbody.querySelectorAll('[data-open-rcp]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const r = state.receiptHistory.find((x) => x.receiptNumber === btn.dataset.openRcp);
            if (r) {
                state.currentReceipt = r;
                renderReceiptModal(r);
            }
        });
    });
}
function applyStockDeductionResult(res) {
    state.ingredients = res.ingredients;
    state.menuItems = res.menus;
    if (res.newLogs.length > 0) {
        state.inventoryLogs = [...res.newLogs.reverse(), ...state.inventoryLogs];
    }
    // Bersihkan keranjang dari menu yang mendadak Sold Out
    const unavailableIds = new Set(state.menuItems.filter((m) => !m.available).map((m) => m.id));
    if (unavailableIds.size > 0) {
        state.cart = state.cart.filter((c) => !unavailableIds.has(c.menu.id));
    }
    for (const dep of res.depletedIngredients) {
        pushNotification('stok', `🚨 Bahan Baku Habis: ${dep.name}`, `Sisa stok ${dep.name} = 0 ${dep.unit}. Segera lakukan belanja (Restock)!`);
    }
    for (const low of res.lowStockAlerts) {
        pushNotification('stok', `⚠️ Stok Menipis: ${low.name}`, `Sisa stok tinggal ${low.currentStock} ${low.unit} (batas minimum ${low.minStock} ${low.unit}).`);
    }
    if (res.autoSoldOutMenus.length > 0) {
        const names = res.autoSoldOutMenus.slice(0, 3).map((m) => m.name).join(', ');
        const more = res.autoSoldOutMenus.length > 3 ? ` (+${res.autoSoldOutMenus.length - 3} lainnya)` : '';
        pushNotification('stok', '🚫 Auto Sold-Out Aktif Otomatis', `Menu dikunci karena bahan baku kurang/habis: ${names}${more}.`);
    }
}
function openStockActionModal(ing, actionType) {
    const modal = document.getElementById('stockActionModal');
    const title = document.getElementById('stockActionTitle');
    const helper = document.getElementById('stockActionHelper');
    const label = document.getElementById('stockActionAmountLabel');
    const idEl = document.getElementById('stockActionIngId');
    const typeEl = document.getElementById('stockActionType');
    const amountEl = document.getElementById('stockActionAmount');
    const noteEl = document.getElementById('stockActionNote');
    if (!modal || !title || !helper || !label)
        return;
    idEl.value = ing.id;
    typeEl.value = actionType;
    noteEl.value = '';
    if (actionType === 'restock') {
        title.textContent = `+ Belanja / Restock — ${ing.name}`;
        helper.textContent = `Stok saat ini: ${ing.currentStock} ${ing.unit}. Masukkan jumlah belanja tambahan dalam satuan ${ing.unit}.`;
        label.textContent = `Jumlah Tambahan (${ing.unit})`;
        amountEl.value = ing.unit === 'pcs' ? '50' : '1000';
        noteEl.placeholder = 'Contoh: Belanja bahan baru mingguan';
    }
    else if (actionType === 'waste') {
        title.textContent = `⚠️ Catat Bahan Rusak / Tumpah — ${ing.name}`;
        helper.textContent = `Stok saat ini: ${ing.currentStock} ${ing.unit}. Masukkan jumlah bahan yang terbuang/rusak (${ing.unit}).`;
        label.textContent = `Jumlah Terbuang (${ing.unit})`;
        amountEl.value = ing.unit === 'pcs' ? '2' : '100';
        noteEl.placeholder = 'Contoh: Tumpah saat pembuatan / kedaluwarsa';
    }
    else {
        title.textContent = `📋 Stock Opname (Cek Fisik) — ${ing.name}`;
        helper.textContent = `Angka sistem saat ini: ${ing.currentStock} ${ing.unit}. Masukkan hasil hitung fisik nyata di gudang.`;
        label.textContent = `Stok Fisik Riil di Gudang (${ing.unit})`;
        amountEl.value = String(ing.currentStock);
        noteEl.placeholder = 'Contoh: Stock opname rutin mingguan';
    }
    modal.classList.remove('hidden');
    amountEl.focus();
}
function getMenusUsingIngredient(ingId) {
    return state.menuItems.filter((m) => (state.menuRecipes[m.id] ?? []).some((b) => b.ingredientId === ingId));
}
function getAddonsUsingIngredient(ingId) {
    const ruleAddonIds = new Set(state.addonBomRules
        .filter((r) => r.ingredientId === ingId)
        .map((r) => r.addonId));
    return state.addons.filter((a) => ruleAddonIds.has(a.id));
}
function renderAdminInventory() {
    const summaryEl = document.getElementById('inventorySummaryCards');
    const invFilterBar = document.getElementById('inventoryCategoryFilterBar');
    const tbody = document.getElementById('adminIngredientTableBody');
    const menuSelect = document.getElementById('bomMenuSelect');
    const ingSelect = document.getElementById('bomIngredientSelect');
    const bomList = document.getElementById('bomRecipeList');
    const logList = document.getElementById('inventoryLogList');
    if (!summaryEl || !tbody || !menuSelect || !ingSelect || !bomList || !logList)
        return;
    const totalIng = state.ingredients.length;
    const emptyCount = state.ingredients.filter((i) => i.currentStock <= 0).length;
    const lowCount = state.ingredients.filter((i) => i.currentStock > 0 && i.currentStock <= i.minStock).length;
    const safeCount = totalIng - emptyCount - lowCount;
    summaryEl.innerHTML = `
    <div class="fin-mini-card">
      <span>Total Item Bahan Baku</span>
      <strong>${totalIng} Bahan</strong>
    </div>
    <div class="fin-mini-card">
      <span>Stok Aman</span>
      <strong style="color:var(--primary);">${safeCount} Bahan</strong>
    </div>
    <div class="fin-mini-card">
      <span>Stok Menipis (≤ Minimum)</span>
      <strong style="color:#b45309;">${lowCount} Bahan</strong>
    </div>
    <div class="fin-mini-card">
      <span>Bahan Habis (Auto Sold-Out)</span>
      <strong style="color:var(--danger);">${emptyCount} Bahan</strong>
    </div>
  `;
    if (invFilterBar) {
        invFilterBar.innerHTML = CATEGORIES.map((c) => `
        <button
          type="button"
          class="filter-pill-btn ${state.inventoryCategoryFilter === c.key ? 'active' : ''}"
          data-inv-cat="${c.key}"
        >
          ${c.icon} Bahan ${c.label}
        </button>
      `).join('');
        invFilterBar.querySelectorAll('[data-inv-cat]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.inventoryCategoryFilter = btn.dataset.invCat;
                renderAdminInventory();
            });
        });
    }
    const displayedIngredients = state.ingredients.filter((ing) => {
        if (state.inventoryCategoryFilter === 'Semua')
            return true;
        const targetCat = state.inventoryCategoryFilter;
        const usedByMenuInCat = getMenusUsingIngredient(ing.id).some((m) => m.category === targetCat);
        const usedByAddonInCat = getAddonsUsingIngredient(ing.id).some((a) => a.applicableCategories.includes(targetCat));
        return usedByMenuInCat || usedByAddonInCat;
    });
    tbody.innerHTML = displayedIngredients
        .map((ing) => {
        const statusClass = ing.currentStock <= 0 ? 'empty' : ing.currentStock <= ing.minStock ? 'low' : 'ok';
        const statusText = ing.currentStock <= 0
            ? 'Habis (0)'
            : ing.currentStock <= ing.minStock
                ? 'Menipis'
                : 'Aman';
        const maxRef = Math.max(ing.minStock * 3, ing.currentStock, 1);
        const pct = Math.min(100, Math.round((ing.currentStock / maxRef) * 100));
        const linkedMenus = getMenusUsingIngredient(ing.id);
        const linkedAddons = getAddonsUsingIngredient(ing.id);
        let usageLabel = '';
        if (linkedMenus.length > 0) {
            const preview = linkedMenus.slice(0, 4).map((m) => m.name).join(', ');
            const rest = linkedMenus.length > 4 ? ` (+${linkedMenus.length - 4} menu lainnya)` : '';
            usageLabel = `Menu: ${preview}${rest}`;
        }
        else if (linkedAddons.length > 0) {
            usageLabel = `Varian Add-on: ${linkedAddons.map((a) => a.name).join(', ')}`;
        }
        else {
            usageLabel = 'Belum dipetakan ke menu';
        }
        return `
        <tr>
          <td>
            <strong>${ing.name}</strong>
            <div style="font-size:11px;color:#0b6e3c;margin-top:2px;">${usageLabel}</div>
          </td>
          <td>
            <strong>${ing.currentStock.toLocaleString('id-ID')} ${ing.unit}</strong>
            <div class="inv-bar-wrap">
              <div class="inv-bar-fill ${statusClass}" style="width:${pct}%;"></div>
            </div>
          </td>
          <td>${ing.minStock.toLocaleString('id-ID')} ${ing.unit}</td>
          <td><span class="inv-badge ${statusClass}">${statusText}</span></td>
          <td>
            <div class="tbl-actions">
              <button type="button" class="btn-tbl restock" data-ing-act="restock" data-ing-id="${ing.id}">
                + Restock
              </button>
              <button type="button" class="btn-tbl waste" data-ing-act="waste" data-ing-id="${ing.id}">
                ⚠️ Waste
              </button>
              <button type="button" class="btn-tbl opname" data-ing-act="opname" data-ing-id="${ing.id}">
                📋 Opname
              </button>
            </div>
          </td>
        </tr>
      `;
    })
        .join('');
    tbody.querySelectorAll('[data-ing-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const ing = state.ingredients.find((i) => i.id === btn.dataset.ingId);
            const act = btn.dataset.ingAct;
            if (ing)
                openStockActionModal(ing, act);
        });
    });
    // Populate BOM Menu & Ingredient Selectors
    if (!state.menuItems.some((m) => m.id === state.selectedBomMenuId) && state.menuItems[0]) {
        state.selectedBomMenuId = state.menuItems[0].id;
    }
    menuSelect.innerHTML = state.menuItems
        .map((m) => `<option value="${m.id}" ${m.id === state.selectedBomMenuId ? 'selected' : ''}>[${m.category}] ${m.name}</option>`)
        .join('');
    ingSelect.innerHTML = state.ingredients
        .map((i) => `<option value="${i.id}">${i.name} (${i.unit})</option>`)
        .join('');
    const currentBom = state.menuRecipes[state.selectedBomMenuId] ?? [];
    if (currentBom.length === 0) {
        bomList.innerHTML = `<div style="font-size:12px;color:#6b7b73;padding:8px 0;">Menu ini belum memiliki pemetaan bahan baku. Tambahkan takaran di bawah.</div>`;
    }
    else {
        bomList.innerHTML = currentBom
            .map((b) => {
            const ing = state.ingredients.find((i) => i.id === b.ingredientId);
            return `
          <div class="bom-row">
            <span><strong>${ing ? ing.name : b.ingredientId}</strong></span>
            <div class="tbl-actions" style="align-items:center;">
              <strong>${b.amount} ${ing ? ing.unit : ''}</strong>
              <button type="button" class="btn-tbl danger" data-del-bom="${b.ingredientId}">✕</button>
            </div>
          </div>
        `;
        })
            .join('');
        bomList.querySelectorAll('[data-del-bom]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const ingId = btn.dataset.delBom;
                state.menuRecipes[state.selectedBomMenuId] = (state.menuRecipes[state.selectedBomMenuId] ?? []).filter((x) => x.ingredientId !== ingId);
                renderAdminInventory();
            });
        });
    }
    // Render Inventory Mutation Logs
    if (state.inventoryLogs.length === 0) {
        logList.innerHTML = `
      <p style="font-size:12.5px;color:#6b7b73;padding:18px 0;">
        Belum ada mutasi stok. Transaksi kasir, belanja Restock, Waste, dan Stock Opname akan tercatat otomatis di sini.
      </p>
    `;
    }
    else {
        const badgeLabel = {
            penjualan: '🧾 Penjualan Otomatis',
            restock: '📦 Belanja Restock',
            waste: '⚠️ Bahan Rusak/Tumpah',
            opname: '📋 Stock Opname',
        };
        logList.innerHTML = state.inventoryLogs
            .slice(0, 40)
            .map((l) => {
            const sign = l.delta > 0 ? `+${l.delta}` : `${l.delta}`;
            const cls = l.delta >= 0 ? 'pos' : 'neg';
            return `
          <div class="notif-card">
            <div class="notif-top">
              <span>${badgeLabel[l.type]} — ${l.ingredientName}</span>
              <span class="notif-time">${l.timestamp}</span>
            </div>
            <div class="notif-msg">
              Mutasi: <span class="log-delta ${cls}">${sign} ${l.unit}</span> •
              Sisa Akhir: <strong>${l.finalStock} ${l.unit}</strong> • ${l.note}
            </div>
          </div>
        `;
        })
            .join('');
    }
}
function renderAdminAll() {
    renderAdminDashboard();
    renderAdminCatalog();
    renderAdminFinance();
    renderAdminInventory();
}
function openMenuCrudModal(existing) {
    const modal = document.getElementById('menuCrudModal');
    const title = document.getElementById('menuCrudModalTitle');
    const idInput = document.getElementById('crudMenuId');
    const nameInput = document.getElementById('crudMenuName');
    const catInput = document.getElementById('crudMenuCategory');
    const priceInput = document.getElementById('crudMenuPrice');
    const tagInput = document.getElementById('crudMenuTag');
    const emojiInput = document.getElementById('crudMenuEmoji');
    const urlInput = document.getElementById('crudMenuImageUrl');
    const fileInput = document.getElementById('crudMenuImageFile');
    const descInput = document.getElementById('crudMenuDesc');
    if (!modal || !title)
        return;
    state.uploadedMenuDataUrl = '';
    if (fileInput)
        fileInput.value = '';
    if (existing) {
        title.textContent = `Ubah Menu — ${existing.name}`;
        idInput.value = existing.id;
        nameInput.value = existing.name;
        catInput.value = existing.category;
        priceInput.value = String(existing.price);
        tagInput.value = existing.tag;
        emojiInput.value = existing.emoji;
        urlInput.value = existing.imageUrl && !existing.imageUrl.startsWith('data:') ? existing.imageUrl : '';
        if (existing.imageUrl && existing.imageUrl.startsWith('data:')) {
            state.uploadedMenuDataUrl = existing.imageUrl;
        }
        descInput.value = existing.description;
    }
    else {
        title.textContent = 'Tambah Menu Baru';
        idInput.value = '';
        nameInput.value = '';
        catInput.value = 'Minuman';
        priceInput.value = '';
        tagInput.value = 'Menu Baru';
        emojiInput.value = '☕';
        urlInput.value = '';
        descInput.value = '';
    }
    modal.classList.remove('hidden');
}
function switchMainNavigation(target) {
    state.activeNav = target;
    document.querySelectorAll('[data-nav]').forEach((b) => {
        b.classList.toggle('active', b.dataset.nav === target);
    });
    const posShell = document.getElementById('posShell');
    const posTopBar = document.getElementById('posTopBar');
    const posBottomTables = document.getElementById('posBottomTables');
    const posOrderPanel = document.getElementById('posOrderPanel');
    const menuView = document.getElementById('menuView');
    const historyView = document.getElementById('historyView');
    const adminView = document.getElementById('adminView');
    if (target === 'admin') {
        posShell?.classList.add('admin-mode');
        posTopBar?.classList.add('hidden');
        posBottomTables?.classList.add('hidden');
        posOrderPanel?.classList.add('hidden');
        menuView?.classList.add('hidden');
        historyView?.classList.add('hidden');
        adminView?.classList.remove('hidden');
        if (state.activeAdminTab === 'dashboard') {
            state.notifications.forEach((n) => (n.read = true));
            renderNotifBadge();
        }
        renderAdminAll();
    }
    else {
        state.previousPosNav = target;
        posShell?.classList.remove('admin-mode');
        posTopBar?.classList.remove('hidden');
        posBottomTables?.classList.remove('hidden');
        posOrderPanel?.classList.remove('hidden');
        adminView?.classList.add('hidden');
        if (target === 'menu') {
            menuView?.classList.remove('hidden');
            historyView?.classList.add('hidden');
            renderCategories();
            renderMenuGrid();
        }
        else {
            menuView?.classList.add('hidden');
            historyView?.classList.remove('hidden');
            renderHistoryView();
        }
    }
}
function renderAllOrderViews() {
    renderMenuGrid();
    renderCartAndSummary();
}
// ============================================================================
// EVENT LISTENERS
// ============================================================================
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    searchInput?.addEventListener('input', () => {
        state.searchKeyword = searchInput.value;
        renderMenuGrid();
    });
    // Service Type Toggle
    document.querySelectorAll('[data-service]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.serviceType = btn.dataset.service;
            document.querySelectorAll('[data-service]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const tableSelect = document.getElementById('tableSelect');
            if (tableSelect)
                tableSelect.disabled = state.serviceType !== 'Dine In';
        });
    });
    const tableSelect = document.getElementById('tableSelect');
    tableSelect?.addEventListener('change', () => {
        state.tableNumber = tableSelect.value;
    });
    const customerInput = document.getElementById('customerNameInput');
    customerInput?.addEventListener('input', () => {
        state.customerName = customerInput.value;
    });
    const applyPromoBtn = document.getElementById('applyPromoBtn');
    const promoInput = document.getElementById('promoInput');
    applyPromoBtn?.addEventListener('click', () => {
        state.promoCode = promoInput?.value.trim().toUpperCase() || '';
        renderCartAndSummary();
    });
    document.querySelectorAll('[data-payment]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.paymentMethod = btn.dataset.payment;
            state.errorMessage = null;
            document.querySelectorAll('[data-payment]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderCartAndSummary();
        });
    });
    // Place Order
    document.getElementById('placeOrderBtn')?.addEventListener('click', () => {
        const result = validateAndProcessPayment(state.cart, state.tableNumber, state.customerName, state.cashierName, state.serviceType, {
            method: state.paymentMethod,
            cashReceived: state.cashReceived ? Number(state.cashReceived) : undefined,
            cardLast4: state.cardLast4,
            promoCode: state.promoCode,
        });
        if (!result.success || !result.receipt) {
            state.errorMessage = result.message;
            renderCartAndSummary();
            return;
        }
        state.errorMessage = null;
        state.currentReceipt = result.receipt;
        state.receiptHistory.unshift(result.receipt);
        const tableCode = state.serviceType === 'Dine In'
            ? state.tableNumber.replace('Meja ', 'M')
            : state.serviceType === 'Take Away'
                ? 'TA'
                : 'DL';
        state.activeTables.unshift({
            tableCode,
            customerName: result.receipt.customerName,
            itemCount: result.receipt.summary.totalItems,
            status: 'Proses',
            serviceType: state.serviceType,
        });
        // Pemotongan stok bahan baku otomatis berdasarkan takaran resep (BOM) & Add-ons
        const orderedItemsSnapshot = [...state.cart];
        const deduction = deductStockFromOrder(orderedItemsSnapshot, result.receipt.receiptNumber, state.ingredients, state.menuItems, state.menuRecipes, state.addonBomRules, state.manuallyDisabledIds);
        applyStockDeductionResult(deduction);
        pushNotification('pesanan', `🔔 Pesanan Baru (${result.receipt.receiptNumber})`, `${result.receipt.customerName} • ${result.receipt.summary.totalItems} item • ${formatRupiah(result.receipt.summary.total)} (${result.receipt.paymentMethod})`);
        renderActiveTables();
        renderHistoryView();
        renderMenuGrid();
        if (state.isAdminLoggedIn)
            renderAdminAll();
        renderReceiptModal(result.receipt);
    });
    // Variant Picker Modal
    const closeAddonModal = () => {
        document.getElementById('addonPickerModal')?.classList.add('hidden');
        state.pickerTargetMenu = null;
    };
    document.getElementById('closeAddonPickerBtn')?.addEventListener('click', closeAddonModal);
    document.getElementById('cancelAddonPickerBtn')?.addEventListener('click', closeAddonModal);
    document.getElementById('confirmAddonPickerBtn')?.addEventListener('click', () => {
        if (!state.pickerTargetMenu)
            return;
        const body = document.getElementById('addonPickerBody');
        const checkedIds = Array.from(body?.querySelectorAll('input:checked') ?? []).map((el) => el.value);
        const chosenAddons = state.addons.filter((a) => checkedIds.includes(a.id));
        state.cart = addItemToCart(state.cart, state.pickerTargetMenu, chosenAddons);
        closeAddonModal();
        renderAllOrderViews();
    });
    // Receipt Modal Actions
    const closeAndResetOrder = () => {
        document.getElementById('receiptModal')?.classList.add('hidden');
        state.cart = [];
        state.cashReceived = '';
        state.cardLast4 = '';
        state.promoCode = '';
        if (promoInput)
            promoInput.value = '';
        renderAllOrderViews();
    };
    document.getElementById('closeReceiptBtn')?.addEventListener('click', () => {
        document.getElementById('receiptModal')?.classList.add('hidden');
    });
    document.getElementById('newOrderBtn')?.addEventListener('click', closeAndResetOrder);
    document.getElementById('printReceiptBtn')?.addEventListener('click', () => window.print());
    const copyBtn = document.getElementById('copyReceiptBtn');
    copyBtn?.addEventListener('click', async () => {
        if (!state.currentReceipt)
            return;
        const text = formatReceiptText(state.currentReceipt);
        try {
            await navigator.clipboard.writeText(text);
            copyBtn.textContent = 'Tersalin!';
            setTimeout(() => {
                copyBtn.textContent = 'Salin Teks';
            }, 1800);
        }
        catch {
            alert(text);
        }
    });
    // Clear History
    document.getElementById('clearHistoryBtn')?.addEventListener('click', () => {
        state.receiptHistory = [];
        state.activeTables = [];
        state.currentReceipt = null;
        renderHistoryView();
        renderActiveTables();
        if (state.isAdminLoggedIn)
            renderAdminAll();
    });
    // Sidebar Navigation & Admin Login Gate
    document.querySelectorAll('[data-nav]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.nav;
            if (target === 'admin' && !state.isAdminLoggedIn) {
                document.getElementById('adminLoginError')?.classList.add('hidden');
                document.getElementById('adminLoginModal')?.classList.remove('hidden');
                document.getElementById('adminUsernameInput')?.focus();
                return;
            }
            switchMainNavigation(target);
        });
    });
    // Admin Login Modal
    document.getElementById('closeAdminLoginBtn')?.addEventListener('click', () => {
        document.getElementById('adminLoginModal')?.classList.add('hidden');
    });
    document.getElementById('adminLoginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const userEl = document.getElementById('adminUsernameInput');
        const passEl = document.getElementById('adminPasswordInput');
        const errEl = document.getElementById('adminLoginError');
        if (authenticateAdmin(userEl.value, passEl.value)) {
            state.isAdminLoggedIn = true;
            userEl.value = '';
            passEl.value = '';
            document.getElementById('adminLoginModal')?.classList.add('hidden');
            document.getElementById('adminSessionBox')?.classList.remove('hidden');
            switchMainNavigation('admin');
            showToast('Selamat Datang, Admin!', 'Anda berhasil masuk ke Pusat Kendali Operasional.');
        }
        else if (errEl) {
            errEl.textContent = 'Username atau password salah! Gunakan admin123 / admin123.';
            errEl.classList.remove('hidden');
        }
    });
    // Admin Logout
    document.getElementById('adminLogoutBtn')?.addEventListener('click', () => {
        state.isAdminLoggedIn = false;
        document.getElementById('adminSessionBox')?.classList.add('hidden');
        switchMainNavigation(state.previousPosNav);
        showToast('Logout Berhasil', 'Sesi Admin telah diakhiri.');
    });
    // Admin Sub-Tabs
    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.adminTab;
            state.activeAdminTab = tab;
            document.querySelectorAll('[data-admin-tab]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('adminTabDashboard')?.classList.toggle('hidden', tab !== 'dashboard');
            document.getElementById('adminTabCatalog')?.classList.toggle('hidden', tab !== 'catalog');
            document.getElementById('adminTabFinance')?.classList.toggle('hidden', tab !== 'finance');
            document.getElementById('adminTabInventory')?.classList.toggle('hidden', tab !== 'inventory');
            if (tab === 'dashboard') {
                state.notifications.forEach((n) => (n.read = true));
                renderNotifBadge();
            }
            renderAdminAll();
        });
    });
    // Sound Toggle & Test Notification
    const soundBtn = document.getElementById('toggleSoundBtn');
    soundBtn?.addEventListener('click', () => {
        state.soundEnabled = !state.soundEnabled;
        soundBtn.textContent = state.soundEnabled ? '🔔 Suara: Aktif' : '🔕 Suara: Nonaktif';
    });
    document.getElementById('simulateOrderNotifBtn')?.addEventListener('click', () => {
        const samples = [
            {
                type: 'reservasi',
                title: '📅 Reservasi Meja Baru!',
                msg: 'Meja VIP dipesan oleh Dimas Saputra (4 Orang • 19:00 WIB).',
            },
            {
                type: 'pesanan',
                title: '🛵 Pesanan Delivery Masuk!',
                msg: '2x Es Kopi Susu Gula Aren (Oat Milk) + 1x Churros • QRIS Terverifikasi.',
            },
        ];
        const pick = samples[state.notifications.length % samples.length];
        pushNotification(pick.type, pick.title, pick.msg);
    });
    document.getElementById('clearNotifBtn')?.addEventListener('click', () => {
        state.notifications = [];
        renderNotifBadge();
        renderAdminDashboard();
    });
    // Menu CRUD Modal & Photo Upload
    document.getElementById('openAddMenuModalBtn')?.addEventListener('click', () => {
        openMenuCrudModal();
    });
    const closeCrud = () => {
        document.getElementById('menuCrudModal')?.classList.add('hidden');
    };
    document.getElementById('closeMenuCrudBtn')?.addEventListener('click', closeCrud);
    document.getElementById('cancelMenuCrudBtn')?.addEventListener('click', closeCrud);
    const fileInput = document.getElementById('crudMenuImageFile');
    fileInput?.addEventListener('change', () => {
        const file = fileInput.files?.[0];
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                state.uploadedMenuDataUrl = reader.result;
            }
        };
        reader.readAsDataURL(file);
    });
    document.getElementById('menuCrudForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const idVal = document.getElementById('crudMenuId').value;
        const nameVal = document.getElementById('crudMenuName').value.trim();
        const catVal = document.getElementById('crudMenuCategory')
            .value;
        const priceVal = Number(document.getElementById('crudMenuPrice').value);
        const tagVal = document.getElementById('crudMenuTag').value.trim();
        const emojiVal = document.getElementById('crudMenuEmoji').value.trim() || '🍽️';
        const urlVal = document.getElementById('crudMenuImageUrl').value.trim();
        const descVal = document.getElementById('crudMenuDesc').value.trim();
        const existing = idVal ? state.menuItems.find((m) => m.id === idVal) : undefined;
        const finalImage = state.uploadedMenuDataUrl || urlVal || undefined;
        const newItem = {
            id: existing ? existing.id : `MNU-${Date.now().toString().slice(-4)}`,
            name: nameVal,
            category: catVal,
            price: priceVal,
            description: descVal,
            tag: tagVal || 'Spesial',
            emoji: emojiVal,
            accentColor: existing ? existing.accentColor : ACCENT_PALETTE[catVal],
            imageUrl: finalImage,
            available: existing ? existing.available : true,
        };
        state.menuItems = upsertMenuItem(state.menuItems, newItem);
        closeCrud();
        renderAdminAll();
        renderCategories();
        renderMenuGrid();
        showToast('Katalog Diperbarui', `Menu "${newItem.name}" berhasil disimpan.`);
    });
    // Add-on Form
    document.getElementById('addAddonForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const groupEl = document.getElementById('addonGroupInput');
        const nameEl = document.getElementById('addonNameInput');
        const priceEl = document.getElementById('addonPriceInput');
        const scopeEl = document.getElementById('addonCategoryScope');
        const categories = scopeEl.value.split(',');
        const newAddon = {
            id: `ADN-${Date.now().toString().slice(-4)}`,
            group: groupEl.value,
            name: nameEl.value.trim(),
            extraPrice: Number(priceEl.value) || 0,
            active: true,
            applicableCategories: categories,
        };
        state.addons.push(newAddon);
        nameEl.value = '';
        priceEl.value = '0';
        renderAdminCatalog();
        renderMenuGrid();
        showToast('Varian Ditambahkan', `Opsi "${newAddon.name}" siap dipilih di POS.`);
    });
    // Finance Period Filter & CSV Export
    document.querySelectorAll('[data-period]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.reportPeriod = btn.dataset.period;
            document.querySelectorAll('[data-period]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderAdminFinance();
        });
    });
    document.getElementById('exportCsvBtn')?.addEventListener('click', () => {
        const filtered = filterReceiptsByPeriod(state.receiptHistory, state.reportPeriod);
        const csvContent = generateSalesCsv(filtered);
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `laporan-cafe-pingopi-${state.reportPeriod}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        showToast('Laporan Berhasil Diunduh', `File laporan-cafe-pingopi-${state.reportPeriod}.csv siap dibuka di Excel.`);
    });
    // === MODUL 4: INVENTORY, BOM RECIPE, RESTOCK, WASTE & STOCK OPNAME ===
    document.getElementById('addIngredientForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameEl = document.getElementById('newIngName');
        const unitEl = document.getElementById('newIngUnit');
        const stockEl = document.getElementById('newIngStock');
        const minEl = document.getElementById('newIngMin');
        const newIng = {
            id: `ING-${Date.now().toString().slice(-4)}`,
            name: nameEl.value.trim(),
            unit: unitEl.value,
            currentStock: Math.max(0, Number(stockEl.value) || 0),
            minStock: Math.max(0, Number(minEl.value) || 0),
        };
        state.ingredients.unshift(newIng);
        nameEl.value = '';
        stockEl.value = '';
        minEl.value = '';
        renderAdminInventory();
        showToast('Bahan Baku Ditambahkan', `${newIng.name} (${newIng.currentStock} ${newIng.unit}) masuk ke gudang.`);
    });
    const bomMenuSelect = document.getElementById('bomMenuSelect');
    bomMenuSelect?.addEventListener('change', () => {
        state.selectedBomMenuId = bomMenuSelect.value;
        renderAdminInventory();
    });
    document.getElementById('addBomItemForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const ingSelect = document.getElementById('bomIngredientSelect');
        const amountEl = document.getElementById('bomAmountInput');
        const amt = Math.max(1, Number(amountEl.value) || 1);
        const list = state.menuRecipes[state.selectedBomMenuId] ?? [];
        const existingIdx = list.findIndex((b) => b.ingredientId === ingSelect.value);
        if (existingIdx >= 0) {
            list[existingIdx] = { ingredientId: ingSelect.value, amount: amt };
        }
        else {
            list.push({ ingredientId: ingSelect.value, amount: amt });
        }
        state.menuRecipes[state.selectedBomMenuId] = list;
        amountEl.value = '';
        renderAdminInventory();
        showToast('Resep (BOM) Diperbarui', 'Takaran komposisi bahan menu berhasil disimpan.');
    });
    document.getElementById('clearInvLogBtn')?.addEventListener('click', () => {
        state.inventoryLogs = [];
        renderAdminInventory();
    });
    const closeStockModal = () => {
        document.getElementById('stockActionModal')?.classList.add('hidden');
    };
    document.getElementById('closeStockActionBtn')?.addEventListener('click', closeStockModal);
    document.getElementById('cancelStockActionBtn')?.addEventListener('click', closeStockModal);
    document.getElementById('stockActionForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const ingId = document.getElementById('stockActionIngId').value;
        const actType = document.getElementById('stockActionType').value;
        const amt = Number(document.getElementById('stockActionAmount').value);
        const note = document.getElementById('stockActionNote').value;
        const result = adjustIngredientStock(state.ingredients, state.menuItems, state.menuRecipes, ingId, actType, amt, note, state.manuallyDisabledIds);
        applyStockDeductionResult(result);
        closeStockModal();
        renderAdminAll();
        renderMenuGrid();
        const labelMap = {
            restock: 'Restock Belanja Berhasil',
            waste: 'Bahan Rusak/Tumpah Tercatat',
            opname: 'Stock Opname Berhasil Disimpan',
        };
        showToast(labelMap[actType], 'Sisa stok gudang & status Auto Sold-Out katalog telah disinkronkan.');
    });
}
function init() {
    renderCategories();
    renderMenuGrid();
    renderActiveTables();
    renderCartAndSummary();
    renderHistoryView();
    renderNotifBadge();
    setupEventListeners();
}
document.addEventListener('DOMContentLoaded', init);
})();
