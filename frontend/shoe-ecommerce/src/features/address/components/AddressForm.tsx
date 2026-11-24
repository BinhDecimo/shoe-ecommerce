import { provinces } from "../mockData";
import type { AddressFormErrors, AddressFormValues } from "../types";

interface Props {
  values: AddressFormValues;
  errors?: AddressFormErrors;
  onChange: (patch: Partial<AddressFormValues>) => void;
  showDefault?: boolean;
}

export default function AddressForm({
  values,
  errors = {},
  onChange,
  showDefault = true,
}: Props) {
  const wards =
    provinces.find((p) => p.code === values.provinceCode)?.wards ?? [];
  const error = (key: keyof AddressFormValues) =>
    errors[key] ? (
      <div className="text-danger small mt-1">{errors[key]}</div>
    ) : null;

  return (
    <div className="row g-3">
      <div className="col-md-6">
        <label className="form-label" htmlFor="addr-name">
          Họ và tên người nhận
        </label>
        <input
          id="addr-name"
          className="form-control"
          placeholder="Nhập họ và tên"
          value={values.recipientName}
          onChange={(e) => onChange({ recipientName: e.target.value })}
        />
        {error("recipientName")}
      </div>
      <div className="col-md-6">
        <label className="form-label" htmlFor="addr-phone">
          Số điện thoại
        </label>
        <input
          id="addr-phone"
          type="tel"
          className="form-control"
          placeholder="Nhập số điện thoại"
          value={values.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
        />
        {error("phone")}
      </div>
      <div className="col-md-6">
        <label className="form-label" htmlFor="addr-province">
          Tỉnh/Thành phố
        </label>
        <select
          id="addr-province"
          className="form-select"
          value={values.provinceCode}
          onChange={(e) =>
            onChange({ provinceCode: e.target.value, wardCode: "" })
          }
        >
          <option value="">-- Chọn Tỉnh/Thành phố --</option>
          {provinces.map((p) => (
            <option key={p.code} value={p.code}>
              {p.name}
            </option>
          ))}
        </select>
        {error("provinceCode")}
      </div>
      <div className="col-md-6">
        <label className="form-label" htmlFor="addr-ward">
          Phường/Xã
        </label>
        <select
          id="addr-ward"
          className="form-select"
          value={values.wardCode}
          disabled={!values.provinceCode}
          onChange={(e) => onChange({ wardCode: e.target.value })}
        >
          <option value="">-- Chọn Phường/Xã --</option>
          {wards.map((w) => (
            <option key={w.code} value={w.code}>
              {w.name}
            </option>
          ))}
        </select>
        {error("wardCode")}
      </div>
      <div className="col-12">
        <label className="form-label" htmlFor="addr-line">
          Địa chỉ (số nhà, tên đường)
        </label>
        <input
          id="addr-line"
          className="form-control"
          placeholder="Ví dụ: 123 Lê Lợi"
          value={values.addressLine}
          onChange={(e) => onChange({ addressLine: e.target.value })}
        />
        {error("addressLine")}
      </div>
      {showDefault && (
        <div className="col-12">
          <div className="form-check">
            <input
              id="addr-default"
              type="checkbox"
              className="form-check-input"
              checked={values.isDefault}
              onChange={(e) => onChange({ isDefault: e.target.checked })}
            />
            <label className="form-check-label" htmlFor="addr-default">
              Đặt làm địa chỉ mặc định
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
