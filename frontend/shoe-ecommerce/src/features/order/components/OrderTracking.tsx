import { formatDateTime } from "../../../utils/format";
import type { Order, OrderStatus } from "../types";

const steps: {
  status: OrderStatus;
  title: string;
  icon: string;
  date: (o: Order) => string | null;
}[] = [
  {
    status: "PENDING",
    title: "Đã đặt hàng",
    icon: "bi-bag-check",
    date: (o) => o.createdAt,
  },
  {
    status: "CONFIRMED",
    title: "Đã xác nhận",
    icon: "bi-check-circle",
    date: (o) => o.confirmedAt,
  },
  {
    status: "PROCESSING",
    title: "Đang xử lý",
    icon: "bi-box-seam",
    date: () => null,
  },
  {
    status: "SHIPPED",
    title: "Đang giao hàng",
    icon: "bi-truck",
    date: (o) => o.shippedAt,
  },
  {
    status: "DELIVERED",
    title: "Đã giao hàng",
    icon: "bi-house-door",
    date: (o) => o.deliveredAt,
  },
];

export default function OrderTracking({ order }: { order: Order }) {
  if (order.status === "CANCELLED") {
    return (
      <div className="tracking-info collapse show">
        <p className="mb-1">
          <strong>Đơn hàng đã bị hủy</strong>
          {order.cancelledAt && ` lúc ${formatDateTime(order.cancelledAt)}`}
        </p>
        {order.cancellationReason && (
          <p className="mb-0 text-muted">Lý do: {order.cancellationReason}</p>
        )}
      </div>
    );
  }

  const current = steps.findIndex((s) => s.status === order.status);

  return (
    <div className="collapse show tracking-info">
      <div className="tracking-timeline">
        {steps.map((step, idx) => {
          const done = idx < current || order.status === "DELIVERED";
          const active = idx === current && !done;
          const date = step.date(order);
          return (
            <div
              key={step.status}
              className={`timeline-item ${done ? "completed" : ""} ${active ? "active" : ""}`}
            >
              <div className="timeline-icon">
                <i
                  className={`bi ${done ? "bi-check-circle-fill" : step.icon}`}
                />
              </div>
              <div className="timeline-content">
                <h5>{step.title}</h5>
                {date && (
                  <span className="timeline-date">{formatDateTime(date)}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
