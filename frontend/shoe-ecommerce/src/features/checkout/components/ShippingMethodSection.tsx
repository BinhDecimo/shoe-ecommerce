import { formatVND } from "../../../utils/format";
import type { ShippingMethodCode, ShippingOption } from "../types";

interface Props {
  options: ShippingOption[];
  value: ShippingMethodCode | null;
  onChange: (code: ShippingMethodCode) => void;
}

export default function ShippingMethodSection({
  options,
  value,
  onChange,
}: Props) {
  return (
    <div className="payment-options">
      {options.map((o) => (
        <div
          key={o.code}
          className={`payment-option ${value === o.code ? "active" : ""}`}
        >
          <input
            type="radio"
            name="shipping-method"
            id={`ship-${o.code}`}
            checked={value === o.code}
            onChange={() => onChange(o.code)}
          />
          <label htmlFor={`ship-${o.code}`}>
            <span className="payment-icon">
              <i className="bi bi-truck" />
            </span>
            <span className="payment-label">
              {o.name} - {formatVND(o.fee)}
              {o.description && (
                <small className="d-block text-muted">{o.description}</small>
              )}
            </span>
          </label>
        </div>
      ))}
    </div>
  );
}
