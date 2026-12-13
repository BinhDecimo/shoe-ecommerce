import { useState } from "react";
import { Link } from "react-router-dom";
import PageTitle from "../../components/common/PageTitle";
import { registerRequest, startGoogleLogin } from "../../features/auth/authApi";
import FloatingInput from "../../features/auth/components/FloatingInput";
import { AuthError } from "../../features/auth/errors";
import {
  hasErrors,
  validateEmail,
  validateNewPassword,
} from "../../features/auth/validation";
import { usePageClass } from "../../utils/usePageClass";

type FormValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};
type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterPage() {
  usePageClass("register-page");
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [emailTaken, setEmailTaken] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const bind = (key: keyof FormValues) => ({
    value: values[key],
    error: errors[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setValues((v) => ({ ...v, [key]: e.target.value })),
  });

  const validate = (): FormErrors => ({
    fullName: values.fullName.trim() ? undefined : "Vui lòng nhập họ và tên",
    email: validateEmail(values.email),
    password: validateNewPassword(values.password),
    confirmPassword:
      values.confirmPassword === values.password
        ? undefined
        : "Mật khẩu xác nhận không khớp",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    setFormError(null);
    setEmailTaken(false);
    if (hasErrors(found)) return;

    setSubmitting(true);
    try {
      await registerRequest({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        password: values.password,
      });
      setRegisteredEmail(values.email.trim());
    } catch (err) {
      if (err instanceof AuthError && err.code === "EMAIL_TAKEN")
        setEmailTaken(true); // UC-001 E5a
      else setFormError("Không thể tạo tài khoản lúc này. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageTitle
        title="Đăng ký"
        crumbs={[{ label: "Trang chủ", to: "/" }, { label: "Đăng ký" }]}
      />

      <section id="register" className="register section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="registration-form-wrapper">
                {registeredEmail ? (
                  // UC-001 bước 7: thông báo cần xác thực email (có bắt buộc xác thực trước khi đăng nhập hay không: TBD-01)
                  <div className="form-header text-center">
                    <i className="bi bi-envelope-check display-3" />
                    <h2 className="mt-3">Đăng ký thành công</h2>
                    <p>
                      Chúng tôi đã gửi email xác thực đến{" "}
                      <strong>{registeredEmail}</strong>. Vui lòng kiểm tra hộp
                      thư để xác thực tài khoản.
                    </p>
                    <Link to="/login" className="btn btn-register">
                      Đến trang đăng nhập
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="form-header text-center">
                      <h2>Tạo tài khoản của bạn</h2>
                      <p>Đăng ký để bắt đầu mua sắm cùng cửa hàng</p>
                    </div>

                    <div className="row">
                      <div className="col-lg-8 mx-auto">
                        <form onSubmit={handleSubmit} noValidate>
                          {formError && (
                            <div className="alert alert-danger py-2">
                              {formError}
                            </div>
                          )}
                          {emailTaken && (
                            <div className="alert alert-warning py-2">
                              Email này đã được đăng ký.{" "}
                              <Link to="/login">Đăng nhập</Link> hoặc{" "}
                              <Link to="/forgot-password">
                                khôi phục mật khẩu
                              </Link>
                              .
                            </div>
                          )}

                          <FloatingInput
                            id="fullName"
                            label="Họ và tên"
                            autoComplete="name"
                            {...bind("fullName")}
                          />
                          <FloatingInput
                            id="email"
                            label="Email"
                            type="email"
                            autoComplete="email"
                            {...bind("email")}
                          />

                          <div className="row">
                            <div className="col-md-6">
                              <FloatingInput
                                id="password"
                                label="Mật khẩu"
                                type="password"
                                autoComplete="new-password"
                                {...bind("password")}
                              />
                            </div>
                            <div className="col-md-6">
                              <FloatingInput
                                id="confirmPassword"
                                label="Xác nhận mật khẩu"
                                type="password"
                                autoComplete="new-password"
                                {...bind("confirmPassword")}
                              />
                            </div>
                          </div>

                          <div className="d-grid mb-4">
                            <button
                              type="submit"
                              className="btn btn-register"
                              disabled={submitting}
                            >
                              {submitting
                                ? "Đang tạo tài khoản..."
                                : "Tạo tài khoản"}
                            </button>
                          </div>

                          <div className="login-link text-center">
                            <p>
                              Bạn đã có tài khoản?{" "}
                              <Link to="/login">Đăng nhập</Link>
                            </p>
                          </div>
                        </form>
                      </div>
                    </div>

                    <div className="social-login">
                      <div className="row">
                        <div className="col-lg-8 mx-auto">
                          <div className="divider">
                            <span>hoặc đăng ký với</span>
                          </div>
                          <div className="social-buttons">
                            <button
                              type="button"
                              className="btn btn-social"
                              onClick={startGoogleLogin}
                            >
                              <i className="bi bi-google" /> <span>Google</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="decorative-elements">
                  <div className="circle circle-1" />
                  <div className="circle circle-2" />
                  <div className="circle circle-3" />
                  <div className="square square-1" />
                  <div className="square square-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
