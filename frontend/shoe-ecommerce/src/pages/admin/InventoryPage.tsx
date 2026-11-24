import { useState } from "react";
import { formatDateTime } from "../../utils/format";
import {
  Badge,
  DataTable,
  Field,
  Modal,
  PageHeader,
  Tabs,
} from "../../features/admin/components/ui";
import { inventoryRows, stockTxs } from "../../features/admin/mockData";
import { LOW_STOCK_THRESHOLD } from "../../features/admin/constants";
import type { InventoryRow, StockTx } from "../../features/admin/types";

type Dialog = { mode: "adjust" | "import"; row: InventoryRow } | null;

export default function InventoryPage() {
  const [rows, setRows] = useState(inventoryRows);
  const [txs, setTxs] = useState(stockTxs);
  const [tab, setTab] = useState<"stock" | "history">("stock");
  const [q, setQ] = useState("");
  const [onlyLow, setOnlyLow] = useState(false);
  const [dialog, setDialog] = useState<Dialog>(null);

  const avail = (r: InventoryRow) => r.onHand - r.reserved;
  const shown = rows.filter(
    (r) =>
      (r.sku + r.productName).toLowerCase().includes(q.trim().toLowerCase()) &&
      (!onlyLow || avail(r) <= LOW_STOCK_THRESHOLD),
  );

  const apply = (
    row: InventoryRow,
    newOnHand: number,
    tx: Omit<StockTx, "id" | "createdAt" | "createdBy" | "sku">,
  ) => {
    setRows((l) =>
      l.map((r) =>
        r.variantId === row.variantId ? { ...r, onHand: newOnHand } : r,
      ),
    );
    setTxs((l) => [
      {
        ...tx,
        id: Date.now(),
        sku: row.sku,
        createdBy: "Admin",
        createdAt: new Date().toISOString(),
      },
      ...l,
    ]); // FR-019: luôn ghi lại lịch sử
    setDialog(null);
  };

  return (
    <>
      <PageHeader
        title="Tồn kho"
        subtitle="Điều chỉnh và nhập kho theo từng biến thể"
      />
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "stock", label: "Tồn kho" },
          { value: "history", label: "Lịch sử", count: txs.length },
        ]}
      />
      <div className="adm-card">
        {tab === "stock" ? (
          <>
            <div className="adm-toolbar">
              <input
                className="adm-in"
                placeholder="🔍 SKU hoặc tên sản phẩm"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
              <label className="d-flex align-items-center gap-2">
                <input
                  type="checkbox"
                  checked={onlyLow}
                  onChange={(e) => setOnlyLow(e.target.checked)}
                />
                Chỉ hiện hàng sắp hết (≤ {LOW_STOCK_THRESHOLD})
              </label>
            </div>
            <DataTable
              rows={shown}
              rowKey={(r) => r.variantId}
              pageSize={10}
              columns={[
                { header: "SKU", cell: (r) => <b>{r.sku}</b> },
                {
                  header: "Sản phẩm",
                  cell: (r) => (
                    <>
                      {r.productName}
                      <div className="adm-muted">
                        {r.colorName} / {r.sizeName}
                      </div>
                    </>
                  ),
                },
                { header: "Tồn vật lý", cell: (r) => r.onHand },
                { header: "Đang giữ", cell: (r) => r.reserved },
                {
                  header: "Khả dụng",
                  cell: (r) => (
                    <Badge
                      tone={
                        avail(r) <= 0
                          ? "red"
                          : avail(r) <= LOW_STOCK_THRESHOLD
                            ? "amber"
                            : "green"
                      }
                    >
                      {avail(r)}
                    </Badge>
                  ),
                },
                {
                  header: "",
                  className: "r",
                  cell: (r) => (
                    <div className="adm-actions">
                      <button
                        className="adm-btn green sm"
                        onClick={() => setDialog({ mode: "import", row: r })}
                      >
                        <i className="bi bi-box-arrow-in-down" />
                        Nhập kho
                      </button>
                      <button
                        className="adm-btn soft sm"
                        onClick={() => setDialog({ mode: "adjust", row: r })}
                      >
                        <i className="bi bi-sliders" />
                        Điều chỉnh
                      </button>
                    </div>
                  ),
                },
              ]}
            />
          </>
        ) : (
          <DataTable
            rows={txs}
            rowKey={(t) => t.id}
            pageSize={10}
            columns={[
              { header: "Thời gian", cell: (t) => formatDateTime(t.createdAt) },
              { header: "SKU", cell: (t) => <b>{t.sku}</b> },
              {
                header: "Loại",
                cell: (t) => (
                  <Badge tone={t.type === "STOCK_IN" ? "green" : "violet"}>
                    {t.type === "STOCK_IN" ? "Nhập kho" : "Điều chỉnh"}
                  </Badge>
                ),
              },
              {
                header: "Thay đổi",
                cell: (t) => (
                  <b
                    style={{
                      color: t.quantityChange >= 0 ? "#047857" : "#be123c",
                    }}
                  >
                    {t.quantityChange > 0 ? "+" : ""}
                    {t.quantityChange}
                  </b>
                ),
              },
              {
                header: "Lý do / Tham chiếu",
                cell: (t) => (
                  <>
                    {t.reason}
                    {t.referenceCode && (
                      <span className="adm-muted"> · {t.referenceCode}</span>
                    )}
                  </>
                ),
              },
              { header: "Người thực hiện", cell: (t) => t.createdBy },
            ]}
          />
        )}
      </div>
      {dialog && (
        <StockDialog
          dialog={dialog}
          onApply={apply}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  );
}

function StockDialog({
  dialog,
  onApply,
  onClose,
}: {
  dialog: NonNullable<Dialog>;
  onApply: (
    row: InventoryRow,
    newOnHand: number,
    tx: Omit<StockTx, "id" | "createdAt" | "createdBy" | "sku">,
  ) => void;
  onClose: () => void;
}) {
  const { mode, row } = dialog;
  const [value, setValue] = useState(mode === "adjust" ? row.onHand : 0);
  const [reason, setReason] = useState("");
  const [ref, setRef] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!Number.isInteger(value)) return setError("Số lượng phải là số nguyên");
    if (mode === "import") {
      if (value <= 0) return setError("Số lượng nhập phải lớn hơn 0");
      return onApply(row, row.onHand + value, {
        type: "STOCK_IN",
        quantityChange: value,
        reason: reason.trim() || "Nhập kho",
        referenceCode: ref.trim(),
      });
    }
    if (value < row.reserved)
      return setError(
        `Tồn vật lý không được nhỏ hơn số đang giữ (${row.reserved}) — BR-007`,
      );
    if (value === row.onHand) return setError("Số lượng không thay đổi");
    if (!reason.trim()) return setError("Vui lòng nhập lý do điều chỉnh");
    onApply(row, value, {
      type: "ADJUSTMENT",
      quantityChange: value - row.onHand,
      reason: reason.trim(),
      referenceCode: "",
    });
  };

  return (
    <Modal
      title={`${mode === "import" ? "Nhập kho" : "Điều chỉnh tồn"} · ${row.sku}`}
      onClose={onClose}
      footer={
        <>
          <button className="adm-btn soft" onClick={onClose}>
            Hủy
          </button>
          <button className="adm-btn" onClick={submit}>
            Lưu
          </button>
        </>
      }
    >
      <div className="adm-form">
        <Field
          label={
            mode === "import" ? "Số lượng nhập thêm *" : "Tồn vật lý mới *"
          }
          error={error}
          className="full"
        >
          <input
            type="number"
            className="adm-in"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
          />
        </Field>
        {mode === "import" && (
          <Field label="Mã tham chiếu (phiếu nhập)" className="full">
            <input
              className="adm-in"
              value={ref}
              onChange={(e) => setRef(e.target.value)}
              placeholder="PO-2026-001"
            />
          </Field>
        )}
        <Field
          label={mode === "adjust" ? "Lý do *" : "Ghi chú"}
          className="full"
        >
          <input
            className="adm-in"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </Field>
        {mode === "import" && (
          <div className="adm-note full">
            Hiện chỉ hỗ trợ nhập thủ công. Nhập từ file: TBD (SRS FR-081).
          </div>
        )}
      </div>
    </Modal>
  );
}
