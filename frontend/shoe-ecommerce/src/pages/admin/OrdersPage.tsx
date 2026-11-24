import { useState } from "react";
import { formatDateTime, formatVND } from "../../utils/format";
import {
  Badge,
  DataTable,
  Modal,
  PageHeader,
  Tabs,
} from "../../features/admin/components/ui";
import { orders } from "../../features/admin/mockData";
import {
  ORDER_TONE,
  ORDER_TRANSITIONS,
  PAYMENT_TONE,
} from "../../features/admin/constants";
import {
  ORDER_STATUS_LABEL,
  PAYMENT_METHOD_LABEL,
  PAYMENT_STATUS_LABEL,
} from "../../features/order/constants";
import type { OrderStatus, PaymentMethod } from "../../features/order/types";
import type { AdminOrder } from "../../features/admin/types";

export default function OrdersPage() {
  const [list, setList] = useState(orders);
  const [q, setQ] = useState("");
  const [st, setSt] = useState<OrderStatus | "ALL">("ALL");
  const [pm, setPm] = useState<PaymentMethod | "">("");
  const [openId, setOpenId] = useState<number | null>(null);
  const selected = list.find((o) => o.id === openId) ?? null;

  const patch = (id: number, p: Partial<AdminOrder>) =>
    setList((l) => l.map((o) => (o.id === id ? { ...o, ...p } : o)));
  const rows = list.filter(
    (o) =>
      (st === "ALL" || o.status === st) &&
      (!pm || o.paymentMethod === pm) &&
      (o.orderCode + o.customerName + o.customerEmail)
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const count = (s: OrderStatus) => list.filter((o) => o.status === s).length;

  return (
    <>
      <PageHeader
        title="Đơn hàng"
        subtitle="Tìm kiếm, xem chi tiết và cập nhật trạng thái đơn"
      />
      <Tabs
        value={st}
        onChange={setSt}
        items={[
          { value: "ALL", label: "Tất cả", count: list.length },
          ...(Object.keys(ORDER_STATUS_LABEL) as OrderStatus[]).map((s) => ({
            value: s,
            label: ORDER_STATUS_LABEL[s],
            count: count(s),
          })),
        ]}
      />
      <div className="adm-card">
        <div className="adm-toolbar">
          <input
            className="adm-in"
            placeholder="🔍 Mã đơn, tên hoặc email khách"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select
            className="adm-in"
            value={pm}
            onChange={(e) => setPm(e.target.value as PaymentMethod | "")}
          >
            <option value="">Mọi hình thức thanh toán</option>
            <option value="VNPAY">VNPay</option>
            <option value="COD">COD</option>
          </select>
        </div>
        <DataTable
          rows={rows}
          rowKey={(o) => o.id}
          columns={[
            { header: "Mã đơn", cell: (o) => <b>{o.orderCode}</b> },
            {
              header: "Khách hàng",
              cell: (o) => (
                <>
                  {o.customerName}
                  <div className="adm-muted">{o.customerEmail}</div>
                </>
              ),
            },
            { header: "Ngày đặt", cell: (o) => formatDateTime(o.createdAt) },
            {
              header: "Tổng tiền",
              cell: (o) => <b>{formatVND(o.totalAmount)}</b>,
            },
            {
              header: "Thanh toán",
              cell: (o) => (
                <>
                  <div>{o.paymentMethod === "COD" ? "COD" : "VNPay"}</div>
                  <Badge tone={PAYMENT_TONE[o.paymentStatus]}>
                    {PAYMENT_STATUS_LABEL[o.paymentStatus]}
                  </Badge>
                </>
              ),
            },
            {
              header: "Trạng thái",
              cell: (o) => (
                <Badge tone={ORDER_TONE[o.status]}>
                  {ORDER_STATUS_LABEL[o.status]}
                </Badge>
              ),
            },
            {
              header: "",
              className: "r",
              cell: (o) => (
                <button
                  className="adm-btn soft sm"
                  onClick={() => setOpenId(o.id)}
                >
                  Chi tiết
                </button>
              ),
            },
          ]}
        />
      </div>
      {selected && (
        <OrderDetail
          key={selected.id}
          order={selected}
          onPatch={(p) => patch(selected.id, p)}
          onClose={() => setOpenId(null)}
        />
      )}
    </>
  );
}

function OrderDetail({
  order,
  onPatch,
  onClose,
}: {
  order: AdminOrder;
  onPatch: (p: Partial<AdminOrder>) => void;
  onClose: () => void;
}) {
  const [cancelling, setCancelling] = useState(false);
  const [reason, setReason] = useState("");
  const allowed = ORDER_TRANSITIONS[order.status];
  const next = allowed.filter((s) => s !== "CANCELLED");
  const canCancel = allowed.includes("CANCELLED");
  const needCollect =
    order.paymentMethod === "COD" &&
    order.status === "DELIVERED" &&
    order.paymentStatus === "PENDING_COLLECTION";

  return (
    <Modal wide title={`Đơn ${order.orderCode}`} onClose={onClose}>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <Badge tone={ORDER_TONE[order.status]}>
          {ORDER_STATUS_LABEL[order.status]}
        </Badge>
        <Badge tone={PAYMENT_TONE[order.paymentStatus]}>
          {PAYMENT_METHOD_LABEL[order.paymentMethod]} ·{" "}
          {PAYMENT_STATUS_LABEL[order.paymentStatus]}
        </Badge>
        <span className="adm-muted">{formatDateTime(order.createdAt)}</span>
      </div>

      <div
        className="adm-grid"
        style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}
      >
        <div className="adm-card">
          <h3>Người nhận</h3>
          <b>{order.recipientName}</b>
          <div>{order.recipientPhone}</div>
          <div className="adm-muted">{order.address}</div>
          <div className="mt-2">Vận chuyển: {order.shippingMethodName}</div>
        </div>
        <div className="adm-card">
          <h3>Khách đặt hàng</h3>
          <b>{order.customerName}</b>
          <div className="adm-muted">{order.customerEmail}</div>
        </div>
      </div>

      <table className="adm-table">
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th>Đơn giá</th>
            <th>SL</th>
            <th className="r">Thành tiền</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((it, i) => (
            <tr key={i}>
              <td>
                <b>{it.name}</b>
                <div className="adm-muted">
                  {it.sku} · {it.variant}
                </div>
              </td>
              <td>{formatVND(it.unitPrice)}</td>
              <td>{it.quantity}</td>
              <td className="r">{formatVND(it.unitPrice * it.quantity)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 ms-auto" style={{ maxWidth: 300 }}>
        {[
          ["Tạm tính", order.subtotal],
          ["Giảm giá", -order.discountAmount],
          ["Phí vận chuyển", order.shippingFee],
        ].map(([l, v]) => (
          <div key={l as string} className="d-flex justify-content-between">
            <span className="adm-muted">{l}</span>
            <span>{formatVND(v as number)}</span>
          </div>
        ))}
        <div className="d-flex justify-content-between mt-1">
          <b>Tổng cộng</b>
          <b style={{ color: "var(--p)" }}>{formatVND(order.totalAmount)}</b>
        </div>
      </div>

      {order.cancellationReason && (
        <div className="adm-note mt-3">
          Lý do hủy: {order.cancellationReason}
        </div>
      )}

      <div className="mt-4 d-flex flex-wrap gap-2 align-items-center">
        {next.map((s) => (
          <button
            key={s}
            className="adm-btn"
            onClick={() => onPatch({ status: s })}
          >
            <i className="bi bi-arrow-right-circle-fill" />
            {ORDER_STATUS_LABEL[s]}
          </button>
        ))}
        {needCollect && (
          <button
            className="adm-btn green"
            onClick={() => onPatch({ paymentStatus: "COLLECTED" })}
          >
            <i className="bi bi-cash-stack" />
            Xác nhận đã thu tiền COD
          </button>
        )}
        {canCancel && !cancelling && (
          <button
            className="adm-btn danger"
            onClick={() => setCancelling(true)}
          >
            Hủy đơn
          </button>
        )}
        {allowed.length === 0 && (
          <span className="adm-muted">
            Đơn ở trạng thái cuối, không thể đổi.
          </span>
        )}
      </div>

      {cancelling && (
        <div className="mt-3">
          <textarea
            className="adm-in"
            rows={2}
            placeholder="Lý do hủy đơn (bắt buộc)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          <div className="d-flex gap-2 mt-2">
            <button
              className="adm-btn danger"
              disabled={!reason.trim()}
              onClick={() => {
                onPatch({
                  status: "CANCELLED",
                  cancellationReason: reason.trim(),
                });
                setCancelling(false);
              }}
            >
              Xác nhận hủy
            </button>
            <button
              className="adm-btn soft"
              onClick={() => setCancelling(false)}
            >
              Quay lại
            </button>
          </div>
          <div className="adm-note mt-2">
            Hoàn tiền & hoàn kho khi hủy: TBD (BR-024). Backend sẽ xử lý trong
            cùng transaction khi chốt nghiệp vụ.
          </div>
        </div>
      )}
    </Modal>
  );
}
