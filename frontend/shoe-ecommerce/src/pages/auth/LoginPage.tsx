import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import PageTitle from "../../components/common/PageTitle";
import { startGoogleLogin } from "../../features/auth/authApi";
import IconInput from "../../features/auth/components/IconInput";
import PasswordInput from "../../features/auth/components/PasswordInput";
import { AuthError } from "../../features/auth/errors";
import { useAuth } from "../../features/auth/useAuth";
import { validateEmail } from "../../features/auth/validation";
import { usePageClass } from "../../utils/usePageClass";

interface LocationState {
  from?: { pathname: string; search?: string };
}

export default function LoginPage() {
  usePageClass("login-page");
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // UC-002 bước 6: quay lại trang trước đó sau khi đăng nhập (CF-1)
  const from = (location.state as LocationState | null)?.from;
  const redirectTo = from ? `${from.pathname}${from.search ?? ""}` : "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) return <Navigate to={redirectTo} replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = {
      email: validateEmail(email),
      password: password ? undefined : "Vui lòng nhập mật khẩu",
    };
    setErrors(found);
    setFormError(null);
    if (found.email || found.password) return;

    setSubmitting(true);
    try {
      await login(email.trim(), password); // thành công => isAuthenticated = true => <Navigate> ở trên
    } catch (err) {
      setFormError(
        err instanceof AuthError
          ? err.message
          : "Không thể đăng nhập lúc này. Vui lòng thử lại.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageTitle
        title="Đăng nhập"
        crumbs={[{ label: "Trang chủ", to: "/" }, { label: "Đăng nhập" }]}
      />

      <section id="login" className="login section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row justify-content-center">
            <div className="col-lg-8 col-md-10">
              <div
                className="auth-container"
                data-aos="fade-in"
                data-aos-delay="200"
              >
                <div className="auth-form login-form active">
                  <div className="form-header">
                    <h3>Chào mừng trở lại</h3>
                    <p>Đăng nhập vào tài khoản của bạn</p>
                  </div>

                  <form
                    className="auth-form-content"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    {formError && (
                      <div className="alert alert-danger py-2">{formError}</div>
                    )}

                    <IconInput
                      icon="bi-envelope"
                      type="email"
                      placeholder="Email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      error={errors.email}
                    />
                    <PasswordInput
                      placeholder="Mật khẩu"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      error={errors.password}
                    />

                    <div className="form-options mb-4 justify-content-end">
                      <Link to="/forgot-password" className="forgot-password">
                        Quên mật khẩu?
                      </Link>
                    </div>

                    <button
                      type="submit"
                      className="auth-btn primary-btn mb-3"
                      disabled={submitting}
                    >
                      {submitting ? (
                        "Đang đăng nhập..."
                      ) : (
                        <>
                          Đăng nhập <i className="bi bi-arrow-right" />
                        </>
                      )}
                    </button>

                    <div className="divider">
                      <span>hoặc</span>
                    </div>

                    <button
                      type="button"
                      className="auth-btn social-btn"
                      onClick={startGoogleLogin}
                    >
                      <i className="bi bi-google" /> Tiếp tục với Google
                    </button>

                    <div className="switch-form">
                      <span>Bạn chưa có tài khoản?</span>
                      <button
                        type="button"
                        className="switch-btn"
                        onClick={() => navigate("/register")}
                      >
                        Tạo tài khoản
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
