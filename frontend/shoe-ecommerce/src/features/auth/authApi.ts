import { AuthError } from "./errors";
import type { AuthUser, RegisterInput } from "./types";

const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

/** MOCK: mật khẩu đúng là "12345678". Email bắt đầu bằng "locked" => tài khoản bị khóa. */
export async function loginRequest(
  email: string,
  password: string,
): Promise<AuthUser> {
  await delay();
  if (email.toLowerCase().startsWith("locked")) {
    throw new AuthError(
      "ACCOUNT_LOCKED",
      "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ cửa hàng.",
    );
  }
  if (password !== "12345678") {
    // UC-002 E4a: thông báo chung, không tiết lộ sai email hay sai mật khẩu
    throw new AuthError(
      "INVALID_CREDENTIALS",
      "Email hoặc mật khẩu không đúng",
    );
  }
  return {
    id: 1,
    fullName: "Nguyễn Văn A",
    email,
    role: "CUSTOMER",
    emailVerified: true,
    avatarUrl: "/assets/img/person/person-m-5.webp",
  };
}

/** MOCK: email bắt đầu bằng "exists" => đã được đăng ký. */
export async function registerRequest(input: RegisterInput): Promise<void> {
  await delay();
  if (input.email.toLowerCase().startsWith("exists")) {
    throw new AuthError("EMAIL_TAKEN", "Email này đã được đăng ký");
  }
}

/** MOCK: luôn thành công (UC-005 3a: không tiết lộ email có tồn tại hay không). */
export async function forgotPasswordRequest(_email: string): Promise<void> {
  await delay();
}

export async function logoutRequest(): Promise<void> {
  await delay(200); // TODO: gọi API thu hồi token (UC-004, TBD-02)
}

/**
 * Google OAuth2 do backend Spring Security xử lý, frontend chỉ chuyển hướng.
 * TODO: đường dẫn + cách nhận token sau khi quay lại (TBD-03) cần thống nhất với backend.
 */
export function startGoogleLogin() {
  window.location.href = `${import.meta.env.VITE_API_BASE_URL ?? ""}/oauth2/authorization/google`;
}
