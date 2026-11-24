import type { OrderStatus, PaymentStatus } from "../order/types";
import type { NotiType, Tone } from "./types";

export const TONE_HEX: Record<Tone, string> = {
  green: "#10b981",
  amber: "#f59e0b",
  red: "#f43f5e",
  sky: "#0ea5e9",
  violet: "#6366f1",
  pink: "#ec4899",
  gray: "#a5b4fc",
};

export const ORDER_TONE: Record<OrderStatus, Tone> = {
  PENDING: "amber",
  CONFIRMED: "sky",
  PROCESSING: "violet",
  SHIPPED: "pink",
  DELIVERED: "green",
  CANCELLED: "red",
};
export const PAYMENT_TONE: Record<PaymentStatus, Tone> = {
  PENDING: "amber",
  SUCCESS: "green",
  FAILED: "red",
  REFUNDED: "gray",
  PENDING_COLLECTION: "amber",
  COLLECTED: "green",
};

/**
 * ⚠️ TBD (SRS BR-023 / mục 9.2 #4): state machine chưa được duyệt.
 * Đây là bản tạm theo luồng hợp lý; chỉ sửa ở đúng 1 chỗ này khi chốt nghiệp vụ.
 * Backend vẫn phải là nơi quyết định cuối cùng (FR-044).
 */
export const ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

export const NOTI_META: Record<NotiType, { icon: string; tone: Tone }> = {
  NEW_ORDER: { icon: "bi-bag-check-fill", tone: "green" },
  NEW_MESSAGE: { icon: "bi-chat-dots-fill", tone: "violet" },
  LOW_STOCK: { icon: "bi-exclamation-triangle-fill", tone: "amber" },
  NEW_REVIEW: { icon: "bi-star-fill", tone: "pink" },
};

export const LOW_STOCK_THRESHOLD = 5; // TBD: ngưỡng cảnh báo tồn kho thấp
export const IMG_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMG_MB = 5; // TBD (FR-017): giới hạn thật do backend cấu hình

export const ADMIN_NAV = [
  {
    title: "Tổng quan",
    items: [
      { to: "/admin", label: "Dashboard", icon: "bi-grid-1x2-fill", end: true },
    ],
  },
  {
    title: "Bán hàng",
    items: [
      { to: "/admin/orders", label: "Đơn hàng", icon: "bi-bag-check-fill" },
      {
        to: "/admin/vouchers",
        label: "Voucher",
        icon: "bi-ticket-perforated-fill",
      },
      { to: "/admin/reviews", label: "Đánh giá", icon: "bi-star-fill" },
    ],
  },
  {
    title: "Danh mục hàng",
    items: [
      { to: "/admin/products", label: "Sản phẩm", icon: "bi-box-seam-fill" },
      { to: "/admin/categories", label: "Danh mục", icon: "bi-diagram-3-fill" },
      {
        to: "/admin/brands",
        label: "Thương hiệu",
        icon: "bi-patch-check-fill",
      },
      { to: "/admin/inventory", label: "Tồn kho", icon: "bi-boxes" },
    ],
  },
  {
    title: "Khách hàng",
    items: [
      { to: "/admin/customers", label: "Khách hàng", icon: "bi-people-fill" },
      { to: "/admin/chat", label: "Chat hỗ trợ", icon: "bi-chat-dots-fill" },
      { to: "/admin/notifications", label: "Thông báo", icon: "bi-bell-fill" },
    ],
  },
];
