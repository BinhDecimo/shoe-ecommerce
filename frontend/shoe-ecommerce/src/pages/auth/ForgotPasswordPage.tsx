import { useState } from "react";
import { Link } from "react-router-dom";
import PageTitle from "../../components/common/PageTitle";
import { forgotPasswordRequest } from "../../features/auth/authApi";
import FloatingInput from "../../features/auth/components/FloatingInput";
import { validateEmail } from "../../features/auth/validation";
import { usePageClass } from "../../utils/usePageClass";

export default function ForgotPasswordPage() {
  usePageClass("register-page");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateEmail(email);
    setError(found);
    setFormError(null);
    if (found) return;

    setSubmitting(true);
    try {
      await forgotPasswordRequest(email.trim());
      setSent(true);
    } catch {
      setFormError("Không thể gửi yêu cầu lúc này. Vui lòng thử lại sau."); // UC-005 E3a / E3b
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageTitle
        title="Quên mật khẩu"
        crumbs={[{ label: "Trang chủ", to: "/" }, { label: "Quên mật khẩu" }]}
      />

      <section id="register" className="register section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="registration-form-wrapper">
                <div className="form-header text-center">
                  <h2>Quên mật khẩu</h2>
                  <p>
                    Nhập email đã đăng ký để nhận hướng dẫn đặt lại mật khẩu
                  </p>
                </div>

                <div className="row">
                  <div className="col-lg-8 mx-auto">
                    {sent ? (
                      <div className="text-center">
                        {/* UC-005 3a (Proposed): thông báo trung lập, không tiết lộ email có tồn tại hay không */}
                        <div className="alert alert-success">
                          Nếu email <strong>{email.trim()}</strong> đã được đăng
                          ký, chúng tôi đã gửi hướng dẫn đặt lại mật khẩu. Vui
                          lòng kiểm tra hộp thư.
                        </div>
                        <Link to="/login" className="btn btn-register">
                          Quay lại đăng nhập
                        </Link>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} noValidate>
                        {formError && (
                          <div className="alert alert-danger py-2">
                            {formError}
                          </div>
                        )}
                        <FloatingInput
                          id="email"
                          label="Email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          error={error}
                        />
                        <div className="d-grid mb-4">
                          <button
                            type="submit"
                            className="btn btn-register"
                            disabled={submitting}
                          >
                            {submitting ? "Đang gửi..." : "Gửi yêu cầu"}
                          </button>
                        </div>
                        <div className="login-link text-center">
                          <p>
                            <Link to="/login">Quay lại đăng nhập</Link>
                          </p>
                        </div>
                      </form>
                    )}
                  </div>
                </div>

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
