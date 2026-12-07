/**
 * Daftar menu lengkap Cafe Pingopi dengan 4 kategori (total 32 variasi menu):
 * Paketan (8), Makanan (8), Minuman (8), dan Snack (8).
 */
export const MENU_ITEMS = [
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
export const PROMO_CODES = {
    PINGOPI10: { type: 'percent', value: 10, label: 'Diskon 10%' },
    HEMAT5K: { type: 'flat', value: 5000, label: 'Potongan Rp 5.000' },
};
/**
 * Daftar pesanan meja aktif awal (kosong agar data riwayat bersih saat dimulai).
 */
export const INITIAL_ACTIVE_TABLES = [];
/**
 * Daftar opsi kustomisasi varian / add-ons awal yang dapat dikelola Admin.
 */
export const INITIAL_ADDONS = [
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
export const INITIAL_INGREDIENTS = [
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
export const INITIAL_MENU_RECIPES = {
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
export const INITIAL_ADDON_BOM_RULES = [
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
