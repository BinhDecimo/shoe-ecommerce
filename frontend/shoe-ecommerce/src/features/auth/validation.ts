// TODO: quy tắc mật khẩu và các trường đăng ký là TBD-01. Backend vẫn validate lại (NFR-008).
export const PASSWORD_MIN_LENGTH = 8;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value: string): string | undefined {
  const v = value.trim();
  if (!v) return "Vui lòng nhập email";
  if (!EMAIL_PATTERN.test(v)) return "Email không hợp lệ";
  return undefined;
}

export function validateNewPassword(value: string): string | undefined {
  if (!value) return "Vui lòng nhập mật khẩu";
  if (value.length < PASSWORD_MIN_LENGTH)
    return `Mật khẩu tối thiểu ${PASSWORD_MIN_LENGTH} ký tự`;
  return undefined;
}

export const hasErrors = (errors: Record<string, string | undefined>) =>
  Object.values(errors).some(Boolean);
