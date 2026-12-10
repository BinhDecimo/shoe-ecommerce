import { Link, useNavigate } from "react-router-dom";
import StarRating from "../../../components/common/StarRating";
import { formatVND } from "../../../utils/format";
import type { ProductSummary } from "../types";

export default function BestSellerCard({
  product,
}: {
  product: ProductSummary;
}) {
  const navigate = useNavigate();
  const detailUrl = `/products/${product.slug}`;

  return (
    <div className="product-item">
      <div className="product-image">
        {product.isNew && <div className="product-badge">Mới</div>}
        <img
          src={product.primaryImage}
          alt={product.name}
          className="img-fluid"
          loading="lazy"
        />
        <button
          type="button"
          className="cart-btn"
          disabled={product.available === false}
          onClick={() => navigate(detailUrl)}
        >
          {product.available === false ? "Hết hàng" : "Chọn tùy chọn"}
        </button>
      </div>
      <div className="product-info">
        <div className="product-category">{product.brandName}</div>
        <h4 className="product-name">
          <Link to={detailUrl}>{product.name}</Link>
        </h4>
        <div className="product-rating">
          <div className="stars">
            <StarRating value={product.ratingAverage} />
          </div>
          <span className="rating-count">({product.ratingCount})</span>
        </div>
        <div className="product-price">{formatVND(product.basePrice)}</div>
      </div>
    </div>
  );
}
