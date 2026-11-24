import { Link } from "react-router-dom";
import { formatVND } from "../../../utils/format";
import type { CartItem } from "../types";

interface Props {
  item: CartItem;
  onQuantityChange: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export default function CartItemRow({
  item,
  onQuantityChange,
  onRemove,
}: Props) {
  const max = Math.max(item.availableQuantity, 1);
  const change = (q: number) =>
    onQuantityChange(item.id, Math.min(Math.max(1, q), max));

  return (
    <div className="cart-item">
      <div className="row align-items-center">
        <div className="col-lg-6 col-12 mt-3 mt-lg-0 mb-lg-0 mb-3">
          <div className="product-info d-flex align-items-center">
            <div className="product-image">
              <img
                src={item.imageUrl}
                alt={item.productName}
                className="img-fluid"
                loading="lazy"
              />
            </div>
            <div className="product-details">
              <h6 className="product-title">
                <Link to={`/products/${item.productSlug}`}>
                  {item.productName}
                </Link>
              </h6>
              <div className="product-meta">
                <span className="product-color">Màu: {item.colorName}</span>
                <span className="product-size">Size: {item.sizeName}</span>
              </div>
              <div className="text-muted small">SKU: {item.sku}</div>
              {!item.isPurchasable && (
                <div className="text-danger small">
                  Sản phẩm hiện không khả dụng, vui lòng xóa khỏi giỏ hàng.
                </div>
              )}
              <button
                className="remove-item"
                type="button"
                onClick={() => onRemove(item.id)}
              >
                <i className="bi bi-trash" /> Xóa
              </button>
            </div>
          </div>
        </div>

        <div className="col-lg-2 col-12 mt-3 mt-lg-0 text-center">
          <div className="price-tag">
            <span className="current-price">{formatVND(item.unitPrice)}</span>
          </div>
        </div>

        <div className="col-lg-2 col-12 mt-3 mt-lg-0 text-center">
          <div className="quantity-selector">
            <button
              className="quantity-btn decrease"
              type="button"
              onClick={() => change(item.quantity - 1)}
            >
              <i className="bi bi-dash" />
            </button>
            <input
              type="number"
              className="quantity-input"
              value={item.quantity}
              min={1}
              max={max}
              onChange={(e) => change(Number(e.target.value))}
            />
            <button
              className="quantity-btn increase"
              type="button"
              onClick={() => change(item.quantity + 1)}
            >
              <i className="bi bi-plus" />
            </button>
          </div>
        </div>

        <div className="col-lg-2 col-12 mt-3 mt-lg-0 text-center">
          <div className="item-total">
            <span>{formatVND(item.unitPrice * item.quantity)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
