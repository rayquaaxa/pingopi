import {
  INITIAL_ADDON_BOM_RULES,
  INITIAL_ADDONS,
  INITIAL_INGREDIENTS,
  INITIAL_MENU_RECIPES,
  MENU_ITEMS,
} from './menuData.js';
import {
  addItemToCart,
  adjustIngredientStock,
  authenticateAdmin,
  calculateBestSellers,
  calculateDashboardStats,
  calculateOrderSummary,
  deductStockFromOrder,
  deleteMenuItem,
  filterMenuItems,
  formatReceiptText,
  formatRupiah,
  generateSalesCsv,
  toggleMenuAvailability,
  toggleReceiptVerification,
  updateCartItemQuantity,
  upsertMenuItem,
  validateAndProcessPayment,
} from './posLogic.js';
import { CartItem } from './types.js';

let passed = 0;
let failed = 0;

function assert(condition: boolean, testName: string, detail?: string): void {
  if (condition) {
    passed++;
    console.log(`✅ [PASS] ${testName}`);
  } else {
    failed++;
    console.error(`❌ [FAIL] ${testName}${detail ? ` -> ${detail}` : ''}`);
  }
}

console.log('=== PENGUJIAN LOGIKA POS & ADMIN CAFE PINGOPI (TypeScript) ===\n');

// Test 1: Filter menu berdasarkan kategori & kata kunci
const paketanList = filterMenuItems(MENU_ITEMS, 'Paketan', '');
assert(
  paketanList.length === 8 && paketanList.every((m) => m.category === 'Paketan'),
  'Test 1a: Filter kategori Paketan mengembalikan 8 item'
);

const snackList = filterMenuItems(MENU_ITEMS, 'Snack', '');
assert(
  snackList.length === 8 && snackList.every((m) => m.category === 'Snack'),
  'Test 1b: Filter kategori Snack mengembalikan 8 item'
);

const searchKopi = filterMenuItems(MENU_ITEMS, 'Semua', 'kopi');
assert(
  searchKopi.length >= 2,
  'Test 1c: Pencarian kata kunci "kopi" menemukan menu terkait'
);

const notFound = filterMenuItems(MENU_ITEMS, 'Minuman', 'pizza');
assert(
  notFound.length === 0,
  'Test 1d: Kondisi data tidak ditemukan mengembalikan array kosong'
);

// Test 2: Tambah item & duplikasi item ke keranjang
let cart: CartItem[] = [];
const kopiSusu = MENU_ITEMS.find((m) => m.id === 'MNM-01')!;
const kentang = MENU_ITEMS.find((m) => m.id === 'SNK-01')!;

cart = addItemToCart(cart, kopiSusu);
cart = addItemToCart(cart, kopiSusu);
cart = addItemToCart(cart, kentang);

assert(
  cart.length === 2 && cart[0].quantity === 2 && cart[1].quantity === 1,
  'Test 2: Penambahan item duplikat menggabungkan quantity menjadi 2'
);

// Test 3: Kurangi quantity hingga 0 (item terhapus)
cart = updateCartItemQuantity(cart, 'SNK-01', -1);
assert(
  cart.length === 1 && cart[0].menu.id === 'MNM-01',
  'Test 3: Mengurangi quantity item dari 1 ke 0 menghapus item dari keranjang'
);

// Test 4: Perhitungan subtotal, diskon promo PINGOPI10, pajak 10%, dan total
const summary = calculateOrderSummary(cart, 'PINGOPI10');
assert(
  summary.subtotal === 44000 &&
    summary.discount === 4400 &&
    summary.tax === 3960 &&
    summary.total === 43560,
  'Test 4: Perhitungan subtotal, diskon 10%, pajak 10%, dan total akurat'
);

// Test 5: Pembayaran Tunai valid
const validCash = validateAndProcessPayment(
  cart,
  'Meja 4',
  'Andi',
  'Rina',
  'Dine In',
  { method: 'Tunai', cashReceived: 50000, promoCode: 'PINGOPI10' }
);
assert(
  validCash.success === true &&
    validCash.change === 6440 &&
    validCash.receipt?.verificationStatus === 'Menunggu Konfirmasi',
  'Test 5: Pembayaran Tunai valid menghasilkan kembalian Rp 6.440 & status Menunggu Konfirmasi'
);

// Test 6: Kondisi tidak valid (uang kurang, kartu salah, keranjang kosong)
const underpaidCash = validateAndProcessPayment(
  cart,
  'Meja 4',
  'Andi',
  'Rina',
  'Dine In',
  { method: 'Tunai', cashReceived: 20000 }
);
assert(underpaidCash.success === false, 'Test 6a: Pembayaran Tunai kurang dari total ditolak');

const invalidCard = validateAndProcessPayment(
  cart,
  'Meja 4',
  'Andi',
  'Rina',
  'Dine In',
  { method: 'Kartu', cardLast4: '12' }
);
assert(invalidCard.success === false, 'Test 6b: Input 4 digit kartu tidak valid ditolak');

const emptyCartPay = validateAndProcessPayment([], 'Meja 1', 'Budi', 'Rina', 'Take Away', {
  method: 'QRIS',
});
assert(emptyCartPay.success === false, 'Test 6c: Pembayaran dengan keranjang kosong ditolak');

// Test 7: Kustomisasi Varian / Add-ons (Oat Milk +Rp 6.000)
const oatMilk = INITIAL_ADDONS.find((a) => a.id === 'ADN-09')!;
const addonCart = addItemToCart([], kopiSusu, [oatMilk]); // 22.000 + 6.000 = 28.000
const addonSummary = calculateOrderSummary(addonCart);
assert(
  addonSummary.subtotal === 28000 && addonSummary.total === 30800,
  'Test 7: Kustomisasi add-on Oat Milk (+Rp 6.000) menambah harga item secara akurat'
);

// Test 8: Autentikasi Admin (admin123 / admin123)
assert(
  authenticateAdmin('admin123', 'admin123') === true &&
    authenticateAdmin('admin123', 'salah') === false,
  'Test 8: Login Admin menerima kredensial admin123 dan menolak password salah'
);

// Test 9: CRUD Menu & Toggle Ready / Sold Out
let managedMenus = toggleMenuAvailability(MENU_ITEMS, 'MNM-01');
const toggledItem = managedMenus.find((m) => m.id === 'MNM-01')!;
const blockedCart = addItemToCart([], toggledItem);
assert(
  toggledItem.available === false && blockedCart.length === 0,
  'Test 9a: Toggle Sold Out menonaktifkan menu sehingga tidak bisa ditambah ke keranjang'
);

managedMenus = upsertMenuItem(managedMenus, {
  id: 'MNM-99',
  name: 'Kopi Tubruk Nusantara',
  category: 'Minuman',
  price: 15000,
  description: 'Kopi hitam tubruk khas Nusantara.',
  tag: 'Baru',
  emoji: '☕',
  accentColor: '#fef3c7',
  available: true,
});
assert(managedMenus.length === 33, 'Test 9b: Tambah menu baru (CRUD) menambah panjang katalog menjadi 33');

managedMenus = deleteMenuItem(managedMenus, 'MNM-99');
assert(managedMenus.length === 32, 'Test 9c: Hapus menu (CRUD) mengembalikan panjang katalog ke 32');

// Test 10: Analitik Dashboard, Best Seller, Verifikasi Pembayaran, & Ekspor CSV
const receipts = validCash.receipt ? [validCash.receipt] : [];
const stats = calculateDashboardStats(receipts, managedMenus);
const bestSellers = calculateBestSellers(receipts);
const verifiedReceipts = toggleReceiptVerification(receipts, receipts[0].receiptNumber);
const csvOutput = generateSalesCsv(verifiedReceipts);

assert(
  stats.todayOrders === 1 &&
    stats.todayRevenue === 43560 &&
    bestSellers[0]?.menuId === 'MNM-01' &&
    verifiedReceipts[0]?.verificationStatus === 'Terverifikasi' &&
    csvOutput.includes('PNG-') &&
    csvOutput.includes('Terverifikasi'),
  'Test 10: Analitik harian, Best Seller, verifikasi pembayaran, dan ekspor CSV bekerja akurat'
);

// Test 11: Pemotongan Stok Bahan Baku Otomatis (2x Kopi Susu = 36 gr kopi, 240 ml susu, 40 ml aren, 2 pcs gelas)
const deduct2Kopi = deductStockFromOrder(
  cart, // 2x MNM-01
  'PNG-TEST-01',
  INITIAL_INGREDIENTS,
  MENU_ITEMS,
  INITIAL_MENU_RECIPES,
  INITIAL_ADDON_BOM_RULES
);
const sisaKopi = deduct2Kopi.ingredients.find((i) => i.id === 'ING-KOPI')!.currentStock;
const sisaSusu = deduct2Kopi.ingredients.find((i) => i.id === 'ING-SUSU')!.currentStock;
const sisaAren = deduct2Kopi.ingredients.find((i) => i.id === 'ING-AREN')!.currentStock;
const sisaGelas = deduct2Kopi.ingredients.find((i) => i.id === 'ING-CUP-REG')!.currentStock;
assert(
  sisaKopi === 964 && sisaSusu === 760 && sisaAren === 560 && sisaGelas === 48,
  'Test 11: Pemotongan otomatis 2 gelas Kopi Susu mengurangi 36 gr kopi, 240 ml susu, 40 ml gula aren, & 2 pcs gelas'
);

// Test 12: Substitusi Resep Add-on Oat Milk (mengganti Susu UHT menjadi Oat Milk 120 ml)
const deductOat = deductStockFromOrder(
  addonCart, // 1x MNM-01 + Oat Milk (ADN-09)
  'PNG-TEST-02',
  INITIAL_INGREDIENTS,
  MENU_ITEMS,
  INITIAL_MENU_RECIPES,
  INITIAL_ADDON_BOM_RULES
);
const susuSetelahOat = deductOat.ingredients.find((i) => i.id === 'ING-SUSU')!.currentStock;
const oatSetelahOat = deductOat.ingredients.find((i) => i.id === 'ING-OAT')!.currentStock;
assert(
  susuSetelahOat === 1000 && oatSetelahOat === 880,
  'Test 12: Add-on Oat Milk otomatis memotong Oat Milk 120 ml tanpa mengurangi Susu UHT'
);

// Test 13: Peringatan Stok Menipis (<= threshold 500 ml) & Auto Sold-Out saat bahan habis
const wasteSusu = adjustIngredientStock(
  INITIAL_INGREDIENTS,
  MENU_ITEMS,
  INITIAL_MENU_RECIPES,
  'ING-SUSU',
  'waste',
  550, // 1000 - 550 = 450 ml (<= minStock 500 ml)
  'Susu tumpah'
);
assert(
  wasteSusu.lowStockAlerts.some((i) => i.id === 'ING-SUSU'),
  'Test 13a: Peringatan stok menipis aktif otomatis saat Susu UHT menyentuh <= 500 ml'
);

const opnameHabis = adjustIngredientStock(
  wasteSusu.ingredients,
  wasteSusu.menus,
  INITIAL_MENU_RECIPES,
  'ING-SUSU',
  'opname',
  0, // stok fisik = 0 ml
  'Cek fisik habis'
);
const kopiSusuAfterDeplete = opnameHabis.menus.find((m) => m.id === 'MNM-01')!;
assert(
  kopiSusuAfterDeplete.available === false && opnameHabis.autoSoldOutMenus.length > 0,
  'Test 13b: Auto Sold-Out otomatis menonaktifkan menu terkait saat bahan utama habis (0 ml)'
);

// Test 14: Input Belanja (Restock +5000 ml) mengembalikan stok & mengaktifkan kembali menu Auto Sold-Out
const restockSusu = adjustIngredientStock(
  opnameHabis.ingredients,
  opnameHabis.menus,
  INITIAL_MENU_RECIPES,
  'ING-SUSU',
  'restock',
  5000,
  'Belanja Susu UHT 5 Liter'
);
const susuRestocked = restockSusu.ingredients.find((i) => i.id === 'ING-SUSU')!;
const kopiSusuRestored = restockSusu.menus.find((m) => m.id === 'MNM-01')!;
assert(
  susuRestocked.currentStock === 5000 && kopiSusuRestored.available === true,
  'Test 14: Restock +5000 ml menambah stok akurat dan mengembalikan status menu menjadi Ready'
);

console.log('\n--- Contoh Output Struk Pembayaran ---');
if (validCash.receipt) {
  console.log(formatReceiptText(validCash.receipt));
}

console.log(`\nRingkasan Pengujian: ${passed} Lulus, ${failed} Gagal`);
console.log(`Format Rupiah sample: ${formatRupiah(43560)}`);

if (failed > 0) {
  throw new Error(`${failed} test(s) failed.`);
}
