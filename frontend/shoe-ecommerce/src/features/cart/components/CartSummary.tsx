import { Link } from "react-router-dom";
import { formatVND } from "../../../utils/format";

interface Props {
  subtotal: number;
  canCheckout: boolean;
}

export default function CartSummary({ subtotal, canCheckout }: Props) {
  return (
    <div className="cart-summary">
      <h4 className="summary-title">Tóm tắt đơn hàng</h4>

      <div className="summary-item">
        <span className="summary-label">Tạm tính</span>
        <span className="summary-value">{formatVND(subtotal)}</span>
      </div>

      <p className="text-muted small mb-3">
        Phí vận chuyển và mã giảm giá sẽ được tính ở bước thanh toán.
      </p>

      <div className="summary-total">
        <span className="summary-label">Tổng tạm tính</span>
        <span className="summary-value">{formatVND(subtotal)}</span>
      </div>

      <div className="checkout-button">
        <Link
          to="/checkout"
          className={`btn btn-accent w-100 ${canCheckout ? "" : "disabled"}`}
          aria-disabled={!canCheckout}
          onClick={(e) => !canCheckout && e.preventDefault()}
        >
          Tiến hành thanh toán <i className="bi bi-arrow-right" />
        </Link>
      </div>

      <div className="continue-shopping">
        <Link to="/products" className="btn btn-link w-100">
          <i className="bi bi-arrow-left" /> Tiếp tục mua sắm
        </Link>
      </div>

      <div className="payment-methods">
        <p className="payment-title">Phương thức thanh toán</p>
        <div className="payment-icons">
          <strong className="me-3">VNPay</strong>
          <i className="bi bi-cash" /> COD
        </div>
      </div>
    </div>
  );
}
