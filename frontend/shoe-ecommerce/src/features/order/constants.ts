import type { OrderStatus, PaymentMethod, PaymentStatus } from "./types";

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  PENDING: "Chờ xác nhận",
  CONFIRMED: "Đã xác nhận",
  PROCESSING: "Đang xử lý",
  SHIPPED: "Đang giao hàng",
  DELIVERED: "Đã giao",
  CANCELLED: "Đã hủy",
};

// class màu có sẵn trong CSS template: processing | shipped | delivered | cancelled
export const ORDER_STATUS_CLASS: Record<OrderStatus, string> = {
  PENDING: "processing",
  CONFIRMED: "processing",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
};

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  VNPAY: "VNPay",
  COD: "Thanh toán khi nhận hàng (COD)",
};

export const PAYMENT_STATUS_LABEL: Record<PaymentStatus, string> = {
  PENDING: "Chờ thanh toán",
  SUCCESS: "Đã thanh toán",
  FAILED: "Thanh toán thất bại",
  REFUNDED: "Đã hoàn tiền",
  PENDING_COLLECTION: "Chờ thu tiền khi giao",
  COLLECTED: "Đã thu tiền",
};
