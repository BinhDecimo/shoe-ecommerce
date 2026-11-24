import AddressForm from "../../address/components/AddressForm";
import { formatAddress } from "../../address/utils";
import type {
  Address,
  AddressFormErrors,
  AddressFormValues,
} from "../../address/types";

interface Props {
  addresses: Address[];
  selectedId: number | "new";
  onSelect: (id: number | "new") => void;
  newValues: AddressFormValues;
  newErrors: AddressFormErrors;
  onNewChange: (patch: Partial<AddressFormValues>) => void;
  saveNew: boolean;
  onSaveNewChange: (value: boolean) => void;
}

export default function AddressSelector(props: Props) {
  const {
    addresses,
    selectedId,
    onSelect,
    newValues,
    newErrors,
    onNewChange,
    saveNew,
    onSaveNewChange,
  } = props;

  return (
    <>
      {addresses.map((a) => (
        <label
          key={a.id}
          className={`d-block border rounded p-3 mb-2 ${selectedId === a.id ? "border-dark" : ""}`}
        >
          <input
            type="radio"
            name="address"
            className="form-check-input me-2"
            checked={selectedId === a.id}
            onChange={() => onSelect(a.id)}
          />
          <strong>{a.recipientName}</strong> · {a.phone}
          {a.isDefault && <span className="badge bg-dark ms-2">Mặc định</span>}
          <div className="text-muted small ms-4">{formatAddress(a)}</div>
        </label>
      ))}

      <label
        className={`d-block border rounded p-3 mb-3 ${selectedId === "new" ? "border-dark" : ""}`}
      >
        <input
          type="radio"
          name="address"
          className="form-check-input me-2"
          checked={selectedId === "new"}
          onChange={() => onSelect("new")}
        />
        <strong>Giao đến địa chỉ mới</strong>
      </label>

      {selectedId === "new" && (
        <>
          <AddressForm
            values={newValues}
            errors={newErrors}
            onChange={onNewChange}
            showDefault={false}
          />
          <div className="form-check mt-3">
            <input
              id="save-address"
              type="checkbox"
              className="form-check-input"
              checked={saveNew}
              onChange={(e) => onSaveNewChange(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="save-address">
              Lưu địa chỉ này cho lần đặt hàng sau
            </label>
          </div>
        </>
      )}
    </>
  );
}
