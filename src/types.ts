/**
 * Definisi tipe data untuk aplikasi POS & Panel Admin Cafe Pingopi.
 * Digunakan baik oleh antarmuka web (app.ts) maupun pengujian CLI (tests.ts).
 */

export type MenuCategory = 'Paketan' | 'Makanan' | 'Minuman' | 'Snack';

export type CategoryFilter = 'Semua' | MenuCategory;

export type ServiceType = 'Dine In' | 'Take Away' | 'Delivery';

export type PaymentMethod = 'Tunai' | 'Kartu' | 'QRIS' | 'E-Wallet' | 'Virtual Account';

export type PaymentVerificationStatus = 'Menunggu Konfirmasi' | 'Terverifikasi';

export type ReportPeriod = 'harian' | 'mingguan' | 'bulanan' | 'semua';

export type AddonGroupName =
  | 'Sugar Level'
  | 'Ice Level'
  | 'Pilihan Susu'
  | 'Ukuran Gelas'
  | 'Topping Tambahan';

export interface AddonOption {
  id: string;
  group: AddonGroupName;
  name: string;
  extraPrice: number;
  active: boolean;
  applicableCategories: MenuCategory[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  description: string;
  tag: string;
  emoji: string;
  accentColor: string;
  imageUrl?: string;
  available: boolean;
}

export interface CartItem {
  cartKey?: string;
  menu: MenuItem;
  quantity: number;
  selectedAddons?: AddonOption[];
}

export interface OrderSummary {
  subtotal: number;
  discount: number;
  promoApplied: string | null;
  tax: number;
  total: number;
  totalItems: number;
}

export interface PaymentInput {
  method: PaymentMethod;
  cashReceived?: number;
  cardLast4?: string;
  promoCode?: string;
}

export interface Receipt {
  receiptNumber: string;
  timestamp: string;
  createdAtIso: string;
  tableNumber: string;
  customerName: string;
  cashierName: string;
  serviceType: ServiceType;
  items: CartItem[];
  summary: OrderSummary;
  paymentMethod: PaymentMethod;
  verificationStatus: PaymentVerificationStatus;
  cashReceived?: number;
  change: number;
  cardLast4?: string;
}

export interface PaymentResult {
  success: boolean;
  message: string;
  change: number;
  receipt?: Receipt;
}

export interface ActiveTableOrder {
  tableCode: string;
  customerName: string;
  itemCount: number;
  status: 'Proses' | 'Siap';
  serviceType: ServiceType;
}

export interface DashboardStats {
  todayRevenue: number;
  todayOrders: number;
  averageOrderValue: number;
  readyMenuCount: number;
  soldOutMenuCount: number;
}

export interface BestSellerItem {
  menuId: string;
  name: string;
  category: MenuCategory;
  emoji: string;
  quantitySold: number;
  revenue: number;
  percentage: number;
}

export interface AdminNotification {
  id: string;
  type: 'pesanan' | 'reservasi' | 'stok';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

// === SISTEM PENCATATAN BAHAN BAKU OTOMATIS & RESEP (BOM) ===

export type IngredientUnit = 'gr' | 'ml' | 'pcs';

export interface RawIngredient {
  id: string;
  name: string;
  unit: IngredientUnit;
  currentStock: number;
  minStock: number;
}

export interface RecipeBOMItem {
  ingredientId: string;
  amount: number;
}

export interface AddonBOMRule {
  addonId: string;
  /** Jika diisi, bahan ini pada resep dasar akan digantikan (contoh: Susu UHT -> Oat Milk). */
  replacesIngredientId?: string;
  /** ID bahan pengganti atau bahan tambahan. Kosongkan jika hanya menghapus bahan (cth: No Sugar). */
  ingredientId?: string;
  amount: number;
}

export type InventoryMutationType = 'penjualan' | 'restock' | 'waste' | 'opname';

export interface InventoryLog {
  id: string;
  timestamp: string;
  ingredientId: string;
  ingredientName: string;
  unit: IngredientUnit;
  type: InventoryMutationType;
  delta: number;
  finalStock: number;
  note: string;
}

export interface StockDeductionResult {
  ingredients: RawIngredient[];
  menus: MenuItem[];
  newLogs: InventoryLog[];
  lowStockAlerts: RawIngredient[];
  depletedIngredients: RawIngredient[];
  autoSoldOutMenus: MenuItem[];
}
