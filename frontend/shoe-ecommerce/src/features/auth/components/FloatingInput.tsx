import type { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

export default function FloatingInput({
  id,
  label,
  error,
  className = "",
  ...rest
}: Props) {
  return (
    <div className="form-floating mb-3">
      <input
        id={id}
        className={`form-control ${error ? "is-invalid" : ""} ${className}`}
        placeholder={label}
        {...rest}
      />
      <label htmlFor={id}>{label}</label>
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}
