import type { Order, OrderItem, OrderStatus } from "./types";

const statuses: OrderStatus[] = [
  "PENDING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];
const progress: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
];

// 1 template, sinh 4 đơn có trạng thái khác nhau bằng vòng lặp
export const mockOrders: Order[] = statuses.map((status, i) => {
  const items: OrderItem[] = Array.from(
    { length: i === 0 ? 2 : 1 },
    (_, j) => ({
      id: i * 10 + j + 1,
      productName: `Giày chạy bộ Nike Pegasus ${40 + j}`,
      productSlug: `giay-chay-bo-nike-pegasus-${j + 1}`,
      imageUrl: `/assets/img/product/product-${j + 1}.webp`,
      variantSku: `NIKE-PEG-${j + 1}-BLK-42`,
      variantDescription: "Đen / 42",
      unitPrice: 1_890_000,
      quantity: j + 1,
      lineTotal: 1_890_000 * (j + 1),
    }),
  );

  const subtotal = items.reduce((sum, it) => sum + it.lineTotal, 0);
  const discountAmount = i === 0 ? 100_000 : 0;
  const shippingFee = 30_000;
  const method = i % 2 === 0 ? "COD" : "VNPAY";
  const rank = progress.indexOf(status); // -1 nếu CANCELLED
  const day = `2026-11-${String(10 + i).padStart(2, "0")}`;

  return {
    id: i + 1,
    orderCode: `ORD-2026-${1200 + i}`,
    status,
    createdAt: `${day}T09:00:00`,
    confirmedAt: rank >= 1 ? `${day}T10:00:00` : null,
    shippedAt: rank >= 3 ? `${day}T15:00:00` : null,
    deliveredAt: rank >= 4 ? `${day}T18:00:00` : null,
    cancelledAt: status === "CANCELLED" ? `${day}T11:00:00` : null,
    cancellationReason: status === "CANCELLED" ? "Đặt nhầm size" : null,
    recipientName: "Nguyễn Văn A",
    recipientPhone: "0912345678",
    provinceName: "TP. Hồ Chí Minh",
    wardName: "Phường Thủ Dầu Một",
    addressLine: "123 Đường Cách Mạng Tháng 8",
    shippingMethodName: "Giao hàng tiêu chuẩn",
    subtotal,
    discountAmount,
    shippingFee,
    totalAmount: subtotal - discountAmount + shippingFee,
    customerNote: i === 0 ? "Giao giờ hành chính" : null,
    payment: {
      method,
      status:
        status === "CANCELLED"
          ? "FAILED"
          : method === "VNPAY"
            ? "SUCCESS"
            : status === "DELIVERED"
              ? "COLLECTED"
              : "PENDING_COLLECTION",
    },
    vouchers: discountAmount > 0 ? [{ code: "GIAM50K", discountAmount }] : [],
    items,
    canCancel: status === "PENDING", // MOCK: backend quyết định
  };
});
