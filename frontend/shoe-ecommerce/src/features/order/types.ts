// Khớp ERD v0.3
export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";
export type PaymentMethod = "VNPAY" | "COD";
export type PaymentStatus =
  | "PENDING"
  | "SUCCESS"
  | "FAILED"
  | "REFUNDED"
  | "PENDING_COLLECTION"
  | "COLLECTED";

export interface OrderItem {
  id: number;
  productName: string; // snapshot
  productSlug: string; // join từ products để link tới trang sản phẩm
  imageUrl: string; // join từ product_images (order_items không lưu ảnh)
  variantSku: string; // snapshot
  variantDescription: string; // snapshot, ví dụ "Đen / 42"
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: number;
  orderCode: string;
  status: OrderStatus;
  createdAt: string;
  confirmedAt: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
  cancelledAt: string | null;
  cancellationReason: string | null;
  recipientName: string;
  recipientPhone: string;
  provinceName: string;
  wardName: string;
  addressLine: string;
  shippingMethodName: string;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  totalAmount: number;
  customerNote: string | null;
  payment: { method: PaymentMethod; status: PaymentStatus };
  vouchers: { code: string; discountAmount: number }[]; // từ voucher_usages
  items: OrderItem[];
  canCancel: boolean; // do backend quyết định (điều kiện hủy là TBD-14/TBD-15)
}
