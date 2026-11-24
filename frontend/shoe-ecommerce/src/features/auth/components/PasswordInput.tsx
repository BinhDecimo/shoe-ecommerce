import { useState } from "react";
import type { InputHTMLAttributes } from "react";
import IconInput from "./IconInput";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  error?: string;
};

export default function PasswordInput(props: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <IconInput
      {...props}
      icon="bi-lock"
      type={visible ? "text" : "password"}
      trailing={
        <span
          className="password-toggle"
          role="button"
          tabIndex={0}
          aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
          onClick={() => setVisible((v) => !v)}
        >
          <i className={`bi ${visible ? "bi-eye-slash" : "bi-eye"}`} />
        </span>
      }
    />
  );
}
