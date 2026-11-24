import { useState } from "react";
import type { ProductDetail, RatingSummary, Review } from "../types";
import ProductReviews from "./ProductReviews";

type TabKey = "description" | "reviews";

interface Props {
  product: ProductDetail;
  summary: RatingSummary;
  reviews: Review[];
}

export default function ProductTabs({ product, summary, reviews }: Props) {
  const [active, setActive] = useState<TabKey>("description");

  return (
    <div className="info-tabs-container">
      <nav className="tabs-navigation nav">
        <button
          type="button"
          className={`nav-link ${active === "description" ? "active" : ""}`}
          onClick={() => setActive("description")}
        >
          Mô tả
        </button>
        <button
          type="button"
          className={`nav-link ${active === "reviews" ? "active" : ""}`}
          onClick={() => setActive("reviews")}
        >
          Đánh giá ({summary.total})
        </button>
      </nav>

      <div className="tab-content">
        {active === "description" ? (
          <div className="tab-pane fade show active">
            <div className="overview-content">
              <div className="content-section">
                <h3>Mô tả sản phẩm</h3>
                <p>{product.description}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="tab-pane fade show active">
            <ProductReviews summary={summary} reviews={reviews} />
          </div>
        )}
      </div>
    </div>
  );
}
