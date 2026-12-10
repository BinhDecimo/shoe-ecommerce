import { Link } from "react-router-dom";
import ErrorMessage from "../../../components/common/ErrorMessage";
import SectionTitle from "../../../components/common/SectionTitle";
import SpinningLoading from "../../../components/common/SpinningLoading";
import BestSellerCard from "../../product/components/BestSellerCard";
import { useProducts } from "../../product/hooks/useProducts";

export default function BestSellersSection() {
  const { data, isLoading, isError, error } = useProducts(0, 4);
  const products = data?.products ?? [];

  return (
    <section id="best-sellers" className="best-sellers section">
      <SectionTitle
        title="Sản phẩm nổi bật"
        subtitle="Những mẫu giày được khách hàng yêu thích tại cửa hàng"
      />
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        {isLoading && <SpinningLoading />}

        {isError && (
          <ErrorMessage
            message={
              error instanceof Error
                ? error.message
                : "Không thể tải danh sách sản phẩm."
            }
          />
        )}

        {!isLoading && !isError && products.length === 0 && (
          <p className="text-center">Chưa có sản phẩm để hiển thị.</p>
        )}

        {!isLoading && !isError && products.length > 0 && (
          <div className="row g-5">
            {products.map((product) => (
              <div key={product.id} className="col-lg-3 col-md-6">
                <BestSellerCard product={product} />
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-4">
          <Link to="/products" className="btn btn-dark btn-lg">
            Xem thêm
          </Link>
        </div>
      </div>
    </section>
  );
}
