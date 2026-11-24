export type ShippingMethodCode = "STANDARD" | "EXPRESS" | "SAME_DAY"; // shipping_methods.code
export type PaymentMethodCode = "VNPAY" | "COD";

export interface ShippingOption {
  code: ShippingMethodCode;
  name: string;
  description: string | null;
  fee: number; // backend tính theo địa chỉ + phương thức (UC-017)
}

export interface AppliedVoucher {
  code: string;
  description: string;
  discountAmount: number;
}
