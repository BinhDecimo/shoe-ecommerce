import { formatVND } from "../../../utils/format";
import type { CartItem } from "../../cart/types";
import type { AppliedVoucher } from "../types";
import VoucherBox from "./VoucherBox";

interface Props {
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number | null;
  total: number;
  vouchers: AppliedVoucher[];
  onApplyVoucher: (code: string) => Promise<string | null>;
  onRemoveVoucher: (code: string) => void;
}

export default function OrderSummary(props: Props) {
  const {
    items,
    subtotal,
    discount,
    shippingFee,
    total,
    vouchers,
    onApplyVoucher,
    onRemoveVoucher,
  } = props;
  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="order-summary" data-aos="fade-left" data-aos-delay="200">
      <div className="order-summary-header">
        <h3>Tóm tắt đơn hàng</h3>
        <span className="item-count">{totalQuantity} sản phẩm</span>
      </div>

      <div className="order-summary-content">
        <div className="order-items">
          {items.map((item) => (
            <div key={item.id} className="order-item">
              <div className="order-item-image">
                <img
                  src={item.imageUrl}
                  alt={item.productName}
                  className="img-fluid"
                />
              </div>
              <div className="order-item-details">
                <h4>{item.productName}</h4>
                <p className="order-item-variant">
                  Màu: {item.colorName} | Size: {item.sizeName}
                </p>
                <div className="order-item-price">
                  <span className="quantity">{item.quantity} ×</span>
                  <span className="price">{formatVND(item.unitPrice)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <VoucherBox
          applied={vouchers}
          onApply={onApplyVoucher}
          onRemove={onRemoveVoucher}
        />

        <div className="order-totals">
          <div className="order-subtotal d-flex justify-content-between">
            <span>Tạm tính</span>
            <span>{formatVND(subtotal)}</span>
          </div>
          <div className="order-discount d-flex justify-content-between">
            <span>Giảm giá</span>
            <span>-{formatVND(discount)}</span>
          </div>
          <div className="order-shipping d-flex justify-content-between">
            <span>Phí vận chuyển</span>
            <span>
              {shippingFee === null
                ? "Chọn phương thức vận chuyển"
                : formatVND(shippingFee)}
            </span>
          </div>
          <div className="order-total d-flex justify-content-between">
            <span>Tổng cộng</span>
            <span>{formatVND(total)}</span>
          </div>
        </div>

        <div className="secure-checkout">
          <div className="secure-checkout-header">
            <i className="bi bi-shield-lock" />
            <span>Thanh toán an toàn</span>
          </div>
        </div>
      </div>
    </div>
  );
}
