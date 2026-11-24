import { useMemo, useState } from "react";
import StarRating from "../../../components/common/StarRating";
import { formatVND } from "../../../utils/format";
import type { ProductDetail } from "../types";
import "../../../styles/variant-option.css";

const benefits = [
  {
    icon: "bi-credit-card",
    text: "Thanh toán qua VNPay hoặc khi nhận hàng (COD)",
  },
  { icon: "bi-truck", text: "Phí vận chuyển được tính ở bước thanh toán" },
  { icon: "bi-headset", text: "Chat với cửa hàng để được tư vấn chọn size" },
];

export default function ProductInfo({ product }: { product: ProductDetail }) {
  const [colorId, setColorId] = useState<number | null>(
    product.colors[0]?.id ?? null,
  );
  const [sizeId, setSizeId] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState<string | null>(null);

  const selectedVariant = useMemo(
    () =>
      product.variants.find(
        (v) => v.colorId === colorId && v.sizeId === sizeId,
      ),
    [product.variants, colorId, sizeId],
  );

  const isSizeAvailable = (id: number) =>
    product.variants.some(
      (v) =>
        v.colorId === colorId && v.sizeId === id && v.availableQuantity > 0,
    );

  const maxQuantity = selectedVariant?.availableQuantity ?? 1;
  const price = selectedVariant?.price ?? product.basePrice;

  const selectColor = (id: number) => {
    const sizeStillValid = product.variants.some(
      (v) => v.colorId === id && v.sizeId === sizeId && v.availableQuantity > 0,
    );
    setColorId(id);
    if (!sizeStillValid) setSizeId(null);
    setQuantity(1);
    setMessage(null);
  };

  const selectSize = (id: number) => {
    setSizeId(id);
    setQuantity(1);
    setMessage(null);
  };

  const changeQuantity = (value: number) =>
    setQuantity(Math.min(Math.max(1, value), maxQuantity));

  const handleAddToCart = () => {
    if (!selectedVariant)
      return setMessage("Vui lòng chọn màu sắc và kích thước.");
    if (selectedVariant.availableQuantity <= 0)
      return setMessage("Phân loại này đã hết hàng.");
    // TODO: chưa đăng nhập -> chuyển tới /login (CF-1); đã đăng nhập -> POST /api/cart/items { variantId, quantity }
    setMessage(
      `(Mock) Đã thêm ${quantity} sản phẩm, variant #${selectedVariant.id}`,
    );
  };

  return (
    <div className="product-details">
      <div className="product-badge-container">
        <span className="badge-category">{product.categoryName}</span>
        <div className="rating-group">
          <div className="stars">
            <StarRating value={product.ratingAverage} />
          </div>
          <span className="review-text">({product.ratingCount} đánh giá)</span>
        </div>
      </div>

      <h1 className="product-name">{product.name}</h1>

      <div className="pricing-section">
        <div className="price-display">
          <span className="sale-price">{formatVND(price)}</span>
        </div>
      </div>

      <div className="availability-status">
        {selectedVariant ? (
          selectedVariant.availableQuantity > 0 ? (
            <>
              <div className="stock-indicator">
                <i className="bi bi-check-circle-fill" />{" "}
                <span className="stock-text">Còn hàng</span>
              </div>
              <div className="quantity-left">
                Còn lại {selectedVariant.availableQuantity} sản phẩm
              </div>
            </>
          ) : (
            <div className="stock-indicator">
              <span className="stock-text text-danger">Hết hàng</span>
            </div>
          )
        ) : (
          <div className="quantity-left">
            Vui lòng chọn màu sắc và kích thước
          </div>
        )}
      </div>

      <div className="variant-color-section mb-3">
        <h6>Màu sắc</h6>
        <div className="d-flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <div
              key={c.id}
              className={`variant-option ${c.id === colorId ? "active" : ""}`}
              onClick={() => selectColor(c.id)}
            >
              <span
                className="variant-swatch"
                style={{ backgroundColor: c.hexCode }}
              />
              {c.name}
            </div>
          ))}
        </div>
      </div>

      <div className="variant-size-section mb-3">
        <h6>Kích thước (EU)</h6>
        <div className="d-flex flex-wrap gap-2">
          {product.sizes.map((s) => {
            const available = isSizeAvailable(s.id);
            return (
              <div
                key={s.id}
                className={`variant-option ${s.id === sizeId ? "active" : ""} ${available ? "" : "disabled"}`}
                onClick={() => available && selectSize(s.id)}
              >
                {s.name}
              </div>
            );
          })}
        </div>
      </div>

      <div className="purchase-section">
        <div className="quantity-control">
          <label className="control-label">Số lượng:</label>
          <div className="quantity-input-group">
            <div className="quantity-selector">
              <button
                className="quantity-btn decrease"
                type="button"
                onClick={() => changeQuantity(quantity - 1)}
              >
                <i className="bi bi-dash" />
              </button>
              <input
                type="number"
                className="quantity-input"
                value={quantity}
                min={1}
                max={maxQuantity}
                onChange={(e) => changeQuantity(Number(e.target.value))}
              />
              <button
                className="quantity-btn increase"
                type="button"
                onClick={() => changeQuantity(quantity + 1)}
              >
                <i className="bi bi-plus" />
              </button>
            </div>
          </div>
        </div>

        <div className="action-buttons">
          <button
            className="btn primary-action"
            type="button"
            onClick={handleAddToCart}
          >
            <i className="bi bi-bag-plus" /> Thêm vào giỏ
          </button>
        </div>
        {message && <p className="mt-2 mb-0 text-danger small">{message}</p>}
      </div>

      <div className="benefits-list">
        {benefits.map((b) => (
          <div key={b.text} className="benefit-item">
            <i className={`bi ${b.icon}`} /> <span>{b.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
