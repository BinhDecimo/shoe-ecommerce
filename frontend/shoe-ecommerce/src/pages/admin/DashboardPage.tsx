import { useState } from "react";
import { Link } from "react-router-dom";
import { formatVND, formatDateTime } from "../../utils/format";
import {
  Badge,
  DataTable,
  PageHeader,
  StatCard,
} from "../../features/admin/components/ui";
import {
  customers,
  inventoryRows,
  orders,
  products,
} from "../../features/admin/mockData";
import {
  LOW_STOCK_THRESHOLD,
  ORDER_TONE,
  TONE_HEX,
} from "../../features/admin/constants";
import { ORDER_STATUS_LABEL } from "../../features/order/constants";
import type { OrderStatus } from "../../features/order/types";

const STATUSES = Object.keys(ORDER_STATUS_LABEL) as OrderStatus[];

export default function DashboardPage() {
  const [range, setRange] = useState(7);
  const days = Array.from({ length: range }, (_, i) => {
    const d = new Date(Date.now() - (range - 1 - i) * 864e5);
    return {
      label: `${d.getDate()}/${d.getMonth() + 1}`,
      value: (((i * 37) % 60) + 30) * 100000,
    };
  });
  const max = Math.max(...days.map((d) => d.value));
  const revenue = days.reduce((s, d) => s + d.value, 0);
  const lowStock = inventoryRows
    .filter((r) => r.onHand - r.reserved <= LOW_STOCK_THRESHOLD)
    .slice(0, 5);

  return (
    <>
      <PageHeader
        title="Tổng quan"
        subtitle="Số liệu hoạt động của cửa hàng"
        action={
          <select
            className="adm-in"
            style={{ width: "auto" }}
            value={range}
            onChange={(e) => setRange(Number(e.target.value))}
          >
            {[7, 14, 30].map((d) => (
              <option key={d} value={d}>
                {d} ngày qua
              </option>
            ))}
          </select>
        }
      />

      <div className="adm-grid stats">
        <StatCard
          icon="bi-cash-coin"
          tone="green"
          label={`Doanh thu ${range} ngày`}
          value={formatVND(revenue)}
        />
        <StatCard
          icon="bi-bag-check-fill"
          tone="violet"
          label="Đơn hàng"
          value={orders.length}
        />
        <StatCard
          icon="bi-people-fill"
          tone="pink"
          label="Khách hàng"
          value={customers.length}
        />
        <StatCard
          icon="bi-box-seam-fill"
          tone="amber"
          label="Sản phẩm"
          value={products.length}
        />
      </div>

      <div className="adm-grid two">
        <div className="adm-card">
          <h3>Doanh thu theo ngày</h3>
          <div className="adm-bars">
            {days.map((d, i) => (
              <div
                className="adm-bar"
                key={i}
                title={`${d.label}: ${formatVND(d.value)}`}
              >
                <i style={{ height: `${(d.value / max) * 85}%` }} />
                <span>{range <= 14 || i % 3 === 0 ? d.label : ""}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="adm-card">
          <h3>Trạng thái đơn hàng</h3>
          <ul className="adm-list">
            {STATUSES.map((s) => {
              const n = orders.filter((o) => o.status === s).length;
              return (
                <li key={s}>
                  <div className="grow">
                    <div className="d-flex justify-content-between mb-1">
                      <span>{ORDER_STATUS_LABEL[s]}</span>
                      <b>{n}</b>
                    </div>
                    <div className="adm-prog">
                      <i
                        style={{
                          width: `${(n / orders.length) * 100}%`,
                          background: TONE_HEX[ORDER_TONE[s]],
                        }}
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="adm-grid two">
        <div className="adm-card">
          <div className="d-flex justify-content-between">
            <h3>Đơn hàng gần đây</h3>
            <Link to="/admin/orders" className="adm-muted">
              Xem tất cả →
            </Link>
          </div>
          <DataTable
            pageSize={5}
            rows={orders.slice(0, 5)}
            rowKey={(o) => o.id}
            columns={[
              { header: "Mã đơn", cell: (o) => <b>{o.orderCode}</b> },
              { header: "Khách", cell: (o) => o.customerName },
              { header: "Ngày", cell: (o) => formatDateTime(o.createdAt) },
              { header: "Tổng", cell: (o) => formatVND(o.totalAmount) },
              {
                header: "Trạng thái",
                cell: (o) => (
                  <Badge tone={ORDER_TONE[o.status]}>
                    {ORDER_STATUS_LABEL[o.status]}
                  </Badge>
                ),
              },
            ]}
          />
        </div>
        <div className="adm-card">
          <h3>⚠️ Sắp hết hàng</h3>
          <ul className="adm-list">
            {lowStock.map((r) => (
              <li key={r.variantId}>
                <div className="grow">
                  <b>{r.sku}</b>
                  <div className="adm-muted">{r.productName}</div>
                </div>
                <Badge tone={r.onHand - r.reserved <= 0 ? "red" : "amber"}>
                  Còn {r.onHand - r.reserved}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
