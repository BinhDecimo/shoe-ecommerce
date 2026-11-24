import { useState } from "react";
import AddressCard from "../../features/address/components/AddressCard";
import AddressForm from "../../features/address/components/AddressForm";
import { mockAddresses } from "../../features/address/mockData";
import { emptyAddressForm } from "../../features/address/types";
import type {
  Address,
  AddressFormErrors,
  AddressFormValues,
} from "../../features/address/types";
import {
  addressToForm,
  formToAddress,
  validateAddressForm,
} from "../../features/address/utils";

export default function AddressesPage() {
  // TODO: CRUD qua API /api/users/me/addresses
  // Quy tắc chưa chốt (TBD-06): số địa chỉ tối đa, xóa địa chỉ mặc định, địa chỉ đầu tiên có tự là mặc định không
  const [addresses, setAddresses] = useState<Address[]>(mockAddresses);
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const [form, setForm] = useState<AddressFormValues>(emptyAddressForm);
  const [errors, setErrors] = useState<AddressFormErrors>({});

  const startNew = () => {
    setForm(emptyAddressForm);
    setErrors({});
    setEditing("new");
  };
  const startEdit = (a: Address) => {
    setForm(addressToForm(a));
    setErrors({});
    setEditing(a.id);
  };
  const cancel = () => setEditing(null);

  const save = () => {
    const found = validateAddressForm(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const id = editing === "new" ? Date.now() : (editing as number);
    const saved = formToAddress(form, id);
    setAddresses((list) => {
      const next =
        editing === "new"
          ? [...list, saved]
          : list.map((a) => (a.id === id ? saved : a));
      // Chỉ có tối đa 1 địa chỉ mặc định
      return saved.isDefault
        ? next.map((a) => ({ ...a, isDefault: a.id === id }))
        : next;
    });
    setEditing(null);
  };

  const remove = (id: number) => {
    if (
      window.confirm(
        "Bạn chắc chắn muốn xóa địa chỉ này? Các đơn cũ không bị ảnh hưởng.",
      )
    ) {
      setAddresses((list) => list.filter((a) => a.id !== id));
    }
  };

  const setDefault = (id: number) =>
    setAddresses((list) => list.map((a) => ({ ...a, isDefault: a.id === id })));

  return (
    <div>
      <div className="section-header">
        <h2>Địa chỉ giao hàng</h2>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-dark rounded-pill shadow-sm px-4"
            onClick={startNew}
          >
            <i className="bi bi-plus-lg me-2" /> Thêm địa chỉ mới
          </button>
        </div>
      </div>

      {editing !== null && (
        <div className="card card-body mb-4">
          <h5 className="mb-3">
            {editing === "new" ? "Thêm địa chỉ mới" : "Chỉnh sửa địa chỉ"}
          </h5>
          <AddressForm
            values={form}
            errors={errors}
            onChange={(patch) => setForm((v) => ({ ...v, ...patch }))}
          />
          <div className="mt-3">
            <button type="button" className="btn btn-dark me-2" onClick={save}>
              Lưu địa chỉ
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={cancel}
            >
              Hủy
            </button>
          </div>
        </div>
      )}

      {addresses.length === 0 && editing === null && (
        <p>Bạn chưa có địa chỉ nào.</p>
      )}

      <div className="addresses-grid">
        {addresses.map((a, i) => (
          <AddressCard
            key={a.id}
            address={a}
            delay={i * 100}
            onEdit={startEdit}
            onRemove={remove}
            onSetDefault={setDefault}
          />
        ))}
      </div>
    </div>
  );
}
