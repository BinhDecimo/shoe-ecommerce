import { useState } from "react";
import { formatDate, formatVND } from "../../../utils/format";
import {
  ORDER_STATUS_CLASS,
  ORDER_STATUS_LABEL,
  PAYMENT_STATUS_LABEL,
} from "../constants";
import type { Order } from "../types";
import OrderDetails from "./OrderDetails";
import OrderTracking from "./OrderTracking";

type Panel = "tracking" | "details" | "cancel" | null;

interface Props {
  order: Order;
  onCancel: (orderId: number, reason: string) => void;
  delay?: number;
}

export default function OrderCard({ order, onCancel, delay = 0 }: Props) {
  const [panel, setPanel] = useState<Panel>(null);
  const [reason, setReason] = useState("");
  const toggle = (p: Exclude<Panel, null>) =>
    setPanel((cur) => (cur === p ? null : p));

  const preview = order.items.slice(0, 3);
  const extra = order.items.length - preview.length;
  const totalQuantity = order.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="order-card" data-aos="fade-up" data-aos-delay={delay}>
      <div className="order-header">
        <div className="order-id">
          <span className="label">Mã đơn hàng:</span>
          <span className="value">#{order.orderCode}</span>
        </div>
        <div className="order-date">{formatDate(order.createdAt)}</div>
      </div>

      <div className="order-content">
        <div className="product-grid">
          {preview.map((item) => (
            <img
              key={item.id}
              src={item.imageUrl}
              alt={item.productName}
              loading="lazy"
            />
          ))}
          {extra > 0 && <span className="more-items">+{extra}</span>}
        </div>
        <div className="order-info">
          <div className="info-row">
            <span>Trạng thái</span>
            <span className={`status ${ORDER_STATUS_CLASS[order.status]}`}>
              {ORDER_STATUS_LABEL[order.status]}
            </span>
          </div>
          <div className="info-row">
            <span>Thanh toán</span>
            <span>{PAYMENT_STATUS_LABEL[order.payment.status]}</span>
          </div>
          <div className="info-row">
            <span>Số lượng</span>
            <span>{totalQuantity} sản phẩm</span>
          </div>
          <div className="info-row">
            <span>Tổng cộng</span>
            <span className="price">{formatVND(order.totalAmount)}</span>
          </div>
        </div>
      </div>

      <div className="order-footer">
        <button
          type="button"
          className="btn-track"
          onClick={() => toggle("tracking")}
        >
          Theo dõi đơn
        </button>
        <button
          type="button"
          className="btn-details"
          onClick={() => toggle("details")}
        >
          Xem chi tiết
        </button>
        {order.canCancel && (
          <button
            type="button"
            className="btn-details text-danger"
            onClick={() => toggle("cancel")}
          >
            Hủy đơn
          </button>
        )}
      </div>

      {panel === "tracking" && <OrderTracking order={order} />}
      {panel === "details" && <OrderDetails order={order} />}
      {panel === "cancel" && (
        <div className="p-3">
          <label className="form-label" htmlFor={`cancel-reason-${order.id}`}>
            Lý do hủy (không bắt buộc)
          </label>
          <textarea
            id={`cancel-reason-${order.id}`}
            className="form-control mb-2"
            rows={2}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          <button
            type="button"
            className="btn btn-danger btn-sm me-2"
            onClick={() => onCancel(order.id, reason.trim())}
          >
            Xác nhận hủy đơn
          </button>
          <button
            type="button"
            className="btn btn-link btn-sm"
            onClick={() => setPanel(null)}
          >
            Không hủy
          </button>
        </div>
      )}
    </div>
  );
}
