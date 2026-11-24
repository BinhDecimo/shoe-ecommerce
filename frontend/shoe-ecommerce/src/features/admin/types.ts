import type { OrderStatus, PaymentMethod, PaymentStatus } from "../order/types";

export type Tone =
  | "green"
  | "amber"
  | "red"
  | "sky"
  | "violet"
  | "pink"
  | "gray";

export type ProductStatus = "DRAFT" | "ACTIVE" | "INACTIVE";
export interface AdminProduct {
  id: number;
  name: string;
  slug: string;
  brandName: string;
  categoryName: string;
  basePrice: number;
  status: ProductStatus;
  image: string;
  stock: number;
  variantCount: number;
  description: string;
  createdAt: string;
}
export interface AdminVariant {
  id: number;
  sku: string;
  sizeName: string;
  colorName: string;
  priceOverride: number | null;
  isActive: boolean;
}
export interface AdminCategory {
  id: number;
  name: string;
  slug: string;
  parentName: string | null;
  isActive: boolean;
  productCount: number;
}
export interface AdminBrand {
  id: number;
  name: string;
  description: string;
  productCount: number;
}

export interface InventoryRow {
  variantId: number;
  productName: string;
  sku: string;
  sizeName: string;
  colorName: string;
  onHand: number;
  reserved: number;
}
export type StockTxType =
  | "STOCK_IN"
  | "ADJUSTMENT"
  | "STOCK_OUT"
  | "RESERVE"
  | "RELEASE"
  | "COMMIT";
export interface StockTx {
  id: number;
  sku: string;
  type: StockTxType;
  quantityChange: number;
  reason: string;
  referenceCode: string;
  createdBy: string;
  createdAt: string;
}

export interface AdminOrderItem {
  name: string;
  sku: string;
  variant: string;
  unitPrice: number;
  quantity: number;
}
export interface AdminOrder {
  id: number;
  orderCode: string;
  customerName: string;
  customerEmail: string;
  recipientName: string;
  recipientPhone: string;
  address: string;
  shippingMethodName: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  totalAmount: number;
  createdAt: string;
  cancellationReason: string | null;
  items: AdminOrderItem[];
}

export type DiscountType = "PERCENTAGE" | "FIXED_AMOUNT";
export interface AdminVoucher {
  id: number;
  code: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;
  minimumOrderValue: number;
  maximumDiscount: number | null;
  usageLimit: number | null;
  usedCount: number;
  startAt: string;
  endAt: string;
  isActive: boolean;
}

export interface AdminReview {
  id: number;
  productName: string;
  reviewerName: string;
  rating: number;
  comment: string;
  status: "VISIBLE" | "HIDDEN";
  createdAt: string;
}
export interface AdminCustomer {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  status: "ACTIVE" | "LOCKED";
  orderCount: number;
  totalSpent: number;
  createdAt: string;
}

export interface ChatMsg {
  id: number;
  fromAdmin: boolean;
  content: string;
  at: string;
}
export interface AdminConversation {
  id: number;
  customerName: string;
  unread: number;
  status: "OPEN" | "CLOSED";
  messages: ChatMsg[];
}
export type NotiType = "NEW_ORDER" | "NEW_MESSAGE" | "LOW_STOCK" | "NEW_REVIEW";
export interface AdminNotification {
  id: number;
  type: NotiType;
  title: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}
