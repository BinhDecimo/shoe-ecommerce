import { useState } from "react";
import { formatDate, formatVND } from "../../utils/format";
import {
  Badge,
  ConfirmModal,
  DataTable,
  PageHeader,
  Tabs,
} from "../../features/admin/components/ui";
import { customers } from "../../features/admin/mockData";
import type { AdminCustomer } from "../../features/admin/types";

export default function CustomersPage() {
  const [list, setList] = useState(customers);
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"ALL" | "ACTIVE" | "LOCKED">("ALL");
  const [target, setTarget] = useState<AdminCustomer | null>(null);

  const rows = list.filter(
    (c) =>
      (tab === "ALL" || c.status === tab) &&
      (c.fullName + c.email + c.phone)
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const flip = (c: AdminCustomer) =>
    setList((l) =>
      l.map((x) =>
        x.id === c.id
          ? { ...x, status: x.status === "ACTIVE" ? "LOCKED" : "ACTIVE" }
          : x,
      ),
    );

  return (
    <>
      <PageHeader
        title="Khách hàng"
        subtitle="Danh sách tài khoản khách hàng và khóa / mở khóa"
      />
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "ALL", label: "Tất cả", count: list.length },
          {
            value: "ACTIVE",
            label: "Hoạt động",
            count: list.filter((c) => c.status === "ACTIVE").length,
          },
          {
            value: "LOCKED",
            label: "Đã khóa",
            count: list.filter((c) => c.status === "LOCKED").length,
          },
        ]}
      />
      <div className="adm-card">
        <div className="adm-toolbar">
          <input
            className="adm-in"
            placeholder="🔍 Tên, email hoặc SĐT"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <DataTable
          rows={rows}
          rowKey={(c) => c.id}
          columns={[
            {
              header: "Khách hàng",
              cell: (c) => (
                <div className="d-flex align-items-center gap-2">
                  <div className="adm-avatar">{c.fullName.slice(-1)}</div>
                  <div>
                    <b>{c.fullName}</b>
                    <div className="adm-muted">{c.email}</div>
                  </div>
                </div>
              ),
            },
            { header: "SĐT", cell: (c) => c.phone },
            { header: "Đơn hàng", cell: (c) => c.orderCount },
            { header: "Tổng chi tiêu", cell: (c) => formatVND(c.totalSpent) },
            { header: "Tham gia", cell: (c) => formatDate(c.createdAt) },
            {
              header: "Trạng thái",
              cell: (c) => (
                <Badge tone={c.status === "ACTIVE" ? "green" : "red"}>
                  {c.status === "ACTIVE" ? "Hoạt động" : "Đã khóa"}
                </Badge>
              ),
            },
            {
              header: "",
              className: "r",
              cell: (c) => (
                <button
                  className={`adm-btn sm ${c.status === "ACTIVE" ? "danger" : "green"}`}
                  onClick={() => setTarget(c)}
                >
                  <i
                    className={`bi ${c.status === "ACTIVE" ? "bi-lock-fill" : "bi-unlock-fill"}`}
                  />
                  {c.status === "ACTIVE" ? "Khóa" : "Mở khóa"}
                </button>
              ),
            },
          ]}
        />
      </div>
      {target && (
        <ConfirmModal
          danger={target.status === "ACTIVE"}
          title={
            target.status === "ACTIVE" ? "Khóa tài khoản" : "Mở khóa tài khoản"
          }
          confirmLabel={target.status === "ACTIVE" ? "Khóa" : "Mở khóa"}
          message={
            <>
              {target.status === "ACTIVE" ? "Khóa" : "Mở khóa"} tài khoản{" "}
              <b>{target.fullName}</b>?{" "}
              {target.status === "ACTIVE" &&
                "Tài khoản bị khóa sẽ không đăng nhập được (BR-025). Ảnh hưởng tới phiên đang đăng nhập: TBD."}
            </>
          }
          onConfirm={() => flip(target)}
          onClose={() => setTarget(null)}
        />
      )}
    </>
  );
}
