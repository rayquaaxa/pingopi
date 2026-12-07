import {
  INITIAL_ACTIVE_TABLES,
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
  filterReceiptsByPeriod,
  formatReceiptText,
  formatRupiah,
  generateSalesCsv,
  getCartItemUnitPrice,
  toggleMenuAvailability,
  toggleReceiptVerification,
  updateCartItemQuantity,
  upsertMenuItem,
  validateAndProcessPayment,
} from './posLogic.js';
import {
  ActiveTableOrder,
  AddonBOMRule,
  AddonGroupName,
  AddonOption,
  AdminNotification,
  CartItem,
  CategoryFilter,
  IngredientUnit,
  InventoryLog,
  MenuCategory,
  MenuItem,
  PaymentMethod,
  RawIngredient,
  Receipt,
  RecipeBOMItem,
  ReportPeriod,
  ServiceType,
  StockDeductionResult,
} from './types.js';

type NavTab = 'menu' | 'history' | 'admin';
type AdminSubTab = 'dashboard' | 'catalog' | 'finance' | 'inventory';

interface AppState {
  menuItems: MenuItem[];
  addons: AddonOption[];
  ingredients: RawIngredient[];
  menuRecipes: Record<string, RecipeBOMItem[]>;
  addonBomRules: AddonBOMRule[];
  inventoryLogs: InventoryLog[];
  manuallyDisabledIds: Set<string>;
  selectedBomMenuId: string;
  inventoryCategoryFilter: CategoryFilter;
  activeCategory: CategoryFilter;
  adminCategoryFilter: CategoryFilter;
  searchKeyword: string;
  serviceType: ServiceType;
  tableNumber: string;
  customerName: string;
  cashierName: string;
  cart: CartItem[];
  paymentMethod: PaymentMethod;
  promoCode: string;
  cashReceived: string;
  cardLast4: string;
  activeTables: ActiveTableOrder[];
  receiptHistory: Receipt[];
  currentReceipt: Receipt | null;
  activeNav: NavTab;
  previousPosNav: 'menu' | 'history';
  isAdminLoggedIn: boolean;
  activeAdminTab: AdminSubTab;
  reportPeriod: ReportPeriod;
  notifications: AdminNotification[];
  soundEnabled: boolean;
  pickerTargetMenu: MenuItem | null;
  uploadedMenuDataUrl: string;
  errorMessage: string | null;
}

const cloneRecipes = (): Record<string, RecipeBOMItem[]> => {
  const copy: Record<string, RecipeBOMItem[]> = {};
  for (const [k, list] of Object.entries(INITIAL_MENU_RECIPES)) {
    copy[k] = list.map((b) => ({ ...b }));
  }
  return copy;
};

const state: AppState = {
  menuItems: MENU_ITEMS.map((m) => ({ ...m })),
  addons: INITIAL_ADDONS.map((a) => ({ ...a })),
  ingredients: INITIAL_INGREDIENTS.map((i) => ({ ...i })),
  menuRecipes: cloneRecipes(),
  addonBomRules: INITIAL_ADDON_BOM_RULES.map((r) => ({ ...r })),
  inventoryLogs: [],
  manuallyDisabledIds: new Set<string>(),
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

const CATEGORIES: { key: CategoryFilter; label: string; icon: string }[] = [
  { key: 'Semua', label: 'Semua Menu', icon: '⊞' },
  { key: 'Paketan', label: 'Paketan', icon: '🎁' },
  { key: 'Makanan', label: 'Makanan', icon: '🍽️' },
  { key: 'Minuman', label: 'Minuman', icon: '☕' },
  { key: 'Snack', label: 'Snack', icon: '🍟' },
];

const ACCENT_PALETTE: Record<MenuCategory, string> = {
  Paketan: '#d1fae5',
  Makanan: '#ffedd5',
  Minuman: '#ede9fe',
  Snack: '#fef9c3',
};

// ============================================================================
// REAL-TIME NOTIFICATION (SOUND CHIME + FLOATING TOAST)
// ============================================================================

function playNotificationChime(): void {
  if (!state.soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const playTone = (freq: number, startOffset: number, duration: number): void => {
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
  } catch {
    // Ignore audio context restriction if browser blocks autoplay
  }
}

function showToast(title: string, message: string): void {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.innerHTML = `<strong>${title}</strong><p>${message}</p>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4200);
}

function pushNotification(
  type: AdminNotification['type'],
  title: string,
  message: string
): void {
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

function renderNotifBadge(): void {
  const badge = document.getElementById('adminNotifBadge');
  if (!badge) return;
  const unread = state.notifications.filter((n) => !n.read).length;
  if (unread > 0) {
    badge.textContent = String(unread);
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

// ============================================================================
// POS VIEWS (CATEGORIES, MENU GRID, VARIANT PICKER, CART, RECEIPT)
// ============================================================================

function getCategoryCount(category: CategoryFilter): number {
  if (category === 'Semua') return state.menuItems.length;
  return state.menuItems.filter((item) => item.category === (category as MenuCategory)).length;
}

function getCartQuantityForMenu(menuId: string): number {
  return state.cart
    .filter((c) => c.menu.id === menuId)
    .reduce((sum, c) => sum + c.quantity, 0);
}

function getApplicableAddons(category: MenuCategory): AddonOption[] {
  return state.addons.filter(
    (a) => a.active && a.applicableCategories.includes(category)
  );
}

function renderCategories(): void {
  const container = document.getElementById('categoryList');
  if (!container) return;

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

  container.querySelectorAll<HTMLButtonElement>('.category-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = (btn.dataset.category as CategoryFilter) || 'Semua';
      renderCategories();
      renderMenuGrid();
    });
  });
}

function renderMenuGrid(): void {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const filtered = filterMenuItems(
    state.menuItems,
    state.activeCategory,
    state.searchKeyword
  );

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
      } else if (qty === 0) {
        actionHtml = `
          <div class="menu-actions-row">
            <button type="button" class="btn-add-dish" data-add-id="${item.id}">+ Pesan</button>
            ${
              hasVariants
                ? `<button type="button" class="btn-variant" data-variant-id="${item.id}" title="Kustomisasi Varian">⚙️ Varian</button>`
                : ''
            }
          </div>
        `;
      } else {
        actionHtml = `
          <div class="menu-actions-row">
            <div class="qty-stepper" style="flex: 1;">
              <button type="button" class="qty-btn" data-dec-id="${item.id}" aria-label="Kurangi">−</button>
              <span class="qty-value">${qty}</span>
              <button type="button" class="qty-btn" data-inc-id="${item.id}" aria-label="Tambah">+</button>
            </div>
            ${
              hasVariants
                ? `<button type="button" class="btn-variant" data-variant-id="${item.id}" title="Tambah dengan Varian Lain">⚙️+</button>`
                : ''
            }
          </div>
        `;
      }

      return `
        <article class="menu-card ${isSelected ? 'in-cart' : ''} ${!item.available ? 'sold-out' : ''}">
          <div class="menu-thumb" style="background: ${item.accentColor};">
            ${
              !item.available
                ? `<span class="soldout-badge">SOLD OUT</span>`
                : item.discountBadge
                ? `<span class="discount-badge">${item.discountBadge}</span>`
                : ''
            }
            ${visualContent}
            <span class="menu-cat-pill">${item.category}</span>
          </div>
          <div class="menu-body">
            <h3 class="menu-title">${item.name}</h3>
            <p class="menu-desc">${item.description}</p>
            <div class="menu-price-row">
              <div class="price-group">
                <span class="menu-price">${formatRupiah(item.price)}</span>
                ${
                  item.originalPrice
                    ? `<span class="menu-old-price">${formatRupiah(item.originalPrice)}</span>`
                    : ''
                }
              </div>
              <span class="menu-tag">${item.tag}</span>
            </div>
            ${actionHtml}
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll<HTMLButtonElement>('[data-add-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const menu = state.menuItems.find((m) => m.id === btn.dataset.addId);
      if (menu) {
        state.cart = addItemToCart(state.cart, menu);
        state.errorMessage = null;
        renderAllOrderViews();
      }
    });
  });

  grid.querySelectorAll<HTMLButtonElement>('[data-inc-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const menu = state.menuItems.find((m) => m.id === btn.dataset.incId);
      if (menu) {
        state.cart = addItemToCart(state.cart, menu);
        state.errorMessage = null;
        renderAllOrderViews();
      }
    });
  });

  grid.querySelectorAll<HTMLButtonElement>('[data-dec-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cart = updateCartItemQuantity(state.cart, btn.dataset.decId!, -1);
      state.errorMessage = null;
      renderAllOrderViews();
    });
  });

  grid.querySelectorAll<HTMLButtonElement>('[data-variant-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const menu = state.menuItems.find((m) => m.id === btn.dataset.variantId);
      if (menu) {
        openAddonPickerModal(menu);
      }
    });
  });
}

function openAddonPickerModal(menu: MenuItem): void {
  state.pickerTargetMenu = menu;
  const modal = document.getElementById('addonPickerModal');
  const title = document.getElementById('addonPickerTitle');
  const body = document.getElementById('addonPickerBody');
  if (!modal || !title || !body) return;

  title.textContent = `Varian — ${menu.name}`;
  const applicable = getApplicableAddons(menu.category);

  const grouped = new Map<AddonGroupName, AddonOption[]>();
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
              .map(
                (opt, idx) => `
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
              `
              )
              .join('')}
          </div>
        </div>
      `;
    })
    .join('');

  modal.classList.remove('hidden');
}

function renderActiveTables(): void {
  const container = document.getElementById('activeTablesBar');
  if (!container) return;

  if (state.activeTables.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = state.activeTables
    .slice(0, 4)
    .map(
      (t) => `
      <div class="table-pill">
        <span class="table-badge ${t.status === 'Siap' ? 'ready' : 'process'}">${t.tableCode}</span>
        <div class="table-info">
          <div class="table-customer">${t.customerName}</div>
          <div class="table-sub">${t.itemCount} Item • ${t.serviceType}</div>
        </div>
        <span class="status-tag ${t.status === 'Siap' ? 'ready' : 'process'}">${t.status}</span>
      </div>
    `
    )
    .join('');
}

function renderCartAndSummary(): void {
  const cartContainer = document.getElementById('cartItems');
  const summaryContainer = document.getElementById('orderSummaryBox');
  const paymentExtra = document.getElementById('paymentExtraBox');
  const errorBox = document.getElementById('paymentError');

  if (!cartContainer || !summaryContainer || !paymentExtra || !errorBox) return;

  if (state.errorMessage) {
    errorBox.textContent = state.errorMessage;
    errorBox.classList.remove('hidden');
  } else {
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
  } else {
    cartContainer.innerHTML = state.cart
      .map((item) => {
        const unitPrice = getCartItemUnitPrice(item);
        const key = item.cartKey ?? item.menu.id;
        const addonsDesc =
          item.selectedAddons && item.selectedAddons.length > 0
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

    cartContainer.querySelectorAll<HTMLButtonElement>('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cart = updateCartItemQuantity(state.cart, btn.dataset.cartInc!, 1);
        renderAllOrderViews();
      });
    });

    cartContainer.querySelectorAll<HTMLButtonElement>('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cart = updateCartItemQuantity(state.cart, btn.dataset.cartDec!, -1);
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
    ${
      summary.discount > 0
        ? `<div class="summary-row discount-row">
            <span>Promo (${summary.promoApplied})</span>
            <span>−${formatRupiah(summary.discount)}</span>
          </div>`
        : ''
    }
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
    const previewChange =
      cashNum >= summary.total && summary.total > 0 ? cashNum - summary.total : 0;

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
        ${
          cashNum > 0 && summary.total > 0
            ? `<div class="change-preview ${cashNum < summary.total ? 'insufficient' : ''}">
                ${
                  cashNum >= summary.total
                    ? `Estimasi Kembalian: <strong>${formatRupiah(previewChange)}</strong>`
                    : `Kurang: <strong>${formatRupiah(summary.total - cashNum)}</strong>`
                }
              </div>`
            : ''
        }
      </div>
    `;

    const cashInput = document.getElementById('cashInput') as HTMLInputElement | null;
    cashInput?.addEventListener('input', () => {
      state.cashReceived = cashInput.value;
      state.errorMessage = null;
      const previewEl = paymentExtra.querySelector('.change-preview');
      const val = Number(cashInput.value) || 0;
      if (previewEl && summary.total > 0) {
        if (val >= summary.total) {
          previewEl.className = 'change-preview';
          previewEl.innerHTML = `Estimasi Kembalian: <strong>${formatRupiah(val - summary.total)}</strong>`;
        } else {
          previewEl.className = 'change-preview insufficient';
          previewEl.innerHTML = `Kurang: <strong>${formatRupiah(summary.total - val)}</strong>`;
        }
      } else if (!previewEl && val > 0) {
        renderCartAndSummary();
      }
    });

    paymentExtra.querySelectorAll<HTMLButtonElement>('.quick-cash-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cashReceived = btn.dataset.cash || '';
        state.errorMessage = null;
        renderCartAndSummary();
      });
    });
  } else if (state.paymentMethod === 'Kartu') {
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
    const cardInput = document.getElementById('cardLast4Input') as HTMLInputElement | null;
    cardInput?.addEventListener('input', () => {
      state.cardLast4 = cardInput.value.replace(/\D/g, '').slice(0, 4);
      cardInput.value = state.cardLast4;
      state.errorMessage = null;
    });
  } else {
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

function renderReceiptModal(receipt: Receipt): void {
  const modal = document.getElementById('receiptModal');
  const body = document.getElementById('receiptBody');
  if (!modal || !body) return;

  const itemsHtml = receipt.items
    .map((item) => {
      const unitPrice = getCartItemUnitPrice(item);
      const addonLine =
        item.selectedAddons && item.selectedAddons.length > 0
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
  } else if (receipt.paymentMethod === 'Kartu' && receipt.cardLast4) {
    paymentInfoHtml += `
      <div class="rcp-row"><span>No. Kartu</span><span>•••• •••• •••• ${receipt.cardLast4}</span></div>
    `;
  } else {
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
        <div class="rcp-row"><span>Layanan</span><span>${receipt.serviceType}${
          receipt.serviceType === 'Dine In' ? ` (${receipt.tableNumber})` : ''
        }</span></div>
      </div>
      <div class="rcp-dashed"></div>
      <div class="rcp-items">${itemsHtml}</div>
      <div class="rcp-dashed"></div>
      <div class="rcp-totals">
        <div class="rcp-row"><span>Subtotal</span><span>${formatRupiah(receipt.summary.subtotal)}</span></div>
        ${
          receipt.summary.discount > 0
            ? `<div class="rcp-row"><span>Diskon</span><span>−${formatRupiah(receipt.summary.discount)}</span></div>`
            : ''
        }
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

function renderHistoryView(): void {
  const historyList = document.getElementById('historyList');
  const clearBtn = document.getElementById('clearHistoryBtn');
  if (!historyList) return;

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
    .map(
      (r, idx) => `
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
    `
    )
    .join('');

  historyList.querySelectorAll<HTMLButtonElement>('[data-history-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = state.receiptHistory[Number(btn.dataset.historyIdx)];
      if (r) {
        state.currentReceipt = r;
        renderReceiptModal(r);
      }
    });
  });

  historyList.querySelectorAll<HTMLButtonElement>('[data-delete-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.deleteIdx);
      state.receiptHistory.splice(idx, 1);
      if (state.receiptHistory.length === 0) {
        state.activeTables = [];
        renderActiveTables();
      }
      renderHistoryView();
      if (state.isAdminLoggedIn) renderAdminAll();
    });
  });
}

// ============================================================================
// ADMIN PANEL RENDERERS (MODUL 1, 2, & 3)
// ============================================================================

function renderAdminDashboard(): void {
  const statsGrid = document.getElementById('adminStatsGrid');
  const chartEl = document.getElementById('bestSellerChart');
  const notifList = document.getElementById('adminNotifList');
  if (!statsGrid || !chartEl || !notifList) return;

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
  } else {
    chartEl.innerHTML = bestSellers
      .map(
        (b) => `
        <div class="bs-row">
          <div class="bs-meta">
            <span>${b.emoji} ${b.name} <small style="color:#6b7b73;">(${b.category})</small></span>
            <span>${b.quantitySold} terjual • ${formatRupiah(b.revenue)}</span>
          </div>
          <div class="bs-track">
            <div class="bs-fill" style="width: ${b.percentage}%;"></div>
          </div>
        </div>
      `
      )
      .join('');
  }

  if (state.notifications.length === 0) {
    notifList.innerHTML = `
      <p style="font-size:12.5px;color:#6b7b73;padding:18px 0;">
        Belum ada notifikasi masuk. Pesanan baru atau klik "⚡ Tes Notifikasi Masuk" akan muncul di sini.
      </p>
    `;
  } else {
    notifList.innerHTML = state.notifications
      .map(
        (n) => `
        <div class="notif-card ${n.read ? '' : 'unread'}">
          <div class="notif-top">
            <span>${n.title}</span>
            <span class="notif-time">${n.time}</span>
          </div>
          <div class="notif-msg">${n.message}</div>
        </div>
      `
      )
      .join('');
  }
}

function renderAdminCatalog(): void {
  const filterBar = document.getElementById('adminCategoryFilterBar');
  const tbody = document.getElementById('adminMenuTableBody');
  const addonContainer = document.getElementById('adminAddonGroups');
  if (!filterBar || !tbody || !addonContainer) return;

  filterBar.innerHTML = CATEGORIES.map(
    (c) => `
      <button
        type="button"
        class="filter-pill-btn ${state.adminCategoryFilter === c.key ? 'active' : ''}"
        data-admin-cat="${c.key}"
      >
        ${c.icon} ${c.label} (${getCategoryCount(c.key)})
      </button>
    `
  ).join('');

  filterBar.querySelectorAll<HTMLButtonElement>('[data-admin-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.adminCategoryFilter = btn.dataset.adminCat as CategoryFilter;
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

  tbody.querySelectorAll<HTMLButtonElement>('[data-toggle-stock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleStock!;
      state.menuItems = toggleMenuAvailability(state.menuItems, id);
      const updated = state.menuItems.find((x) => x.id === id);
      if (updated && !updated.available) {
        state.manuallyDisabledIds.add(id);
        pushNotification(
          'stok',
          '⚠️ Stok Menu Habis (Sold Out)',
          `${updated.name} ditandai Sold Out manual dan dikunci pada katalog kasir.`
        );
      } else {
        state.manuallyDisabledIds.delete(id);
      }
      renderAdminAll();
      renderCategories();
      renderMenuGrid();
    });
  });

  tbody.querySelectorAll<HTMLButtonElement>('[data-edit-menu]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = state.menuItems.find((x) => x.id === btn.dataset.editMenu);
      if (target) openMenuCrudModal(target);
    });
  });

  tbody.querySelectorAll<HTMLButtonElement>('[data-del-menu]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.delMenu!;
      state.menuItems = deleteMenuItem(state.menuItems, id);
      state.cart = state.cart.filter((c) => c.menu.id !== id);
      renderAdminAll();
      renderCategories();
      renderAllOrderViews();
    });
  });

  // Render Add-on Groups
  const groups: AddonGroupName[] = [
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
          ${
            list.length === 0
              ? `<div style="font-size:11.5px;color:#6b7b73;">Belum ada opsi</div>`
              : list
                  .map(
                    (a) => `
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
                  `
                  )
                  .join('')
          }
        </div>
      `;
    })
    .join('');

  addonContainer.querySelectorAll<HTMLButtonElement>('[data-toggle-addon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleAddon!;
      state.addons = state.addons.map((a) =>
        a.id === id ? { ...a, active: !a.active } : a
      );
      renderAdminCatalog();
      renderMenuGrid();
    });
  });

  addonContainer.querySelectorAll<HTMLButtonElement>('[data-del-addon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.delAddon!;
      state.addons = state.addons.filter((a) => a.id !== id);
      renderAdminCatalog();
      renderMenuGrid();
    });
  });
}

function renderAdminFinance(): void {
  const summaryCards = document.getElementById('financeSummaryCards');
  const tbody = document.getElementById('adminFinanceTableBody');
  if (!summaryCards || !tbody) return;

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
    .map(
      (r) => `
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
          <span class="verify-badge ${
            r.verificationStatus === 'Terverifikasi' ? 'verified' : 'pending'
          }">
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
    `
    )
    .join('');

  tbody.querySelectorAll<HTMLButtonElement>('[data-verify-rcp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const no = btn.dataset.verifyRcp!;
      state.receiptHistory = toggleReceiptVerification(state.receiptHistory, no);
      renderAdminFinance();
      renderHistoryView();
    });
  });

  tbody.querySelectorAll<HTMLButtonElement>('[data-open-rcp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = state.receiptHistory.find((x) => x.receiptNumber === btn.dataset.openRcp);
      if (r) {
        state.currentReceipt = r;
        renderReceiptModal(r);
      }
    });
  });
}

function applyStockDeductionResult(res: StockDeductionResult): void {
  state.ingredients = res.ingredients;
  state.menuItems = res.menus;
  if (res.newLogs.length > 0) {
    state.inventoryLogs = [...res.newLogs.reverse(), ...state.inventoryLogs];
  }

  // Bersihkan keranjang dari menu yang mendadak Sold Out
  const unavailableIds = new Set(
    state.menuItems.filter((m) => !m.available).map((m) => m.id)
  );
  if (unavailableIds.size > 0) {
    state.cart = state.cart.filter((c) => !unavailableIds.has(c.menu.id));
  }

  for (const dep of res.depletedIngredients) {
    pushNotification(
      'stok',
      `🚨 Bahan Baku Habis: ${dep.name}`,
      `Sisa stok ${dep.name} = 0 ${dep.unit}. Segera lakukan belanja (Restock)!`
    );
  }

  for (const low of res.lowStockAlerts) {
    pushNotification(
      'stok',
      `⚠️ Stok Menipis: ${low.name}`,
      `Sisa stok tinggal ${low.currentStock} ${low.unit} (batas minimum ${low.minStock} ${low.unit}).`
    );
  }

  if (res.autoSoldOutMenus.length > 0) {
    const names = res.autoSoldOutMenus.slice(0, 3).map((m) => m.name).join(', ');
    const more =
      res.autoSoldOutMenus.length > 3 ? ` (+${res.autoSoldOutMenus.length - 3} lainnya)` : '';
    pushNotification(
      'stok',
      '🚫 Auto Sold-Out Aktif Otomatis',
      `Menu dikunci karena bahan baku kurang/habis: ${names}${more}.`
    );
  }
}

function openStockActionModal(
  ing: RawIngredient,
  actionType: 'restock' | 'waste' | 'opname'
): void {
  const modal = document.getElementById('stockActionModal');
  const title = document.getElementById('stockActionTitle');
  const helper = document.getElementById('stockActionHelper');
  const label = document.getElementById('stockActionAmountLabel');
  const idEl = document.getElementById('stockActionIngId') as HTMLInputElement;
  const typeEl = document.getElementById('stockActionType') as HTMLInputElement;
  const amountEl = document.getElementById('stockActionAmount') as HTMLInputElement;
  const noteEl = document.getElementById('stockActionNote') as HTMLInputElement;
  if (!modal || !title || !helper || !label) return;

  idEl.value = ing.id;
  typeEl.value = actionType;
  noteEl.value = '';

  if (actionType === 'restock') {
    title.textContent = `+ Belanja / Restock — ${ing.name}`;
    helper.textContent = `Stok saat ini: ${ing.currentStock} ${ing.unit}. Masukkan jumlah belanja tambahan dalam satuan ${ing.unit}.`;
    label.textContent = `Jumlah Tambahan (${ing.unit})`;
    amountEl.value = ing.unit === 'pcs' ? '50' : '1000';
    noteEl.placeholder = 'Contoh: Belanja bahan baru mingguan';
  } else if (actionType === 'waste') {
    title.textContent = `⚠️ Catat Bahan Rusak / Tumpah — ${ing.name}`;
    helper.textContent = `Stok saat ini: ${ing.currentStock} ${ing.unit}. Masukkan jumlah bahan yang terbuang/rusak (${ing.unit}).`;
    label.textContent = `Jumlah Terbuang (${ing.unit})`;
    amountEl.value = ing.unit === 'pcs' ? '2' : '100';
    noteEl.placeholder = 'Contoh: Tumpah saat pembuatan / kedaluwarsa';
  } else {
    title.textContent = `📋 Stock Opname (Cek Fisik) — ${ing.name}`;
    helper.textContent = `Angka sistem saat ini: ${ing.currentStock} ${ing.unit}. Masukkan hasil hitung fisik nyata di gudang.`;
    label.textContent = `Stok Fisik Riil di Gudang (${ing.unit})`;
    amountEl.value = String(ing.currentStock);
    noteEl.placeholder = 'Contoh: Stock opname rutin mingguan';
  }

  modal.classList.remove('hidden');
  amountEl.focus();
}

function getMenusUsingIngredient(ingId: string): MenuItem[] {
  return state.menuItems.filter((m) =>
    (state.menuRecipes[m.id] ?? []).some((b) => b.ingredientId === ingId)
  );
}

function getAddonsUsingIngredient(ingId: string): AddonOption[] {
  const ruleAddonIds = new Set(
    state.addonBomRules
      .filter((r) => r.ingredientId === ingId)
      .map((r) => r.addonId)
  );
  return state.addons.filter((a) => ruleAddonIds.has(a.id));
}

function renderAdminInventory(): void {
  const summaryEl = document.getElementById('inventorySummaryCards');
  const invFilterBar = document.getElementById('inventoryCategoryFilterBar');
  const tbody = document.getElementById('adminIngredientTableBody');
  const menuSelect = document.getElementById('bomMenuSelect') as HTMLSelectElement | null;
  const ingSelect = document.getElementById('bomIngredientSelect') as HTMLSelectElement | null;
  const bomList = document.getElementById('bomRecipeList');
  const logList = document.getElementById('inventoryLogList');

  if (!summaryEl || !tbody || !menuSelect || !ingSelect || !bomList || !logList) return;

  const totalIng = state.ingredients.length;
  const emptyCount = state.ingredients.filter((i) => i.currentStock <= 0).length;
  const lowCount = state.ingredients.filter(
    (i) => i.currentStock > 0 && i.currentStock <= i.minStock
  ).length;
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
    invFilterBar.innerHTML = CATEGORIES.map(
      (c) => `
        <button
          type="button"
          class="filter-pill-btn ${state.inventoryCategoryFilter === c.key ? 'active' : ''}"
          data-inv-cat="${c.key}"
        >
          ${c.icon} Bahan ${c.label}
        </button>
      `
    ).join('');

    invFilterBar.querySelectorAll<HTMLButtonElement>('[data-inv-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.inventoryCategoryFilter = btn.dataset.invCat as CategoryFilter;
        renderAdminInventory();
      });
    });
  }

  const displayedIngredients = state.ingredients.filter((ing) => {
    if (state.inventoryCategoryFilter === 'Semua') return true;
    const targetCat = state.inventoryCategoryFilter as MenuCategory;
    const usedByMenuInCat = getMenusUsingIngredient(ing.id).some(
      (m) => m.category === targetCat
    );
    const usedByAddonInCat = getAddonsUsingIngredient(ing.id).some((a) =>
      a.applicableCategories.includes(targetCat)
    );
    return usedByMenuInCat || usedByAddonInCat;
  });

  tbody.innerHTML = displayedIngredients
    .map((ing) => {
      const statusClass =
        ing.currentStock <= 0 ? 'empty' : ing.currentStock <= ing.minStock ? 'low' : 'ok';
      const statusText =
        ing.currentStock <= 0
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
      } else if (linkedAddons.length > 0) {
        usageLabel = `Varian Add-on: ${linkedAddons.map((a) => a.name).join(', ')}`;
      } else {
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

  tbody.querySelectorAll<HTMLButtonElement>('[data-ing-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ing = state.ingredients.find((i) => i.id === btn.dataset.ingId);
      const act = btn.dataset.ingAct as 'restock' | 'waste' | 'opname';
      if (ing) openStockActionModal(ing, act);
    });
  });

  // Populate BOM Menu & Ingredient Selectors
  if (!state.menuItems.some((m) => m.id === state.selectedBomMenuId) && state.menuItems[0]) {
    state.selectedBomMenuId = state.menuItems[0].id;
  }

  menuSelect.innerHTML = state.menuItems
    .map(
      (m) =>
        `<option value="${m.id}" ${m.id === state.selectedBomMenuId ? 'selected' : ''}>[${
          m.category
        }] ${m.name}</option>`
    )
    .join('');

  ingSelect.innerHTML = state.ingredients
    .map((i) => `<option value="${i.id}">${i.name} (${i.unit})</option>`)
    .join('');

  const currentBom = state.menuRecipes[state.selectedBomMenuId] ?? [];
  if (currentBom.length === 0) {
    bomList.innerHTML = `<div style="font-size:12px;color:#6b7b73;padding:8px 0;">Menu ini belum memiliki pemetaan bahan baku. Tambahkan takaran di bawah.</div>`;
  } else {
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

    bomList.querySelectorAll<HTMLButtonElement>('[data-del-bom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ingId = btn.dataset.delBom!;
        state.menuRecipes[state.selectedBomMenuId] = (
          state.menuRecipes[state.selectedBomMenuId] ?? []
        ).filter((x) => x.ingredientId !== ingId);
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
  } else {
    const badgeLabel: Record<InventoryLog['type'], string> = {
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

function renderAdminAll(): void {
  renderAdminDashboard();
  renderAdminCatalog();
  renderAdminFinance();
  renderAdminInventory();
}

function openMenuCrudModal(existing?: MenuItem): void {
  const modal = document.getElementById('menuCrudModal');
  const title = document.getElementById('menuCrudModalTitle');
  const idInput = document.getElementById('crudMenuId') as HTMLInputElement;
  const nameInput = document.getElementById('crudMenuName') as HTMLInputElement;
  const catInput = document.getElementById('crudMenuCategory') as HTMLSelectElement;
  const priceInput = document.getElementById('crudMenuPrice') as HTMLInputElement;
  const tagInput = document.getElementById('crudMenuTag') as HTMLInputElement;
  const emojiInput = document.getElementById('crudMenuEmoji') as HTMLInputElement;
  const urlInput = document.getElementById('crudMenuImageUrl') as HTMLInputElement;
  const fileInput = document.getElementById('crudMenuImageFile') as HTMLInputElement;
  const descInput = document.getElementById('crudMenuDesc') as HTMLTextAreaElement;

  if (!modal || !title) return;
  state.uploadedMenuDataUrl = '';
  if (fileInput) fileInput.value = '';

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
  } else {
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

function switchMainNavigation(target: NavTab): void {
  state.activeNav = target;
  document.querySelectorAll('[data-nav]').forEach((b) => {
    b.classList.toggle('active', (b as HTMLElement).dataset.nav === target);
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
  } else {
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
    } else {
      menuView?.classList.add('hidden');
      historyView?.classList.remove('hidden');
      renderHistoryView();
    }
  }
}

function renderAllOrderViews(): void {
  renderMenuGrid();
  renderCartAndSummary();
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================

function setupEventListeners(): void {
  const searchInput = document.getElementById('searchInput') as HTMLInputElement | null;
  searchInput?.addEventListener('input', () => {
    state.searchKeyword = searchInput.value;
    renderMenuGrid();
  });

  // Service Type Toggle
  document.querySelectorAll<HTMLButtonElement>('[data-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.serviceType = btn.dataset.service as ServiceType;
      document.querySelectorAll('[data-service]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const tableSelect = document.getElementById('tableSelect') as HTMLSelectElement | null;
      if (tableSelect) tableSelect.disabled = state.serviceType !== 'Dine In';
    });
  });

  const tableSelect = document.getElementById('tableSelect') as HTMLSelectElement | null;
  tableSelect?.addEventListener('change', () => {
    state.tableNumber = tableSelect.value;
  });

  const customerInput = document.getElementById('customerNameInput') as HTMLInputElement | null;
  customerInput?.addEventListener('input', () => {
    state.customerName = customerInput.value;
  });

  const applyPromoBtn = document.getElementById('applyPromoBtn');
  const promoInput = document.getElementById('promoInput') as HTMLInputElement | null;
  applyPromoBtn?.addEventListener('click', () => {
    state.promoCode = promoInput?.value.trim().toUpperCase() || '';
    renderCartAndSummary();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-payment]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paymentMethod = btn.dataset.payment as PaymentMethod;
      state.errorMessage = null;
      document.querySelectorAll('[data-payment]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCartAndSummary();
    });
  });

  // Place Order
  document.getElementById('placeOrderBtn')?.addEventListener('click', () => {
    const result = validateAndProcessPayment(
      state.cart,
      state.tableNumber,
      state.customerName,
      state.cashierName,
      state.serviceType,
      {
        method: state.paymentMethod,
        cashReceived: state.cashReceived ? Number(state.cashReceived) : undefined,
        cardLast4: state.cardLast4,
        promoCode: state.promoCode,
      }
    );

    if (!result.success || !result.receipt) {
      state.errorMessage = result.message;
      renderCartAndSummary();
      return;
    }

    state.errorMessage = null;
    state.currentReceipt = result.receipt;
    state.receiptHistory.unshift(result.receipt);

    const tableCode =
      state.serviceType === 'Dine In'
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
    const deduction = deductStockFromOrder(
      orderedItemsSnapshot,
      result.receipt.receiptNumber,
      state.ingredients,
      state.menuItems,
      state.menuRecipes,
      state.addonBomRules,
      state.manuallyDisabledIds
    );
    applyStockDeductionResult(deduction);

    pushNotification(
      'pesanan',
      `🔔 Pesanan Baru (${result.receipt.receiptNumber})`,
      `${result.receipt.customerName} • ${result.receipt.summary.totalItems} item • ${formatRupiah(
        result.receipt.summary.total
      )} (${result.receipt.paymentMethod})`
    );

    renderActiveTables();
    renderHistoryView();
    renderMenuGrid();
    if (state.isAdminLoggedIn) renderAdminAll();
    renderReceiptModal(result.receipt);
  });

  // Variant Picker Modal
  const closeAddonModal = (): void => {
    document.getElementById('addonPickerModal')?.classList.add('hidden');
    state.pickerTargetMenu = null;
  };
  document.getElementById('closeAddonPickerBtn')?.addEventListener('click', closeAddonModal);
  document.getElementById('cancelAddonPickerBtn')?.addEventListener('click', closeAddonModal);
  document.getElementById('confirmAddonPickerBtn')?.addEventListener('click', () => {
    if (!state.pickerTargetMenu) return;
    const body = document.getElementById('addonPickerBody');
    const checkedIds = Array.from(
      body?.querySelectorAll<HTMLInputElement>('input:checked') ?? []
    ).map((el) => el.value);

    const chosenAddons = state.addons.filter((a) => checkedIds.includes(a.id));
    state.cart = addItemToCart(state.cart, state.pickerTargetMenu, chosenAddons);
    closeAddonModal();
    renderAllOrderViews();
  });

  // Receipt Modal Actions
  const closeAndResetOrder = (): void => {
    document.getElementById('receiptModal')?.classList.add('hidden');
    state.cart = [];
    state.cashReceived = '';
    state.cardLast4 = '';
    state.promoCode = '';
    if (promoInput) promoInput.value = '';
    renderAllOrderViews();
  };

  document.getElementById('closeReceiptBtn')?.addEventListener('click', () => {
    document.getElementById('receiptModal')?.classList.add('hidden');
  });
  document.getElementById('newOrderBtn')?.addEventListener('click', closeAndResetOrder);
  document.getElementById('printReceiptBtn')?.addEventListener('click', () => window.print());

  const copyBtn = document.getElementById('copyReceiptBtn');
  copyBtn?.addEventListener('click', async () => {
    if (!state.currentReceipt) return;
    const text = formatReceiptText(state.currentReceipt);
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = 'Tersalin!';
      setTimeout(() => {
        copyBtn.textContent = 'Salin Teks';
      }, 1800);
    } catch {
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
    if (state.isAdminLoggedIn) renderAdminAll();
  });

  // Sidebar Navigation & Admin Login Gate
  document.querySelectorAll<HTMLButtonElement>('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.nav as NavTab;
      if (target === 'admin' && !state.isAdminLoggedIn) {
        document.getElementById('adminLoginError')?.classList.add('hidden');
        document.getElementById('adminLoginModal')?.classList.remove('hidden');
        (document.getElementById('adminUsernameInput') as HTMLInputElement | null)?.focus();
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
    const userEl = document.getElementById('adminUsernameInput') as HTMLInputElement;
    const passEl = document.getElementById('adminPasswordInput') as HTMLInputElement;
    const errEl = document.getElementById('adminLoginError');

    if (authenticateAdmin(userEl.value, passEl.value)) {
      state.isAdminLoggedIn = true;
      userEl.value = '';
      passEl.value = '';
      document.getElementById('adminLoginModal')?.classList.add('hidden');
      document.getElementById('adminSessionBox')?.classList.remove('hidden');
      switchMainNavigation('admin');
      showToast('Selamat Datang, Admin!', 'Anda berhasil masuk ke Pusat Kendali Operasional.');
    } else if (errEl) {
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
  document.querySelectorAll<HTMLButtonElement>('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.adminTab as AdminSubTab;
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
        type: 'reservasi' as const,
        title: '📅 Reservasi Meja Baru!',
        msg: 'Meja VIP dipesan oleh Dimas Saputra (4 Orang • 19:00 WIB).',
      },
      {
        type: 'pesanan' as const,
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
  const closeCrud = (): void => {
    document.getElementById('menuCrudModal')?.classList.add('hidden');
  };
  document.getElementById('closeMenuCrudBtn')?.addEventListener('click', closeCrud);
  document.getElementById('cancelMenuCrudBtn')?.addEventListener('click', closeCrud);

  const fileInput = document.getElementById('crudMenuImageFile') as HTMLInputElement | null;
  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file) return;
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
    const idVal = (document.getElementById('crudMenuId') as HTMLInputElement).value;
    const nameVal = (document.getElementById('crudMenuName') as HTMLInputElement).value.trim();
    const catVal = (document.getElementById('crudMenuCategory') as HTMLSelectElement)
      .value as MenuCategory;
    const priceVal = Number((document.getElementById('crudMenuPrice') as HTMLInputElement).value);
    const tagVal = (document.getElementById('crudMenuTag') as HTMLInputElement).value.trim();
    const emojiVal =
      (document.getElementById('crudMenuEmoji') as HTMLInputElement).value.trim() || '🍽️';
    const urlVal = (document.getElementById('crudMenuImageUrl') as HTMLInputElement).value.trim();
    const descVal = (document.getElementById('crudMenuDesc') as HTMLTextAreaElement).value.trim();

    const existing = idVal ? state.menuItems.find((m) => m.id === idVal) : undefined;
    const finalImage = state.uploadedMenuDataUrl || urlVal || undefined;

    const newItem: MenuItem = {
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
    const groupEl = document.getElementById('addonGroupInput') as HTMLSelectElement;
    const nameEl = document.getElementById('addonNameInput') as HTMLInputElement;
    const priceEl = document.getElementById('addonPriceInput') as HTMLInputElement;
    const scopeEl = document.getElementById('addonCategoryScope') as HTMLSelectElement;

    const categories = scopeEl.value.split(',') as MenuCategory[];
    const newAddon: AddonOption = {
      id: `ADN-${Date.now().toString().slice(-4)}`,
      group: groupEl.value as AddonGroupName,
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
  document.querySelectorAll<HTMLButtonElement>('[data-period]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.reportPeriod = btn.dataset.period as ReportPeriod;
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
    showToast(
      'Laporan Berhasil Diunduh',
      `File laporan-cafe-pingopi-${state.reportPeriod}.csv siap dibuka di Excel.`
    );
  });

  // === MODUL 4: INVENTORY, BOM RECIPE, RESTOCK, WASTE & STOCK OPNAME ===
  document.getElementById('addIngredientForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('newIngName') as HTMLInputElement;
    const unitEl = document.getElementById('newIngUnit') as HTMLSelectElement;
    const stockEl = document.getElementById('newIngStock') as HTMLInputElement;
    const minEl = document.getElementById('newIngMin') as HTMLInputElement;

    const newIng: RawIngredient = {
      id: `ING-${Date.now().toString().slice(-4)}`,
      name: nameEl.value.trim(),
      unit: unitEl.value as IngredientUnit,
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

  const bomMenuSelect = document.getElementById('bomMenuSelect') as HTMLSelectElement | null;
  bomMenuSelect?.addEventListener('change', () => {
    state.selectedBomMenuId = bomMenuSelect.value;
    renderAdminInventory();
  });

  document.getElementById('addBomItemForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const ingSelect = document.getElementById('bomIngredientSelect') as HTMLSelectElement;
    const amountEl = document.getElementById('bomAmountInput') as HTMLInputElement;
    const amt = Math.max(1, Number(amountEl.value) || 1);

    const list = state.menuRecipes[state.selectedBomMenuId] ?? [];
    const existingIdx = list.findIndex((b) => b.ingredientId === ingSelect.value);
    if (existingIdx >= 0) {
      list[existingIdx] = { ingredientId: ingSelect.value, amount: amt };
    } else {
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

  const closeStockModal = (): void => {
    document.getElementById('stockActionModal')?.classList.add('hidden');
  };
  document.getElementById('closeStockActionBtn')?.addEventListener('click', closeStockModal);
  document.getElementById('cancelStockActionBtn')?.addEventListener('click', closeStockModal);

  document.getElementById('stockActionForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const ingId = (document.getElementById('stockActionIngId') as HTMLInputElement).value;
    const actType = (document.getElementById('stockActionType') as HTMLInputElement).value as
      | 'restock'
      | 'waste'
      | 'opname';
    const amt = Number((document.getElementById('stockActionAmount') as HTMLInputElement).value);
    const note = (document.getElementById('stockActionNote') as HTMLInputElement).value;

    const result = adjustIngredientStock(
      state.ingredients,
      state.menuItems,
      state.menuRecipes,
      ingId,
      actType,
      amt,
      note,
      state.manuallyDisabledIds
    );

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

function init(): void {
  renderCategories();
  renderMenuGrid();
  renderActiveTables();
  renderCartAndSummary();
  renderHistoryView();
  renderNotifBadge();
  setupEventListeners();
}

document.addEventListener('DOMContentLoaded', init);
