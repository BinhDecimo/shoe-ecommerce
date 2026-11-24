import { Link } from "react-router-dom";
import { siteConfig } from "../../config/siteConfig";

const shopLinks = [
  { label: "Tất cả sản phẩm", to: "/products" },
  { label: "Giày thể thao", to: "/products?category=giay-the-thao" },
  { label: "Giày thời trang", to: "/products?category=giay-thoi-trang" },
];

const supportLinks = [
  { label: "Đơn hàng của tôi", to: "/account/orders" },
  { label: "Giỏ hàng", to: "/cart" },
];

export default function Footer() {
  return (
    <footer id="footer" className="footer dark-background">
      <div className="footer-main">
        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-4 col-md-6">
              <div className="footer-widget footer-about">
                <Link to="/" className="logo">
                  <span className="sitename">{siteConfig.name}</span>
                </Link>
                <p>
                  Cửa hàng giày thể thao và giày thời trang chính hãng, giao
                  hàng toàn quốc.
                </p>
                <div className="social-links mt-4">
                  <h5>Kết nối với chúng tôi</h5>
                  <div className="social-icons">
                    {siteConfig.social.map((s) => (
                      <a key={s.label} href={s.href} aria-label={s.label}>
                        <i className={`bi ${s.icon}`} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 col-sm-6">
              <div className="footer-widget">
                <h4>Mua sắm</h4>
                <ul className="footer-links">
                  {shopLinks.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 col-sm-6">
              <div className="footer-widget">
                <h4>Hỗ trợ</h4>
                <ul className="footer-links">
                  {supportLinks.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="footer-widget">
                <h4>Thông tin liên hệ</h4>
                <div className="footer-contact">
                  <div className="contact-item">
                    <i className="bi bi-geo-alt" />
                    <span>{siteConfig.address}</span>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-telephone" />
                    <span>{siteConfig.phone}</span>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-envelope" />
                    <span>{siteConfig.email}</span>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-clock" />
                    <span>
                      {siteConfig.openingHours.map((line, i) => (
                        <span key={line}>
                          {line}
                          {i < siteConfig.openingHours.length - 1 && <br />}
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="row gy-3 align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="copyright">
                <p>
                  © <span>Bản quyền</span>{" "}
                  <strong className="sitename">{siteConfig.name}</strong>. Đã
                  đăng ký mọi quyền.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="d-flex flex-wrap justify-content-lg-end justify-content-center align-items-center gap-4">
                <div className="payment-methods">
                  <div className="payment-icons">
                    <strong className="me-3">VNPay</strong>
                    <i
                      className="bi bi-cash"
                      aria-label="Thanh toán khi nhận hàng (COD)"
                    />{" "}
                    COD
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
