import { PROMO_CODES } from './menuData.js';
import {
  AddonBOMRule,
  AddonOption,
  BestSellerItem,
  CartItem,
  CategoryFilter,
  DashboardStats,
  InventoryLog,
  MenuItem,
  OrderSummary,
  PaymentInput,
  PaymentResult,
  PaymentVerificationStatus,
  RawIngredient,
  Receipt,
  RecipeBOMItem,
  ReportPeriod,
  ServiceType,
  StockDeductionResult,
} from './types.js';

export const TAX_RATE = 0.1; // Pajak Restoran (PB1) 10%

/**
 * Memformat angka menjadi format mata uang Rupiah (contoh: Rp 25.000).
 */
export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return rounded < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
}

/**
 * Menghitung harga satuan item keranjang termasuk tambahan varian/add-ons.
 */
export function getCartItemUnitPrice(item: CartItem): number {
  const addonTotal = (item.selectedAddons ?? []).reduce(
    (sum, addon) => sum + addon.extraPrice,
    0
  );
  return item.menu.price + addonTotal;
}

/**
 * Membuat kunci unik baris keranjang berdasarkan ID menu dan kombinasi add-ons.
 */
export function buildCartKey(menuId: string, addons?: AddonOption[]): string {
  if (!addons || addons.length === 0) return menuId;
  const sortedIds = addons
    .map((a) => a.id)
    .sort()
    .join('+');
  return `${menuId}__${sortedIds}`;
}

/**
 * Menyaring daftar menu berdasarkan kategori dan kata kunci pencarian.
 */
export function filterMenuItems(
  items: MenuItem[],
  category: CategoryFilter,
  keyword: string
): MenuItem[] {
  const normalizedQuery = keyword.trim().toLowerCase();

  return items.filter((item) => {
    const matchCategory = category === 'Semua' || item.category === category;
    const matchKeyword =
      normalizedQuery === '' ||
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
export function addItemToCart(
  cart: CartItem[],
  menu: MenuItem,
  selectedAddons?: AddonOption[]
): CartItem[] {
  if (!menu.available) {
    return cart;
  }

  const key = buildCartKey(menu.id, selectedAddons);
  const existingIndex = cart.findIndex(
    (entry) => (entry.cartKey ?? buildCartKey(entry.menu.id, entry.selectedAddons)) === key
  );

  if (existingIndex !== -1) {
    return cart.map((entry, idx) =>
      idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry
    );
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
export function updateCartItemQuantity(
  cart: CartItem[],
  keyOrMenuId: string,
  delta: number
): CartItem[] {
  const updated: CartItem[] = [];
  let matched = false;

  for (const item of cart) {
    const itemKey = item.cartKey ?? item.menu.id;
    if (!matched && (itemKey === keyOrMenuId || item.menu.id === keyOrMenuId)) {
      matched = true;
      const nextQty = item.quantity + delta;
      if (nextQty > 0) {
        updated.push({ ...item, quantity: nextQty });
      }
    } else {
      updated.push(item);
    }
  }

  return updated;
}

/**
 * Menghitung ringkasan pesanan: subtotal (termasuk add-ons), diskon promo, pajak 10%, dan total akhir.
 */
export function calculateOrderSummary(
  cart: CartItem[],
  promoCode?: string
): OrderSummary {
  let subtotal = 0;
  let totalItems = 0;

  for (const item of cart) {
    subtotal += getCartItemUnitPrice(item) * item.quantity;
    totalItems += item.quantity;
  }

  let discount = 0;
  let promoApplied: string | null = null;
  const cleanCode = promoCode ? promoCode.trim().toUpperCase() : '';

  if (cleanCode && PROMO_CODES[cleanCode] && subtotal > 0) {
    const promo = PROMO_CODES[cleanCode];
    promoApplied = `${cleanCode} (${promo.label})`;
    if (promo.type === 'percent') {
      discount = Math.round((subtotal * promo.value) / 100);
    } else {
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
export function generateReceiptNumber(now: Date = new Date()): string {
  const pad = (n: number): string => n.toString().padStart(2, '0');
  const datePart = `${now.getFullYear().toString().slice(-2)}${pad(
    now.getMonth() + 1
  )}${pad(now.getDate())}`;
  const timePart = `${pad(now.getHours())}${pad(now.getMinutes())}`;
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  return `PNG-${datePart}-${timePart}-${randomSuffix}`;
}

/**
 * Memvalidasi input pembayaran dan menghasilkan struk transaksi jika valid.
 */
export function validateAndProcessPayment(
  cart: CartItem[],
  tableNumber: string,
  customerName: string,
  cashierName: string,
  serviceType: ServiceType,
  payment: PaymentInput
): PaymentResult {
  if (cart.length === 0) {
    return {
      success: false,
      message: 'Keranjang pesanan masih kosong. Silakan pilih menu terlebih dahulu.',
      change: 0,
    };
  }

  const summary = calculateOrderSummary(cart, payment.promoCode);
  let change = 0;
  let cashReceived: number | undefined = undefined;
  let cardLast4: string | undefined = undefined;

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
  } else if (payment.method === 'Kartu') {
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
  const verificationStatus: PaymentVerificationStatus =
    payment.method === 'Tunai' ? 'Menunggu Konfirmasi' : 'Terverifikasi';

  const receipt: Receipt = {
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
export function formatReceiptText(receipt: Receipt): string {
  const lines: string[] = [
    '========================================',
    '             CAFE PINGOPI               ',
    '   Jl. Kopi Nusantara No. 24, Malang    ',
    '========================================',
    `No. Struk : ${receipt.receiptNumber}`,
    `Waktu     : ${receipt.timestamp}`,
    `Kasir     : ${receipt.cashierName}`,
    `Pelanggan : ${receipt.customerName}`,
    `Layanan   : ${receipt.serviceType}${
      receipt.serviceType === 'Dine In' ? ` (${receipt.tableNumber})` : ''
    }`,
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
  } else if (receipt.paymentMethod === 'Kartu' && receipt.cardLast4) {
    lines.push(`Kartu      : **** **** **** ${receipt.cardLast4}`);
  } else {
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
export function authenticateAdmin(username: string, password: string): boolean {
  const cleanUser = username.trim().toLowerCase();
  return (cleanUser === 'admin123' || cleanUser === 'admin') && password === 'admin123';
}

/**
 * Menambah menu baru atau memperbarui menu yang sudah ada berdasarkan ID (CRUD).
 */
export function upsertMenuItem(items: MenuItem[], targetItem: MenuItem): MenuItem[] {
  const exists = items.some((m) => m.id === targetItem.id);
  if (exists) {
    return items.map((m) => (m.id === targetItem.id ? { ...targetItem } : m));
  }
  return [{ ...targetItem }, ...items];
}

/**
 * Menghapus item menu dari katalog berdasarkan ID.
 */
export function deleteMenuItem(items: MenuItem[], menuId: string): MenuItem[] {
  return items.filter((m) => m.id !== menuId);
}

/**
 * Mengubah cepat status ketersediaan menu (Ready <-> Sold Out) tanpa menghapus.
 */
export function toggleMenuAvailability(items: MenuItem[], menuId: string): MenuItem[] {
  return items.map((m) =>
    m.id === menuId ? { ...m, available: !m.available } : m
  );
}

/**
 * Menyaring riwayat transaksi berdasarkan periode: harian, mingguan, bulanan, atau semua.
 */
export function filterReceiptsByPeriod(
  receipts: Receipt[],
  period: ReportPeriod,
  now: Date = new Date()
): Receipt[] {
  if (period === 'semua') return receipts;

  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const msPerDay = 24 * 60 * 60 * 1000;

  return receipts.filter((r) => {
    const txTime = new Date(r.createdAtIso).getTime();
    if (Number.isNaN(txTime)) return true;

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
export function calculateDashboardStats(
  receipts: Receipt[],
  menuItems: MenuItem[],
  now: Date = new Date()
): DashboardStats {
  const todayReceipts = filterReceiptsByPeriod(receipts, 'harian', now);
  const todayOrders = todayReceipts.length;
  const todayRevenue = todayReceipts.reduce((sum, r) => sum + r.summary.total, 0);
  const averageOrderValue = todayOrders > 0 ? Math.round(todayRevenue / todayOrders) : 0;

  let readyMenuCount = 0;
  let soldOutMenuCount = 0;
  for (const m of menuItems) {
    if (m.available) readyMenuCount++;
    else soldOutMenuCount++;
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
export function calculateBestSellers(
  receipts: Receipt[],
  limit = 6
): BestSellerItem[] {
  const map = new Map<
    string,
    { menu: MenuItem; quantitySold: number; revenue: number }
  >();

  for (const r of receipts) {
    for (const item of r.items) {
      const unitPrice = getCartItemUnitPrice(item);
      const prev = map.get(item.menu.id);
      if (prev) {
        prev.quantitySold += item.quantity;
        prev.revenue += unitPrice * item.quantity;
      } else {
        map.set(item.menu.id, {
          menu: item.menu,
          quantitySold: item.quantity,
          revenue: unitPrice * item.quantity,
        });
      }
    }
  }

  const sorted = Array.from(map.values()).sort(
    (a, b) => b.quantitySold - a.quantitySold || b.revenue - a.revenue
  );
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
export function toggleReceiptVerification(
  receipts: Receipt[],
  receiptNumber: string
): Receipt[] {
  return receipts.map((r) =>
    r.receiptNumber === receiptNumber
      ? {
          ...r,
          verificationStatus:
            r.verificationStatus === 'Terverifikasi'
              ? 'Menunggu Konfirmasi'
              : 'Terverifikasi',
        }
      : r
  );
}

/**
 * Menghasilkan konten file CSV (kompatibel Microsoft Excel dengan UTF-8 BOM) dari daftar transaksi.
 */
export function generateSalesCsv(receipts: Receipt[]): string {
  const escapeCsv = (val: string | number): string => {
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
        const addonText =
          i.selectedAddons && i.selectedAddons.length > 0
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
export function calculateCartIngredientUsage(
  cart: CartItem[],
  menuRecipes: Record<string, RecipeBOMItem[]>,
  addonRules: AddonBOMRule[]
): Map<string, number> {
  const totalUsage = new Map<string, number>();

  for (const item of cart) {
    const baseRecipe = menuRecipes[item.menu.id] ?? [];
    const perUnitMap = new Map<string, number>();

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
              perUnitMap.set(
                rule.ingredientId,
                (perUnitMap.get(rule.ingredientId) ?? 0) + rule.amount
              );
            }
          } else if (rule.ingredientId && rule.amount > 0) {
            perUnitMap.set(
              rule.ingredientId,
              (perUnitMap.get(rule.ingredientId) ?? 0) + rule.amount
            );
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
export function syncMenuAvailabilityWithStock(
  menus: MenuItem[],
  ingredients: RawIngredient[],
  menuRecipes: Record<string, RecipeBOMItem[]>,
  manuallyDisabledIds: Set<string> = new Set()
): { menus: MenuItem[]; newlyAutoSoldOut: MenuItem[] } {
  const stockMap = new Map<string, number>();
  for (const ing of ingredients) {
    stockMap.set(ing.id, ing.currentStock);
  }

  const newlyAutoSoldOut: MenuItem[] = [];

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
export function deductStockFromOrder(
  cart: CartItem[],
  receiptNumber: string,
  ingredients: RawIngredient[],
  menus: MenuItem[],
  menuRecipes: Record<string, RecipeBOMItem[]>,
  addonRules: AddonBOMRule[],
  manuallyDisabledIds: Set<string> = new Set()
): StockDeductionResult {
  const usageMap = calculateCartIngredientUsage(cart, menuRecipes, addonRules);
  const nowLabel = new Date().toLocaleString('id-ID', {
    dateStyle: 'short',
    timeStyle: 'short',
  });

  const newLogs: InventoryLog[] = [];
  const lowStockAlerts: RawIngredient[] = [];
  const depletedIngredients: RawIngredient[] = [];

  const updatedIngredients = ingredients.map((ing) => {
    const used = usageMap.get(ing.id) ?? 0;
    if (used <= 0) return ing;

    const finalStock = Math.max(0, ing.currentStock - used);
    const updated: RawIngredient = { ...ing, currentStock: finalStock };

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
    } else if (finalStock <= ing.minStock) {
      lowStockAlerts.push(updated);
    }

    return updated;
  });

  const syncResult = syncMenuAvailabilityWithStock(
    menus,
    updatedIngredients,
    menuRecipes,
    manuallyDisabledIds
  );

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
export function adjustIngredientStock(
  ingredients: RawIngredient[],
  menus: MenuItem[],
  menuRecipes: Record<string, RecipeBOMItem[]>,
  ingredientId: string,
  mutationType: 'restock' | 'waste' | 'opname',
  inputAmount: number,
  note: string,
  manuallyDisabledIds: Set<string> = new Set()
): StockDeductionResult {
  const cleanAmount = Math.max(0, Math.round(inputAmount));
  const nowLabel = new Date().toLocaleString('id-ID', {
    dateStyle: 'short',
    timeStyle: 'short',
  });

  const newLogs: InventoryLog[] = [];
  const lowStockAlerts: RawIngredient[] = [];
  const depletedIngredients: RawIngredient[] = [];

  const updatedIngredients = ingredients.map((ing) => {
    if (ing.id !== ingredientId) return ing;

    let finalStock = ing.currentStock;
    if (mutationType === 'restock') {
      finalStock = ing.currentStock + cleanAmount;
    } else if (mutationType === 'waste') {
      finalStock = Math.max(0, ing.currentStock - cleanAmount);
    } else if (mutationType === 'opname') {
      finalStock = cleanAmount;
    }

    const delta = finalStock - ing.currentStock;
    const updated: RawIngredient = { ...ing, currentStock: finalStock };

    const defaultNote =
      mutationType === 'restock'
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
      } else if (finalStock <= ing.minStock) {
        lowStockAlerts.push(updated);
      }
    }

    return updated;
  });

  const syncResult = syncMenuAvailabilityWithStock(
    menus,
    updatedIngredients,
    menuRecipes,
    manuallyDisabledIds
  );

  return {
    ingredients: updatedIngredients,
    menus: syncResult.menus,
    newLogs,
    lowStockAlerts,
    depletedIngredients,
    autoSoldOutMenus: syncResult.newlyAutoSoldOut,
  };
}
