import { useState } from "react";
import {
  ConfirmModal,
  DataTable,
  Field,
  Modal,
  PageHeader,
} from "../../features/admin/components/ui";
import { adminBrands } from "../../features/admin/mockData";
import type { AdminBrand } from "../../features/admin/types";

export default function BrandsPage() {
  const [list, setList] = useState(adminBrands);
  const [editing, setEditing] = useState<AdminBrand | "new" | null>(null);
  const [deleting, setDeleting] = useState<AdminBrand | null>(null);
  const save = (b: AdminBrand) => {
    setList((l) =>
      l.some((x) => x.id === b.id)
        ? l.map((x) => (x.id === b.id ? b : x))
        : [...l, b],
    );
    setEditing(null);
  };
  return (
    <>
      <PageHeader
        title="Thương hiệu"
        action={
          <button className="adm-btn" onClick={() => setEditing("new")}>
            <i className="bi bi-plus-lg" />
            Thêm thương hiệu
          </button>
        }
      />
      <div className="adm-card">
        <DataTable
          rows={list}
          rowKey={(b) => b.id}
          columns={[
            { header: "Thương hiệu", cell: (b) => <b>{b.name}</b> },
            {
              header: "Mô tả",
              cell: (b) => <span className="adm-muted">{b.description}</span>,
            },
            { header: "Sản phẩm", cell: (b) => b.productCount },
            {
              header: "",
              className: "r",
              cell: (b) => (
                <div className="adm-actions">
                  <button
                    className="adm-btn soft sm"
                    onClick={() => setEditing(b)}
                  >
                    Sửa
                  </button>
                  <button
                    className="adm-btn danger sm"
                    disabled={b.productCount > 0}
                    title={
                      b.productCount > 0 ? "Thương hiệu đang có sản phẩm" : ""
                    }
                    onClick={() => setDeleting(b)}
                  >
                    Xóa
                  </button>
                </div>
              ),
            },
          ]}
        />
      </div>
      {editing && (
        <BrandForm
          brand={editing === "new" ? null : editing}
          all={list}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
        <ConfirmModal
          danger
          title="Xóa thương hiệu"
          confirmLabel="Xóa"
          message={
            <>
              Xóa thương hiệu <b>{deleting.name}</b>?
            </>
          }
          onConfirm={() =>
            setList((l) => l.filter((x) => x.id !== deleting.id))
          }
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  );
}

function BrandForm({
  brand,
  all,
  onSave,
  onClose,
}: {
  brand: AdminBrand | null;
  all: AdminBrand[];
  onSave: (b: AdminBrand) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(brand?.name ?? "");
  const [description, setDescription] = useState(brand?.description ?? "");
  const [error, setError] = useState("");
  const submit = () => {
    const n = name.trim();
    if (!n) return setError("Vui lòng nhập tên thương hiệu");
    if (
      all.some(
        (x) => x.id !== brand?.id && x.name.toLowerCase() === n.toLowerCase(),
      )
    )
      return setError("Tên thương hiệu đã tồn tại");
    onSave({
      id: brand?.id ?? Date.now(),
      name: n,
      description: description.trim(),
      productCount: brand?.productCount ?? 0,
    });
  };
  return (
    <Modal
      title={brand ? "Sửa thương hiệu" : "Thêm thương hiệu"}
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
        <Field label="Tên *" error={error} className="full">
          <input
            className="adm-in"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Field>
        <Field label="Mô tả" className="full">
          <textarea
            rows={3}
            className="adm-in"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Field>
      </div>
    </Modal>
  );
}
