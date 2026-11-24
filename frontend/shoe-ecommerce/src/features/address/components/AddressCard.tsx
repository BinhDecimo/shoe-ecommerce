import type { Address } from "../types";

interface Props {
  address: Address;
  onEdit: (a: Address) => void;
  onRemove: (id: number) => void;
  onSetDefault: (id: number) => void;
  delay?: number;
}

export default function AddressCard({
  address,
  onEdit,
  onRemove,
  onSetDefault,
  delay = 0,
}: Props) {
  return (
    <div
      className={`address-card ${address.isDefault ? "default" : ""}`}
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="card-header">
        <h4>{address.recipientName}</h4>
        {address.isDefault && <span className="default-badge">Mặc định</span>}
      </div>
      <div className="card-body">
        <p className="address-text">
          {address.addressLine}
          <br />
          {address.wardName}
          <br />
          {address.provinceName}
        </p>
        <div className="contact-info">
          <div>
            <i className="bi bi-telephone" /> {address.phone}
          </div>
        </div>
      </div>
      <div className="card-actions">
        <button
          type="button"
          className="btn-edit"
          onClick={() => onEdit(address)}
        >
          <i className="bi bi-pencil" /> Chỉnh sửa
        </button>
        <button
          type="button"
          className="btn-remove"
          onClick={() => onRemove(address.id)}
        >
          <i className="bi bi-trash" /> Xóa
        </button>
        {!address.isDefault && (
          <button
            type="button"
            className="btn-make-default"
            onClick={() => onSetDefault(address.id)}
          >
            Đặt làm mặc định
          </button>
        )}
      </div>
    </div>
  );
}
