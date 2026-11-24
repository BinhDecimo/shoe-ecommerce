import { Link, useParams } from "react-router-dom";
import PageTitle from "../../components/common/PageTitle";
import ProductGallery from "../../features/product/components/ProductGallery";
import ProductInfo from "../../features/product/components/ProductInfo";
import ProductTabs from "../../features/product/components/ProductTabs";
import RelatedProducts from "../../features/product/components/RelatedProducts";
import { getMockProductDetail, mockRatingSummary, mockReviews, mockProducts } from "../../features/product/mockData";
import { usePageClass } from "../../utils/usePageClass";


export default function ProductDetailPage() {
  usePageClass("product-details-page");
  const { slug = "" } = useParams();

  
  const product = getMockProductDetail(slug);

  if (!product) {
    return (
      <div className="container text-center py-5">
        <h2>Sản phẩm không tồn tại hoặc đã ngừng bán</h2>
        <Link to="/products" className="btn btn-dark mt-3">
          Quay lại danh sách sản phẩm
        </Link>
      </div>
    );
  }

  return (
    <>
      <PageTitle
        title="Chi tiết sản phẩm"
        crumbs={[
          { label: "Trang chủ", to: "/" },
          { label: "Sản phẩm", to: "/products" },
          { label: product.name },
        ]}
      />

      <section id="product-details" className="product-details section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row g-4">
            <div className="col-lg-7">
              <ProductGallery images={product.images} alt={product.name} />
            </div>
            <div className="col-lg-5">
              <ProductInfo key={product.id} product={product} />
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-12">
              <ProductTabs
                product={product}
                summary={mockRatingSummary}
                reviews={mockReviews}
              />
              <RelatedProducts
                products={mockProducts
                  .filter((p) => p.id !== product.id)
                  .slice(0, 4)}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
