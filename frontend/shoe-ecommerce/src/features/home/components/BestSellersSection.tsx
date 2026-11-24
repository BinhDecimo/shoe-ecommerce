import { Link } from "react-router-dom";
import SectionTitle from "../../../components/common/SectionTitle";
import BestSellerCard from "../../product/components/BestSellerCard";
import { mockProducts } from "../../product/mockData";

export default function BestSellersSection() {
  const products = mockProducts.slice(0, 4); // TODO: API

  return (
    <section id="best-sellers" className="best-sellers section">
      <SectionTitle
        title="Sản phẩm nổi bật"
        subtitle="Những mẫu giày được khách hàng yêu thích tại cửa hàng"
      />
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-5">
          {products.map((p) => (
            <div key={p.id} className="col-lg-3 col-md-6">
              <BestSellerCard product={p} />
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/products" className="btn btn-dark btn-lg">
            Xem thêm
          </Link>
        </div>
      </div>
    </section>
  );
}
