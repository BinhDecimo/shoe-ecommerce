import { useState } from "react";
import {
  Badge,
  ConfirmModal,
  DataTable,
  Field,
  Modal,
  PageHeader,
} from "../../features/admin/components/ui";
import { adminCategories } from "../../features/admin/mockData";
import { slugify } from "../../features/admin/utils";
import type { AdminCategory } from "../../features/admin/types";

export default function CategoriesPage() {
  const [list, setList] = useState(adminCategories);
  const [editing, setEditing] = useState<AdminCategory | "new" | null>(null);
  const [deleting, setDeleting] = useState<AdminCategory | null>(null);

  const save = (c: AdminCategory) => {
    setList((l) =>
      l.some((x) => x.id === c.id)
        ? l.map((x) => (x.id === c.id ? c : x))
        : [...l, c],
    );
    setEditing(null);
  };
  const blocked = (c: AdminCategory) =>
    c.productCount > 0 || list.some((x) => x.parentName === c.name);

  return (
    <>
      <PageHeader
        title="Danh mục"
        subtitle="Cây danh mục sản phẩm (tối đa 2 cấp trong mock)"
        action={
          <button className="adm-btn" onClick={() => setEditing("new")}>
            <i className="bi bi-plus-lg" />
            Thêm danh mục
          </button>
        }
      />
      <div className="adm-card">
        <DataTable
          rows={list}
          rowKey={(c) => c.id}
          columns={[
            {
              header: "Tên",
              cell: (c) => (
                <b style={{ paddingLeft: c.parentName ? 18 : 0 }}>
                  {c.parentName && "↳ "}
                  {c.name}
                </b>
              ),
            },
            {
              header: "Slug",
              cell: (c) => <span className="adm-muted">{c.slug}</span>,
            },
            { header: "Cha", cell: (c) => c.parentName ?? "—" },
            { header: "Sản phẩm", cell: (c) => c.productCount },
            {
              header: "Trạng thái",
              cell: (c) => (
                <Badge tone={c.isActive ? "green" : "gray"}>
                  {c.isActive ? "Hoạt động" : "Đã tắt"}
                </Badge>
              ),
            },
            {
              header: "",
              className: "r",
              cell: (c) => (
                <div className="adm-actions">
                  <button
                    className="adm-btn soft sm"
                    onClick={() => setEditing(c)}
                  >
                    Sửa
                  </button>
                  <button
                    className="adm-btn danger sm"
                    disabled={blocked(c)}
                    title={
                      blocked(c)
                        ? "Đang có sản phẩm / danh mục con — hãy tắt hoạt động thay vì xóa"
                        : ""
                    }
                    onClick={() => setDeleting(c)}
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
        <CategoryForm
          cat={editing === "new" ? null : editing}
          all={list}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
        <ConfirmModal
          danger
          title="Xóa danh mục"
          confirmLabel="Xóa"
          message={
            <>
              Xóa danh mục <b>{deleting.name}</b>?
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

function CategoryForm({
  cat,
  all,
  onSave,
  onClose,
}: {
  cat: AdminCategory | null;
  all: AdminCategory[];
  onSave: (c: AdminCategory) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(cat?.name ?? "");
  const [parent, setParent] = useState(cat?.parentName ?? "");
  const [active, setActive] = useState(cat?.isActive ?? true);
  const [error, setError] = useState("");
  const submit = () => {
    const n = name.trim();
    if (!n) return setError("Vui lòng nhập tên danh mục");
    if (
      all.some(
        (x) => x.id !== cat?.id && x.name.toLowerCase() === n.toLowerCase(),
      )
    )
      return setError("Tên danh mục đã tồn tại");
    onSave({
      id: cat?.id ?? Date.now(),
      name: n,
      slug: slugify(n),
      parentName: parent || null,
      isActive: active,
      productCount: cat?.productCount ?? 0,
    });
  };
  return (
    <Modal
      title={cat ? "Sửa danh mục" : "Thêm danh mục"}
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
        <Field label="Tên danh mục *" error={error} className="full">
          <input
            className="adm-in"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Field>
        <Field label="Danh mục cha" className="full">
          <select
            className="adm-in"
            value={parent}
            onChange={(e) => setParent(e.target.value)}
          >
            <option value="">— Không có (cấp 1) —</option>
            {all
              .filter((x) => !x.parentName && x.id !== cat?.id)
              .map((x) => (
                <option key={x.id}>{x.name}</option>
              ))}
          </select>
        </Field>
        <label className="full">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
          />{" "}
          Đang hoạt động
        </label>
      </div>
    </Modal>
  );
}
