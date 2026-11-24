import { useState } from "react";
import { formatDate, formatVND } from "../../utils/format";
import {
  Badge,
  DataTable,
  Field,
  Modal,
  PageHeader,
} from "../../features/admin/components/ui";
import { vouchers } from "../../features/admin/mockData";
import { toLocalInput } from "../../features/admin/utils";
import { TONE_HEX } from "../../features/admin/constants";
import type {
  AdminVoucher,
  DiscountType,
  Tone,
} from "../../features/admin/types";

function statusOf(v: AdminVoucher): { label: string; tone: Tone } {
  const now = Date.now();
  if (!v.isActive) return { label: "Tạm tắt", tone: "gray" };
  if (new Date(v.startAt).getTime() > now)
    return { label: "Sắp diễn ra", tone: "sky" };
  if (new Date(v.endAt).getTime() < now)
    return { label: "Hết hạn", tone: "red" };
  if (v.usageLimit !== null && v.usedCount >= v.usageLimit)
    return { label: "Hết lượt", tone: "amber" };
  return { label: "Đang chạy", tone: "green" };
}

export default function VouchersPage() {
  const [list, setList] = useState(vouchers);
  const [editing, setEditing] = useState<AdminVoucher | "new" | null>(null);
  const save = (v: AdminVoucher) => {
    setList((l) =>
      l.some((x) => x.id === v.id)
        ? l.map((x) => (x.id === v.id ? v : x))
        : [v, ...l],
    );
    setEditing(null);
  };
  const toggle = (v: AdminVoucher) =>
    setList((l) =>
      l.map((x) => (x.id === v.id ? { ...x, isActive: !x.isActive } : x)),
    );

  return (
    <>
      <PageHeader
        title="Voucher"
        subtitle="Mã giảm giá và điều kiện áp dụng"
        action={
          <button className="adm-btn" onClick={() => setEditing("new")}>
            <i className="bi bi-plus-lg" />
            Tạo voucher
          </button>
        }
      />
      <div className="adm-card">
        <DataTable
          rows={list}
          rowKey={(v) => v.id}
          columns={[
            {
              header: "Mã",
              cell: (v) => (
                <>
                  <b>{v.code}</b>
                  <div className="adm-muted">{v.description}</div>
                </>
              ),
            },
            {
              header: "Giảm",
              cell: (v) => (
                <Badge tone="pink">
                  {v.discountType === "PERCENTAGE"
                    ? `${v.discountValue}%`
                    : formatVND(v.discountValue)}
                </Badge>
              ),
            },
            {
              header: "Điều kiện",
              cell: (v) => (
                <>
                  Tối thiểu {formatVND(v.minimumOrderValue)}
                  {v.maximumDiscount !== null && (
                    <div className="adm-muted">
                      Tối đa {formatVND(v.maximumDiscount)}
                    </div>
                  )}
                </>
              ),
            },
            {
              header: "Đã dùng",
              cell: (v) =>
                v.usageLimit === null ? (
                  <>{v.usedCount} / ∞</>
                ) : (
                  <div style={{ minWidth: 100 }}>
                    {v.usedCount} / {v.usageLimit}
                    <div className="adm-prog">
                      <i
                        style={{
                          width: `${Math.min(100, (v.usedCount / v.usageLimit) * 100)}%`,
                          background: TONE_HEX.violet,
                        }}
                      />
                    </div>
                  </div>
                ),
            },
            {
              header: "Hiệu lực",
              cell: (v) => (
                <>
                  {formatDate(v.startAt)} → {formatDate(v.endAt)}
                </>
              ),
            },
            {
              header: "Trạng thái",
              cell: (v) => {
                const s = statusOf(v);
                return <Badge tone={s.tone}>{s.label}</Badge>;
              },
            },
            {
              header: "",
              className: "r",
              cell: (v) => (
                <div className="adm-actions">
                  <button
                    className="adm-btn soft sm"
                    onClick={() => setEditing(v)}
                  >
                    Sửa
                  </button>
                  <button
                    className={`adm-btn sm ${v.isActive ? "danger" : "green"}`}
                    onClick={() => toggle(v)}
                  >
                    {v.isActive ? "Tắt" : "Bật"}
                  </button>
                </div>
              ),
            },
          ]}
        />
      </div>
      {editing && (
        <VoucherForm
          voucher={editing === "new" ? null : editing}
          all={list}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}

function VoucherForm({
  voucher,
  all,
  onSave,
  onClose,
}: {
  voucher: AdminVoucher | null;
  all: AdminVoucher[];
  onSave: (v: AdminVoucher) => void;
  onClose: () => void;
}) {
  const [f, setF] = useState({
    code: voucher?.code ?? "",
    description: voucher?.description ?? "",
    discountType: (voucher?.discountType ?? "PERCENTAGE") as DiscountType,
    discountValue: voucher?.discountValue ?? 0,
    minimumOrderValue: voucher?.minimumOrderValue ?? 0,
    maximumDiscount: voucher?.maximumDiscount ?? (null as number | null),
    usageLimit: voucher?.usageLimit ?? (null as number | null),
    startAt: toLocalInput(voucher?.startAt ?? new Date().toISOString()),
    endAt: toLocalInput(
      voucher?.endAt ?? new Date(Date.now() + 30 * 864e5).toISOString(),
    ),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) =>
    setF((s) => ({ ...s, [k]: v }));
  const numOrNull = (s: string) => (s === "" ? null : Number(s));

  const submit = () => {
    const e: Record<string, string> = {};
    const code = f.code.trim().toUpperCase();
    if (!/^[A-Z0-9_-]{3,50}$/.test(code))
      e.code = "Mã 3–50 ký tự: chữ hoa, số, - hoặc _";
    else if (all.some((x) => x.id !== voucher?.id && x.code === code))
      e.code = "Mã voucher đã tồn tại";
    if (!(f.discountValue > 0)) e.discountValue = "Giá trị giảm phải lớn hơn 0";
    if (f.discountType === "PERCENTAGE" && f.discountValue > 100)
      e.discountValue = "Phần trăm tối đa là 100";
    if (f.usageLimit !== null && f.usageLimit < (voucher?.usedCount ?? 0))
      e.usageLimit = "Không được nhỏ hơn số lượt đã dùng";
    if (new Date(f.endAt) <= new Date(f.startAt))
      e.endAt = "Ngày kết thúc phải sau ngày bắt đầu";
    setErrors(e);
    if (Object.keys(e).length) return;
    onSave({
      id: voucher?.id ?? Date.now(),
      usedCount: voucher?.usedCount ?? 0,
      isActive: voucher?.isActive ?? true,
      ...f,
      code,
      startAt: new Date(f.startAt).toISOString(),
      endAt: new Date(f.endAt).toISOString(),
      maximumDiscount:
        f.discountType === "PERCENTAGE" ? f.maximumDiscount : null,
    });
  };

  return (
    <Modal
      wide
      title={voucher ? `Sửa voucher ${voucher.code}` : "Tạo voucher"}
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
        <Field label="Mã voucher *" error={errors.code}>
          <input
            className="adm-in"
            value={f.code}
            onChange={(e) => set("code", e.target.value)}
          />
        </Field>
        <Field label="Mô tả">
          <input
            className="adm-in"
            value={f.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </Field>
        <Field label="Loại giảm giá">
          <select
            className="adm-in"
            value={f.discountType}
            onChange={(e) =>
              set("discountType", e.target.value as DiscountType)
            }
          >
            <option value="PERCENTAGE">Phần trăm (%)</option>
            <option value="FIXED_AMOUNT">Số tiền cố định (VNĐ)</option>
          </select>
        </Field>
        <Field label="Giá trị giảm *" error={errors.discountValue}>
          <input
            type="number"
            className="adm-in"
            value={f.discountValue || ""}
            onChange={(e) => set("discountValue", Number(e.target.value))}
          />
        </Field>
        <Field label="Đơn tối thiểu (VNĐ)">
          <input
            type="number"
            min={0}
            className="adm-in"
            value={f.minimumOrderValue}
            onChange={(e) => set("minimumOrderValue", Number(e.target.value))}
          />
        </Field>
        <Field label="Giảm tối đa (chỉ với %)">
          <input
            type="number"
            min={0}
            disabled={f.discountType !== "PERCENTAGE"}
            className="adm-in"
            placeholder="Không giới hạn"
            value={f.maximumDiscount ?? ""}
            onChange={(e) => set("maximumDiscount", numOrNull(e.target.value))}
          />
        </Field>
        <Field label="Giới hạn lượt dùng" error={errors.usageLimit}>
          <input
            type="number"
            min={0}
            className="adm-in"
            placeholder="Không giới hạn"
            value={f.usageLimit ?? ""}
            onChange={(e) => set("usageLimit", numOrNull(e.target.value))}
          />
        </Field>
        <div />
        <Field label="Bắt đầu">
          <input
            type="datetime-local"
            className="adm-in"
            value={f.startAt}
            onChange={(e) => set("startAt", e.target.value)}
          />
        </Field>
        <Field label="Kết thúc" error={errors.endAt}>
          <input
            type="datetime-local"
            className="adm-in"
            value={f.endAt}
            onChange={(e) => set("endAt", e.target.value)}
          />
        </Field>
        <div className="adm-note full">
          Giới hạn theo từng khách, cộng dồn nhiều voucher, áp dụng cho phí
          ship: TBD (BR-012, FR-037) nên chưa có trường nhập.
        </div>
      </div>
    </Modal>
  );
}
