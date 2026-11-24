import { paymentOptions } from "../mockData";
import type { PaymentMethodCode } from "../types";

interface Props {
  value: PaymentMethodCode;
  onChange: (code: PaymentMethodCode) => void;
}

export default function PaymentMethodSection({ value, onChange }: Props) {
  const current = paymentOptions.find((p) => p.code === value);

  return (
    <>
      <div className="payment-options">
        {paymentOptions.map((p) => (
          <div
            key={p.code}
            className={`payment-option ${value === p.code ? "active" : ""}`}
          >
            <input
              type="radio"
              name="payment-method"
              id={`pay-${p.code}`}
              checked={value === p.code}
              onChange={() => onChange(p.code)}
            />
            <label htmlFor={`pay-${p.code}`}>
              <span className="payment-icon">
                <i className={`bi ${p.icon}`} />
              </span>
              <span className="payment-label">{p.label}</span>
            </label>
          </div>
        ))}
      </div>
      {current && (
        <div className="payment-details">
          <p className="payment-info">{current.info}</p>
        </div>
      )}
    </>
  );
}
