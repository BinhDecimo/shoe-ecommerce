import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageTitle from "../../components/common/PageTitle";
import CartItemRow from "../../features/cart/components/CartItemRow";
import CartSummary from "../../features/cart/components/CartSummary";
import { mockCartItems } from "../../features/cart/mockData";
import type { CartItem } from "../../features/cart/types";
import { usePageClass } from "../../utils/usePageClass";


export default function CartPage() {
  usePageClass("cart-page");
  const [items, setItems] = useState<CartItem[]>(mockCartItems);

  const subtotal = useMemo(
    () =>
      items
        .filter((i) => i.isPurchasable)
        .reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
    [items],
  );
  const hasInvalidItem = items.some((i) => !i.isPurchasable);

  // TODO: PATCH /api/cart/items/{id} (server revalidate stock - UC-014/UC-015)
  const updateQuantity = (id: number, quantity: number) =>
    setItems((list) => list.map((i) => (i.id === id ? { ...i, quantity } : i)));

  // TODO: DELETE /api/cart/items/{id}
  const removeItem = (id: number) =>
    setItems((list) => list.filter((i) => i.id !== id));

  return (
    <>
      <PageTitle
        title="Giỏ hàng"
        crumbs={[{ label: "Trang chủ", to: "/" }, { label: "Giỏ hàng" }]}
      />

      <section id="cart" className="cart section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          {items.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-cart-x display-3" />
              <h4 className="mt-3">Giỏ hàng của bạn đang trống</h4>
              <Link to="/products" className="btn btn-dark mt-3">
                Tiếp tục mua sắm
              </Link>
            </div>
          ) : (
            <div className="row">
              <div className="col-lg-8">
                <div className="cart-items">
                  <div className="cart-header d-none d-lg-block">
                    <div className="row align-items-center">
                      <div className="col-lg-6">
                        <h5>Sản phẩm</h5>
                      </div>
                      <div className="col-lg-2 text-center">
                        <h5>Giá tiền</h5>
                      </div>
                      <div className="col-lg-2 text-center">
                        <h5>Số lượng</h5>
                      </div>
                      <div className="col-lg-2 text-center">
                        <h5>Thành tiền</h5>
                      </div>
                    </div>
                  </div>

                  {items.map((item) => (
                    <CartItemRow
                      key={item.id}
                      item={item}
                      onQuantityChange={updateQuantity}
                      onRemove={removeItem}
                    />
                  ))}
                </div>
              </div>

              <div className="col-lg-4 mt-4 mt-lg-0">
                <CartSummary
                  subtotal={subtotal}
                  canCheckout={!hasInvalidItem && subtotal > 0}
                />
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
