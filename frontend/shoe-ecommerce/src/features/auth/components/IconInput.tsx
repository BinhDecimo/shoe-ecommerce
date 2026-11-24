import type { InputHTMLAttributes, ReactNode } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  icon: string;
  error?: string;
  trailing?: ReactNode;
}

export default function IconInput({
  icon,
  error,
  trailing,
  className = "",
  ...rest
}: Props) {
  return (
    <div className="mb-3">
      <div className="input-group">
        <span className="input-icon">
          <i className={`bi ${icon}`} />
        </span>
        <input
          className={`form-control ${error ? "is-invalid" : ""} ${className}`}
          {...rest}
        />
        {trailing}
      </div>
      {error && <div className="text-danger small mt-1">{error}</div>}
    </div>
  );
}
