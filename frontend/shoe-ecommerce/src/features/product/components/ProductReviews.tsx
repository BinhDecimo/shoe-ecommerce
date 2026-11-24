import StarRating from "../../../components/common/StarRating";
import { formatDate } from "../../../utils/format";
import type { RatingSummary, Review } from "../types";

interface Props {
  summary: RatingSummary;
  reviews: Review[];
}

const STARS = [5, 4, 3, 2, 1] as const;

export default function ProductReviews({ summary, reviews }: Props) {
  return (
    <div className="reviews-content">
      <div className="reviews-header">
        <div className="rating-overview">
          <div className="average-score">
            <div className="score-display">{summary.average.toFixed(1)}</div>
            <div className="score-stars">
              <StarRating value={summary.average} />
            </div>
            <div className="total-reviews">
              {summary.total} đánh giá của khách hàng
            </div>
          </div>

          <div className="rating-distribution">
            {STARS.map((star) => {
              const count = summary.distribution[star];
              const percent = summary.total ? (count / summary.total) * 100 : 0;
              return (
                <div key={star} className="rating-row">
                  <span className="stars-label">{star}★</span>
                  <div className="progress-container">
                    <div
                      className="progress-fill"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="count-label">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="write-review-cta">
          <h4>Chia sẻ trải nghiệm của bạn</h4>
          <p>Chỉ khách hàng đã nhận sản phẩm mới có thể đánh giá</p>
          {/* TODO: chỉ hiện khi đủ điều kiện (đơn DELIVERED, chưa review sản phẩm này - BR-019) */}
          <button className="btn review-btn" type="button">
            Viết đánh giá
          </button>
        </div>
      </div>

      <div className="customer-reviews-list">
        {reviews.length === 0 && <p>Chưa có đánh giá nào.</p>}
        {reviews.map((r) => (
          <div key={r.id} className="review-card">
            <div className="reviewer-profile">
              {r.avatarUrl ? (
                <img
                  src={r.avatarUrl}
                  alt={r.reviewerName}
                  className="profile-pic"
                />
              ) : (
                <div
                  className="profile-pic d-flex align-items-center justify-content-center bg-secondary text-white"
                  style={{ width: 48, height: 48, borderRadius: "50%" }}
                >
                  {r.reviewerName.charAt(0)}
                </div>
              )}
              <div className="profile-details">
                <div className="customer-name">{r.reviewerName}</div>
                <div className="review-meta">
                  <div className="review-stars">
                    <StarRating value={r.rating} />
                  </div>
                  <span className="review-date">{formatDate(r.createdAt)}</span>
                </div>
              </div>
            </div>
            <div className="review-text">
              <p>{r.comment}</p>
            </div>
          </div>
        ))}

        <div className="load-more-section">
          {/* TODO: phân trang review từ API (FR-055) */}
          <button className="btn load-more-reviews" type="button">
            Xem thêm đánh giá
          </button>
        </div>
      </div>
    </div>
  );
}
