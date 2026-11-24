import { Link } from "react-router-dom";
import { formatVND } from "../../../utils/format";
import { PAYMENT_METHOD_LABEL, PAYMENT_STATUS_LABEL } from "../constants";
import type { Order } from "../types";

export default function OrderDetails({ order }: { order: Order }) {
  return (
    <div className="collapse show order-details">
      <div className="details-content">
        <div className="detail-section">
          <h5>Thông tin đơn hàng</h5>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Thanh toán</span>
              <span className="value">
                {PAYMENT_METHOD_LABEL[order.payment.method]} –{" "}
                {PAYMENT_STATUS_LABEL[order.payment.status]}
              </span>
            </div>
            <div className="info-item">
              <span className="label">Vận chuyển</span>
              <span className="value">{order.shippingMethodName}</span>
            </div>
            {order.customerNote && (
              <div className="info-item">
                <span className="label">Ghi chú</span>
                <span className="value">{order.customerNote}</span>
              </div>
            )}
          </div>
        </div>

        <div className="detail-section">
          <h5>Sản phẩm ({order.items.length})</h5>
          <div className="order-items">
            {order.items.map((item) => (
              <div key={item.id} className="item">
                <img
                  src={item.imageUrl}
                  alt={item.productName}
                  loading="lazy"
                />
                <div className="item-info">
                  <h6>{item.productName}</h6>
                  <div className="item-meta">
                    <span className="sku">SKU: {item.variantSku}</span>
                    <span className="qty">
                      {item.variantDescription} · SL: {item.quantity}
                    </span>
                  </div>
                  {order.status === "DELIVERED" && (
                    <Link
                      to={`/products/${item.productSlug}`}
                      className="btn-review"
                    >
                      Viết đánh giá
                    </Link>
                  )}
                </div>
                <div className="item-price">{formatVND(item.lineTotal)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="detail-section">
          <h5>Chi tiết giá</h5>
          <div className="price-breakdown">
            <div className="price-row">
              <span>Tạm tính</span>
              <span>{formatVND(order.subtotal)}</span>
            </div>
            {order.vouchers.map((v) => (
              <div key={v.code} className="price-row">
                <span>Mã {v.code}</span>
                <span>-{formatVND(v.discountAmount)}</span>
              </div>
            ))}
            <div className="price-row">
              <span>Phí vận chuyển</span>
              <span>{formatVND(order.shippingFee)}</span>
            </div>
            <div className="price-row total">
              <span>Tổng cộng</span>
              <span>{formatVND(order.totalAmount)}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h5>Địa chỉ giao hàng</h5>
          <div className="address-info">
            <p>
              {order.recipientName}
              <br />
              {order.addressLine}
              <br />
              {order.wardName}, {order.provinceName}
            </p>
            <p className="contact">{order.recipientPhone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
