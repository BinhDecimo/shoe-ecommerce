import { Link, useNavigate } from "react-router-dom";
import StarRating from "../../../components/common/StarRating";
import { formatVND } from "../../../utils/format";
import type { ProductSummary } from "../types";

export default function ProductCard({
  product,
  delay = 0,
}: {
  product: ProductSummary;
  delay?: number;
}) {
  const navigate = useNavigate();
  const detailUrl = `/products/${product.slug}`;

  return (
    <div className="product-card" data-aos="zoom-in" data-aos-delay={delay}>
      <div className="product-image">
        <img
          src={product.primaryImage}
          className="main-image img-fluid"
          alt={product.name}
        />
        {product.hoverImage && (
          <img
            src={product.hoverImage}
            className="hover-image img-fluid"
            alt={product.name}
          />
        )}
        <div className="product-overlay">
          <div className="product-actions">
            {/* Phải chọn size/màu mới thêm giỏ được (BR-005) nên dẫn tới trang chi tiết */}
            <button
              type="button"
              className="action-btn"
              title="Chọn size & thêm vào giỏ"
              onClick={() => navigate(detailUrl)}
            >
              <i className="bi bi-cart-plus" />
            </button>
          </div>
        </div>
        {product.isNew && <div className="product-badge new">Mới</div>}
      </div>
      <div className="product-details">
        <div className="product-category">{product.brandName}</div>
        <h4 className="product-title">
          <Link to={detailUrl}>{product.name}</Link>
        </h4>
        <div className="product-meta">
          <div className="product-price">{formatVND(product.basePrice)}</div>
          <div className="product-rating">
            <i className="bi bi-star-fill" /> {product.ratingAverage.toFixed(1)}{" "}
            <span>({product.ratingCount})</span>
          </div>
        </div>
      </div>
    </div>
  );
}
