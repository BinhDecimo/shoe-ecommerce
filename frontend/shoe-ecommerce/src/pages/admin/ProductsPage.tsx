import { useState } from "react";
import { formatVND } from "../../utils/format";
import {
  Badge,
  DataTable,
  Field,
  Modal,
  PageHeader,
} from "../../features/admin/components/ui";
import {
  BRAND_NAMES,
  CATEGORY_NAMES,
  COLOR_NAMES,
  SIZE_NAMES,
  makeVariants,
  products,
} from "../../features/admin/mockData";
import { IMG_TYPES, MAX_IMG_MB } from "../../features/admin/constants";
import { slugify } from "../../features/admin/utils";
import type {
  AdminProduct,
  AdminVariant,
  ProductStatus,
  Tone,
} from "../../features/admin/types";

const STATUS_META: Record<ProductStatus, { label: string; tone: Tone }> = {
  DRAFT: { label: "Nháp", tone: "gray" },
  ACTIVE: { label: "Đang bán", tone: "green" },
  INACTIVE: { label: "Ngừng bán", tone: "amber" },
};

export default function ProductsPage() {
  const [list, setList] = useState(products);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<ProductStatus | "">("");
  const [editing, setEditing] = useState<AdminProduct | "new" | null>(null);

  const rows = list.filter(
    (p) =>
      (!status || p.status === status) &&
      p.name.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const save = (p: AdminProduct) => {
    setList((l) =>
      l.some((x) => x.id === p.id)
        ? l.map((x) => (x.id === p.id ? p : x))
        : [p, ...l],
    );
    setEditing(null);
  };
  // FR-014: chỉ ngừng bán (deactivate), không xóa cứng
  const toggle = (p: AdminProduct) =>
    setList((l) =>
      l.map((x) =>
        x.id === p.id
          ? { ...x, status: x.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" }
          : x,
      ),
    );

  return (
    <>
      <PageHeader
        title="Sản phẩm"
        subtitle="Quản lý sản phẩm, biến thể (size) và hình ảnh"
        action={
          <button className="adm-btn" onClick={() => setEditing("new")}>
            <i className="bi bi-plus-lg" />
            Thêm sản phẩm
          </button>
        }
      />
      <div className="adm-card">
        <div className="adm-toolbar">
          <input
            className="adm-in"
            placeholder="🔍 Tìm theo tên..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select
            className="adm-in"
            value={status}
            onChange={(e) => setStatus(e.target.value as ProductStatus | "")}
          >
            <option value="">Tất cả trạng thái</option>
            {Object.entries(STATUS_META).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </div>
        <DataTable
          rows={rows}
          rowKey={(p) => p.id}
          columns={[
            {
              header: "Sản phẩm",
              cell: (p) => (
                <div className="d-flex align-items-center gap-3">
                  <img className="adm-thumb" src={p.image} alt="" />
                  <div>
                    <b>{p.name}</b>
                    <div className="adm-muted">
                      {p.brandName} · {p.categoryName}
                    </div>
                  </div>
                </div>
              ),
            },
            { header: "Giá gốc", cell: (p) => formatVND(p.basePrice) },
            { header: "Biến thể", cell: (p) => p.variantCount },
            {
              header: "Tồn",
              cell: (p) => (
                <Badge
                  tone={
                    p.stock === 0 ? "red" : p.stock <= 5 ? "amber" : "green"
                  }
                >
                  {p.stock}
                </Badge>
              ),
            },
            {
              header: "Trạng thái",
              cell: (p) => (
                <Badge tone={STATUS_META[p.status].tone}>
                  {STATUS_META[p.status].label}
                </Badge>
              ),
            },
            {
              header: "",
              className: "r",
              cell: (p) => (
                <div className="adm-actions">
                  <button
                    className="adm-btn soft sm"
                    onClick={() => setEditing(p)}
                  >
                    <i className="bi bi-pencil-fill" />
                    Sửa
                  </button>
                  <button
                    className={`adm-btn sm ${p.status === "ACTIVE" ? "danger" : "green"}`}
                    onClick={() => toggle(p)}
                  >
                    {p.status === "ACTIVE" ? "Ngừng bán" : "Mở bán"}
                  </button>
                </div>
              ),
            },
          ]}
        />
      </div>
      {editing && (
        <ProductForm
          product={editing === "new" ? null : editing}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}

function ProductForm({
  product,
  onSave,
  onClose,
}: {
  product: AdminProduct | null;
  onSave: (p: AdminProduct) => void;
  onClose: () => void;
}) {
  const [f, setF] = useState({
    name: product?.name ?? "",
    brandName: product?.brandName ?? BRAND_NAMES[0],
    categoryName: product?.categoryName ?? CATEGORY_NAMES[0],
    basePrice: product?.basePrice ?? 0,
    status: (product?.status ?? "DRAFT") as ProductStatus,
    description: product?.description ?? "",
  });
  const [variants, setVariants] = useState<AdminVariant[]>(
    product ? makeVariants(product) : [],
  );
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) =>
    setF((s) => ({ ...s, [k]: v }));
  const upd = (i: number, p: Partial<AdminVariant>) =>
    setVariants((l) => l.map((v, k) => (k === i ? { ...v, ...p } : v)));

  const onFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    const bad = picked.find(
      (x) => !IMG_TYPES.includes(x.type) || x.size > MAX_IMG_MB * 1024 * 1024,
    );
    setErrors((s) => ({
      ...s,
      images: bad
        ? `"${bad.name}" không hợp lệ (chỉ JPG/PNG/WebP, tối đa ${MAX_IMG_MB}MB)`
        : "",
    }));
    if (!bad) setFiles((s) => [...s, ...picked]);
    e.target.value = "";
  };

  const submit = () => {
    const err: Record<string, string> = {};
    if (!f.name.trim()) err.name = "Vui lòng nhập tên sản phẩm";
    if (!(f.basePrice > 0)) err.basePrice = "Giá phải lớn hơn 0";
    if (f.status === "ACTIVE" && variants.length === 0)
      err.variants = "Sản phẩm đang bán cần ít nhất 1 biến thể";
    const keys = variants.map((v) => `${v.sizeName}|${v.colorName}`);
    if (new Set(keys).size !== keys.length)
      err.variants = "Có biến thể trùng size + màu";
    const skus = variants.map((v) => v.sku.trim());
    if (skus.some((s) => !s) || new Set(skus).size !== skus.length)
      err.variants = "SKU không được để trống hoặc trùng nhau";
    setErrors(err);
    if (Object.keys(err).length) return;
    onSave({
      id: product?.id ?? Date.now(),
      slug: product?.slug ?? slugify(f.name),
      image: product?.image ?? "/assets/img/product/product-1.webp",
      stock: product?.stock ?? 0,
      createdAt: product?.createdAt ?? new Date().toISOString(),
      ...f,
      name: f.name.trim(),
      variantCount: variants.length,
    });
  };

  return (
    <Modal
      wide
      title={product ? "Sửa sản phẩm" : "Thêm sản phẩm"}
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
        <Field label="Tên sản phẩm *" error={errors.name} className="full">
          <input
            className="adm-in"
            value={f.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </Field>
        <Field label="Thương hiệu">
          <select
            className="adm-in"
            value={f.brandName}
            onChange={(e) => set("brandName", e.target.value)}
          >
            {BRAND_NAMES.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
        <Field label="Danh mục">
          <select
            className="adm-in"
            value={f.categoryName}
            onChange={(e) => set("categoryName", e.target.value)}
          >
            {CATEGORY_NAMES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Giá gốc (VNĐ) *" error={errors.basePrice}>
          <input
            type="number"
            min={0}
            className="adm-in"
            value={f.basePrice || ""}
            onChange={(e) => set("basePrice", Number(e.target.value))}
          />
        </Field>
        <Field label="Trạng thái">
          <select
            className="adm-in"
            value={f.status}
            onChange={(e) => set("status", e.target.value as ProductStatus)}
          >
            {Object.entries(STATUS_META).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Mô tả" className="full">
          <textarea
            rows={3}
            className="adm-in"
            value={f.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </Field>

        <Field label="Hình ảnh" error={errors.images} className="full">
          <input
            type="file"
            multiple
            accept={IMG_TYPES.join(",")}
            className="adm-in"
            onChange={onFiles}
          />
          {files.length > 0 && (
            <div className="d-flex flex-wrap gap-2 mt-1">
              {files.map((x, i) => (
                <Badge key={i} tone="violet">
                  {x.name}
                  <i
                    className="bi bi-x"
                    style={{ cursor: "pointer" }}
                    onClick={() => setFiles((s) => s.filter((_, k) => k !== i))}
                  />
                </Badge>
              ))}
            </div>
          )}
        </Field>

        <div className="full">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <b>Biến thể (size / màu)</b>
            <button
              className="adm-btn soft sm"
              onClick={() =>
                setVariants((l) => [
                  ...l,
                  {
                    id: Date.now(),
                    sku: "",
                    sizeName: SIZE_NAMES[0],
                    colorName: COLOR_NAMES[0],
                    priceOverride: null,
                    isActive: true,
                  },
                ])
              }
            >
              <i className="bi bi-plus-lg" />
              Thêm biến thể
            </button>
          </div>
          {errors.variants && (
            <div className="adm-field">
              <small className="err">{errors.variants}</small>
            </div>
          )}
          <div className="adm-tablewrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Màu</th>
                  <th>SKU</th>
                  <th>Giá riêng</th>
                  <th>Bật</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {variants.map((v, i) => (
                  <tr key={v.id}>
                    <td>
                      <select
                        className="adm-in"
                        value={v.sizeName}
                        onChange={(e) => upd(i, { sizeName: e.target.value })}
                      >
                        {SIZE_NAMES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select
                        className="adm-in"
                        value={v.colorName}
                        onChange={(e) => upd(i, { colorName: e.target.value })}
                      >
                        {COLOR_NAMES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <input
                        className="adm-in"
                        value={v.sku}
                        onChange={(e) => upd(i, { sku: e.target.value })}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="adm-in"
                        placeholder="= giá gốc"
                        value={v.priceOverride ?? ""}
                        onChange={(e) =>
                          upd(i, {
                            priceOverride:
                              e.target.value === ""
                                ? null
                                : Number(e.target.value),
                          })
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="checkbox"
                        checked={v.isActive}
                        onChange={(e) => upd(i, { isActive: e.target.checked })}
                      />
                    </td>
                    <td>
                      <button
                        className="adm-btn danger sm"
                        onClick={() =>
                          setVariants((l) => l.filter((_, k) => k !== i))
                        }
                      >
                        <i className="bi bi-trash" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="adm-note mt-2">
            Số lượng tồn của từng biến thể được quản lý ở trang <b>Tồn kho</b>.
          </div>
        </div>
      </div>
    </Modal>
  );
}
