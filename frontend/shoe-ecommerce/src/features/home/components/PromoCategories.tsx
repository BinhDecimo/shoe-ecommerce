import { Link } from "react-router-dom";
import boSuuTapGiayImage from "../../../assets/images/bo_suu_tap_giay.jpg";
import nike4Image from "../../../assets/images/nike_4.webp";
import nike5Image from "../../../assets/images/nike_5.jpg";
import nike6Image from "../../../assets/images/nike_6.jpg";
import nike7Image from "../../../assets/images/nike_7.jpg";

// TODO: productCount lấy từ API
const promoCategories = [
  {
    name: "Giày Nam",
    slug: "giay-nam",
    count: 242,
    image: nike4Image,
    cls: "cat-men",
  },
  {
    name: "Giày Nữ",
    slug: "giay-nu",
    count: 185,
    image: nike5Image,
    cls: "cat-kids",
  },
  {
    name: "Giày Chạy Bộ",
    slug: "giay-chay-bo",
    count: 127,
    image: nike6Image,
    cls: "cat-cosmetics",
  },
  {
    name: "Giày Bóng Đá",
    slug: "giay-bong-da",
    count: 98,
    image: nike7Image,
    cls: "cat-accessories",
  },
];

export default function PromoCategories() {
  return (
    <section id="promo-cards" className="promo-cards section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4">
          <div className="col-lg-6">
            <div
              className="category-featured"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <div className="category-image">
                <img
                  src={boSuuTapGiayImage}
                  alt="Bộ sưu tập mới"
                  className="img-fluid"
                />
              </div>
              <div className="category-content">
                <span className="category-tag">Xu Hướng Mới</span>
                <h2>Bộ Sưu Tập Giày Mới</h2>
                <p>
                  Khám phá những mẫu giày mới nhất, thiết kế thời trang, thoải
                  mái và bền bỉ, phù hợp từ thể thao đến dạo phố.
                </p>
                <Link to="/products?sort=newest" className="btn-shop">
                  Xem Bộ Sưu Tập <i className="bi bi-arrow-right" />
                </Link>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="row gy-4">
              {promoCategories.map((c, i) => (
                <div key={c.slug} className="col-xl-6">
                  <div
                    className={`category-card ${c.cls}`}
                    data-aos="fade-up"
                    data-aos-delay={300 + i * 100}
                  >
                    <div className="category-image">
                      <img
                        src={c.image}
                        alt={c.name}
                        className="img-fluid"
                      />
                    </div>
                    <div className="category-content">
                      <h4>{c.name}</h4>
                      <p>{c.count} sản phẩm</p>
                      <Link
                        to={`/products?category=${c.slug}`}
                        className="card-link"
                      >
                        Mua Ngay <i className="bi bi-arrow-right" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
