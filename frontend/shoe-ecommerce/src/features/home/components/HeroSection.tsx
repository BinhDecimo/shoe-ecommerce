import { Link } from "react-router-dom";
import nike1Image from "../../../assets/images/nike_1.jpg";
import nike2Image from "../../../assets/images/nike_2.jpg";
import nike3Image from "../../../assets/images/nike_3.jpg";
import { siteConfig } from "../../../config/siteConfig";
import { formatVND } from "../../../utils/format";
import { mockProducts } from "../../product/mockData";

export default function HeroSection() {
  const [featured, ...others] = mockProducts; // TODO: lấy từ API (sản phẩm nổi bật)
  const minis = others.slice(0, 2);
  const miniImages = [nike2Image, nike3Image];

  return (
    <section id="hero" className="hero section">
      <div className="hero-container">
        <div className="hero-content">
          <div
            className="content-wrapper"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h1 className="hero-title">Khám Phá Những Đôi Giày Tuyệt Vời</h1>
            <p className="hero-description">
              Bộ sưu tập giày thể thao và giày thời trang chính hãng, mang lại
              sự thoải mái và phong cách cho mọi hoạt động. Từ bóng đá, chạy bộ
              đến đi chơi hằng ngày, bạn đều tìm được đôi giày phù hợp.
            </p>
            <div
              className="hero-actions"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <Link to="/products" className="btn-primary">
                Mua Ngay
              </Link>
              <a href="#promo-cards" className="btn-secondary">
                Xem Danh Mục
              </a>
            </div>
            <div
              className="features-list"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              {siteConfig.heroFeatures.map((f) => (
                <div key={f.text} className="feature-item">
                  <i className={`bi ${f.icon}`} />
                  <span>{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-visuals">
          <div
            className="product-showcase"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <div className="product-card featured">
              <img
                src={nike1Image}
                alt={featured.name}
                className="img-fluid"
              />
              <div className="product-badge">Nổi Bật</div>
              <div className="product-info">
                <h4>{featured.name}</h4>
                <div className="price">
                  <span className="sale-price">
                    {formatVND(featured.basePrice)}
                  </span>
                </div>
              </div>
            </div>

            <div className="product-grid">
              {minis.map((p, i) => (
                <Link
                  key={p.id}
                  to={`/products/${p.slug}`}
                  className="product-mini"
                  data-aos="zoom-in"
                  data-aos-delay={400 + i * 100}
                >
                  <img
                    src={miniImages[i]}
                    alt={p.name}
                    className="img-fluid"
                  />
                  <span className="mini-price">{formatVND(p.basePrice)}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="floating-elements">
            <div
              className="floating-icon cart"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <i className="bi bi-cart3" />
            </div>
            <div
              className="floating-icon search"
              data-aos="fade-up"
              data-aos-delay="800"
            >
              <i className="bi bi-search" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
