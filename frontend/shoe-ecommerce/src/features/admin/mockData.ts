import type { OrderStatus, PaymentMethod, PaymentStatus } from "../order/types";
import type {
  AdminBrand,
  AdminCategory,
  AdminConversation,
  AdminCustomer,
  AdminNotification,
  AdminOrder,
  AdminProduct,
  AdminReview,
  AdminVariant,
  AdminVoucher,
  InventoryRow,
  NotiType,
  StockTx,
} from "./types";

const pick = <T>(a: readonly T[], i: number): T => a[i % a.length];
const ago = (days: number, hours = 0) =>
  new Date(Date.now() - days * 864e5 - hours * 36e5).toISOString();

export const BRAND_NAMES = [
  "Nike",
  "Adidas",
  "Puma",
  "Asics",
  "Mizuno",
  "Jordan",
];
export const CATEGORY_NAMES = [
  "Bóng đá",
  "Bóng rổ",
  "Chạy bộ",
  "Giày nam",
  "Giày nữ",
];
export const SIZE_NAMES = ["38", "39", "40", "41", "42", "43"];
export const COLOR_NAMES = ["Đen", "Trắng", "Xanh navy"];
const BASE_NAME = "Nike Air Zoom Pegasus";

/* ---------- Sản phẩm / biến thể ---------- */
export const products: AdminProduct[] = Array.from({ length: 23 }, (_, i) => ({
  id: i + 1,
  name: `${BASE_NAME} ${i + 1}`,
  slug: `nike-air-zoom-pegasus-${i + 1}`,
  brandName: pick(BRAND_NAMES, i),
  categoryName: pick(CATEGORY_NAMES, i),
  basePrice: 2890000 + (i % 5) * 100000,
  status: pick(["ACTIVE", "ACTIVE", "DRAFT", "INACTIVE"] as const, i),
  image: `/assets/img/product/product-${(i % 8) + 1}.webp`,
  stock: (i * 13) % 90,
  variantCount: SIZE_NAMES.length,
  description: "Giày chạy bộ êm ái, đế phản hồi tốt.",
  createdAt: ago(i),
}));

export const makeVariants = (p: AdminProduct): AdminVariant[] =>
  SIZE_NAMES.map((sizeName, i) => ({
    id: p.id * 100 + i,
    sku: `PEG-${p.id}-${sizeName}`,
    sizeName,
    colorName: pick(COLOR_NAMES, i),
    priceOverride: i === 5 ? p.basePrice + 200000 : null,
    isActive: true,
  }));

/* ---------- Danh mục / thương hiệu ---------- */
const CAT_ALL = ["Giày thể thao", "Giày thời trang", ...CATEGORY_NAMES];
export const adminCategories: AdminCategory[] = CAT_ALL.map((name, i) => ({
  id: i + 1,
  name,
  slug: name.toLowerCase().replace(/\s+/g, "-"),
  parentName: i < 2 ? null : i < 5 ? "Giày thể thao" : "Giày thời trang",
  isActive: i !== 6,
  productCount: i < 2 ? 0 : (i * 4) % 15,
}));
export const adminBrands: AdminBrand[] = BRAND_NAMES.map((name, i) => ({
  id: i + 1,
  name,
  description: `Thương hiệu ${name} chính hãng.`,
  productCount: i === 5 ? 0 : 3 + i,
}));

/* ---------- Tồn kho ---------- */
export const inventoryRows: InventoryRow[] = Array.from(
  { length: 24 },
  (_, i) => {
    const onHand = (i * 7) % 40;
    return {
      variantId: i + 1,
      productName: `${BASE_NAME} ${Math.floor(i / 6) + 1}`,
      sku: `PEG-${Math.floor(i / 6) + 1}-${pick(SIZE_NAMES, i)}`,
      sizeName: pick(SIZE_NAMES, i),
      colorName: pick(COLOR_NAMES, i),
      onHand,
      reserved: Math.min(i % 4, onHand),
    };
  },
);
export const stockTxs: StockTx[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  sku: inventoryRows[i].sku,
  type: i % 3 === 0 ? "ADJUSTMENT" : "STOCK_IN",
  quantityChange: i % 3 === 0 ? -(i % 4) - 1 : 10 + i,
  reason: i % 3 === 0 ? "Kiểm kê lệch kho" : "Nhập hàng từ nhà cung cấp",
  referenceCode: i % 3 === 0 ? "" : `PO-2026-${100 + i}`,
  createdBy: "Admin",
  createdAt: ago(i, 2),
}));

/* ---------- Đơn hàng ---------- */
const STATUSES: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];
const paymentOf = (m: PaymentMethod, s: OrderStatus): PaymentStatus =>
  m === "VNPAY"
    ? s === "PENDING"
      ? "PENDING"
      : s === "CANCELLED"
        ? "FAILED"
        : "SUCCESS"
    : s === "DELIVERED"
      ? "COLLECTED"
      : "PENDING_COLLECTION";

export const orders: AdminOrder[] = Array.from({ length: 28 }, (_, i) => {
  const status = pick(STATUSES, i);
  const paymentMethod: PaymentMethod = i % 3 === 0 ? "COD" : "VNPAY";
  const items = Array.from({ length: 1 + (i % 3) }, (_, k) => ({
    name: BASE_NAME,
    sku: `PEG-1-${40 + k}`,
    variant: `Đen / ${40 + k}`,
    unitPrice: 2890000,
    quantity: 1 + (k % 2),
  }));
  const subtotal = items.reduce((s, it) => s + it.unitPrice * it.quantity, 0);
  const discountAmount = i % 4 === 0 ? 200000 : 0;
  const shippingFee = 30000; // mock — công thức phí ship còn TBD (BR-010)
  return {
    id: i + 1,
    orderCode: `ORD-2026-${1200 + i}`,
    customerName: `Khách hàng ${(i % 9) + 1}`,
    customerEmail: `customer${(i % 9) + 1}@example.com`,
    recipientName: `Nguyễn Văn ${String.fromCharCode(65 + (i % 9))}`,
    recipientPhone: "0900000000",
    address: "12 Lê Lợi, Phường Bến Nghé, TP. Hồ Chí Minh",
    shippingMethodName: "Giao tiêu chuẩn",
    status,
    paymentMethod,
    paymentStatus: paymentOf(paymentMethod, status),
    subtotal,
    discountAmount,
    shippingFee,
    totalAmount: subtotal - discountAmount + shippingFee,
    createdAt: ago(i, i),
    cancellationReason: status === "CANCELLED" ? "Khách đổi ý" : null,
    items,
  };
});

/* ---------- Voucher ---------- */
export const vouchers: AdminVoucher[] = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  code: `SALE${10 + i * 5}`,
  description: "Ưu đãi mùa mua sắm cuối năm",
  discountType: i % 2 === 0 ? "PERCENTAGE" : "FIXED_AMOUNT",
  discountValue: i % 2 === 0 ? 10 + i : 50000 * (i + 1),
  minimumOrderValue: 500000,
  maximumDiscount: i % 2 === 0 ? 200000 : null,
  usageLimit: i % 3 === 0 ? null : 100,
  usedCount: (i * 17) % 100,
  startAt: ago(i % 4 === 3 ? -5 : 10),
  endAt: ago(i % 4 === 2 ? 2 : -30),
  isActive: i !== 5,
}));

/* ---------- Đánh giá / khách hàng ---------- */
const COMMENTS = [
  "Giày đẹp, đi rất êm chân!",
  "Form hơi chật, nên lấy tăng 1 size.",
  "Spam spam http://xxx.example",
];
export const reviews: AdminReview[] = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  productName: `${BASE_NAME} ${(i % 5) + 1}`,
  reviewerName: `Khách hàng ${(i % 9) + 1}`,
  rating: pick([5, 4, 3, 1], i),
  comment: pick(COMMENTS, i),
  status: i % 5 === 4 ? "HIDDEN" : "VISIBLE",
  createdAt: ago(i),
}));
export const customers: AdminCustomer[] = Array.from(
  { length: 18 },
  (_, i) => ({
    id: i + 1,
    fullName: `Khách hàng ${i + 1}`,
    email: `customer${i + 1}@example.com`,
    phone: `09000000${10 + i}`,
    status: i % 7 === 6 ? "LOCKED" : "ACTIVE",
    orderCount: (i * 3) % 11,
    totalSpent: ((i * 3) % 11) * 2900000,
    createdAt: ago(i * 5),
  }),
);

/* ---------- Chat / thông báo ---------- */
const BASE_MSGS = [
  { fromAdmin: false, content: "Shop ơi, mẫu này còn size 41 không ạ?" },
  { fromAdmin: true, content: "Dạ còn ạ, bạn cần mình giữ hàng không?" },
  { fromAdmin: false, content: "Giữ giúp mình nhé, cảm ơn shop!" },
];
export const conversations: AdminConversation[] = Array.from(
  { length: 6 },
  (_, i) => ({
    id: i + 1,
    customerName: `Khách hàng ${i + 1}`,
    unread: i % 3 === 0 ? 2 : 0,
    status: i === 5 ? "CLOSED" : "OPEN",
    messages: BASE_MSGS.map((m, k) => ({ ...m, id: k + 1, at: ago(0, 3 - k) })),
  }),
);

const NOTI: { type: NotiType; title: string; content: string }[] = [
  {
    type: "NEW_ORDER",
    title: "Đơn hàng mới",
    content: "Có đơn ORD-2026-1200 vừa được đặt.",
  },
  {
    type: "NEW_MESSAGE",
    title: "Tin nhắn mới",
    content: "Khách hàng 1 vừa gửi tin nhắn.",
  },
  {
    type: "LOW_STOCK",
    title: "Sắp hết hàng",
    content: "SKU PEG-1-38 chỉ còn 2 đôi.",
  },
  {
    type: "NEW_REVIEW",
    title: "Đánh giá mới",
    content: "Có đánh giá 5★ mới cần kiểm duyệt.",
  },
];
export const notifications: AdminNotification[] = Array.from(
  { length: 10 },
  (_, i) => ({
    id: i + 1,
    ...pick(NOTI, i),
    isRead: i > 3,
    createdAt: ago(0, i * 3),
  }),
);
