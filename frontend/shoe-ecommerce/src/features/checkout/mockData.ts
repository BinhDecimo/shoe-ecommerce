import { formatVND } from "../../utils/format";
import type {
  AppliedVoucher,
  PaymentMethodCode,
  ShippingOption,
} from "./types";

// TODO: GET /api/checkout/shipping-methods?addressId=... (công thức phí là TBD-09, delivery time là TBD-31)
export const shippingOptions: ShippingOption[] = [
  {
    code: "STANDARD",
    name: "Giao hàng tiêu chuẩn",
    description: "Giao hàng thông thường",
    fee: 30_000,
  },
  {
    code: "EXPRESS",
    name: "Giao hàng nhanh",
    description: "Ưu tiên giao nhanh",
    fee: 50_000,
  },
  {
    code: "SAME_DAY",
    name: "Giao trong ngày",
    description: "Áp dụng cho một số khu vực",
    fee: 80_000,
  },
];

export const paymentOptions: {
  code: PaymentMethodCode;
  label: string;
  icon: string;
  info: string;
}[] = [
  {
    code: "COD",
    label: "Thanh toán khi nhận hàng (COD)",
    icon: "bi-truck",
    info: "Bạn sẽ thanh toán trực tiếp cho nhân viên giao hàng khi nhận hàng.",
  },
  {
    code: "VNPAY",
    label: "Thanh toán online qua VNPay",
    icon: "bi-qr-code",
    info: "Bạn sẽ được chuyển sang cổng VNPay để thanh toán. Đơn hàng chỉ được xác nhận sau khi hệ thống nhận được kết quả thanh toán hợp lệ.",
  },
];

interface MockVoucher {
  code: string;
  description: string;
  type: "PERCENTAGE" | "FIXED_AMOUNT";
  value: number;
  minimumOrderValue: number;
  maximumDiscount?: number;
}

const mockVouchers: MockVoucher[] = [
  {
    code: "GIAM10",
    description: "Giảm 10% (tối đa 200.000đ)",
    type: "PERCENTAGE",
    value: 10,
    minimumOrderValue: 500_000,
    maximumDiscount: 200_000,
  },
  {
    code: "GIAM50K",
    description: "Giảm 50.000đ",
    type: "FIXED_AMOUNT",
    value: 50_000,
    minimumOrderValue: 0,
  },
];

/**
 * MOCK. Thực tế: POST /api/checkout/vouchers/validate — backend là nơi duy nhất kiểm tra
 * và tính giảm giá (BR-013). Quy tắc cộng dồn nhiều voucher là TBD-11.
 */
export async function mockApplyVoucher(
  code: string,
  subtotal: number,
  applied: AppliedVoucher[],
): Promise<{ voucher?: AppliedVoucher; error?: string }> {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return { error: "Vui lòng nhập mã giảm giá" };
  if (applied.some((v) => v.code === normalized))
    return { error: "Mã này đã được áp dụng" };

  const found = mockVouchers.find((v) => v.code === normalized);
  if (!found)
    return { error: "Mã giảm giá không hợp lệ hoặc không thể sử dụng" };
  if (subtotal < found.minimumOrderValue) {
    return {
      error: `Đơn hàng tối thiểu ${formatVND(found.minimumOrderValue)} để dùng mã này`,
    };
  }

  let discount =
    found.type === "PERCENTAGE"
      ? Math.round((subtotal * found.value) / 100)
      : found.value;
  if (found.maximumDiscount)
    discount = Math.min(discount, found.maximumDiscount);

  return {
    voucher: {
      code: found.code,
      description: found.description,
      discountAmount: Math.min(discount, subtotal),
    },
  };
}
