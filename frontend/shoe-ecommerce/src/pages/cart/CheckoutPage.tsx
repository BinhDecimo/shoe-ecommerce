import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageTitle from "../../components/common/PageTitle";
import { mockAddresses } from "../../features/address/mockData";
import { type AddressFormValues, emptyAddressForm, type AddressFormErrors } from "../../features/address/types";
import { validateAddressForm } from "../../features/address/utils";
import { mockCartItems } from "../../features/cart/mockData";
import AddressSelector from "../../features/checkout/components/AddressSelector";
import CheckoutSection from "../../features/checkout/components/CheckoutSection";
import OrderSummary from "../../features/checkout/components/OrderSummary";
import PaymentMethodSection from "../../features/checkout/components/PaymentMethodSection";
import ShippingMethodSection from "../../features/checkout/components/ShippingMethodSection";
import { shippingOptions, mockApplyVoucher } from "../../features/checkout/mockData";
import type { ShippingMethodCode, PaymentMethodCode, AppliedVoucher } from "../../features/checkout/types";
import { formatVND } from "../../utils/format";
import { usePageClass } from "../../utils/usePageClass";


export default function CheckoutPage() {
  usePageClass("checkout-page");
  const navigate = useNavigate();

  // TODO: GET /api/checkout/summary (server revalidate giỏ hàng - UC-015)
  const items = mockCartItems.filter((i) => i.isPurchasable);
  const addresses = mockAddresses;

  const [addressId, setAddressId] = useState<number | "new">(
    addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? "new",
  );
  const [newAddress, setNewAddress] =
    useState<AddressFormValues>(emptyAddressForm);
  const [addressErrors, setAddressErrors] = useState<AddressFormErrors>({});
  const [saveNew, setSaveNew] = useState(false);

  // Chỉ có 1 phương thức thì chọn sẵn (UC-046 1a)
  const [shippingCode, setShippingCode] = useState<ShippingMethodCode | null>(
    shippingOptions.length === 1 ? shippingOptions[0].code : null,
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("COD");
  const [vouchers, setVouchers] = useState<AppliedVoucher[]>([]);
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const discount = Math.min(
    vouchers.reduce((sum, v) => sum + v.discountAmount, 0),
    subtotal,
  );
  const shippingFee =
    shippingOptions.find((o) => o.code === shippingCode)?.fee ?? null;
  const total = subtotal - discount + (shippingFee ?? 0);

  const applyVoucher = async (code: string) => {
    const result = await mockApplyVoucher(code, subtotal, vouchers);
    if (result.voucher) setVouchers((list) => [...list, result.voucher!]);
    return result.error ?? null;
  };

  const removeVoucher = (code: string) =>
    setVouchers((list) => list.filter((v) => v.code !== code));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (addressId === "new") {
      const errors = validateAddressForm(newAddress);
      setAddressErrors(errors);
      if (Object.keys(errors).length > 0)
        return setFormError("Vui lòng kiểm tra lại địa chỉ giao hàng.");
    }
    if (!shippingCode)
      return setFormError("Vui lòng chọn phương thức vận chuyển.");

    setSubmitting(true); // chống bấm 2 lần (idempotency: TBD-28)
    /**
     * TODO: POST /api/orders
     * { addressId | newAddress(+saveNew), shippingMethodCode, paymentMethod, voucherCodes, customerNote, idempotencyKey }
     * - COD: backend tạo đơn CONFIRMED -> chuyển sang trang đơn hàng.
     * - VNPAY: backend trả paymentUrl -> window.location.href = paymentUrl.
     * Backend tính lại toàn bộ số tiền, không tin số liệu từ client (BR-008, BR-013).
     */
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitting(false);
    navigate("/account/orders");
  };

  if (items.length === 0) {
    return (
      <div className="container text-center py-5">
        <h4>Chưa có sản phẩm để thanh toán</h4>
        <Link to="/products" className="btn btn-dark mt-3">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <>
      <PageTitle
        title="Thanh toán"
        crumbs={[
          { label: "Trang chủ", to: "/" },
          { label: "Giỏ hàng", to: "/cart" },
          { label: "Thanh toán" },
        ]}
      />

      <section id="checkout" className="checkout section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row">
            <div className="col-lg-7">
              <div className="checkout-container">
                <form
                  className="checkout-form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <CheckoutSection number={1} title="Địa chỉ giao hàng">
                    <AddressSelector
                      addresses={addresses}
                      selectedId={addressId}
                      onSelect={setAddressId}
                      newValues={newAddress}
                      newErrors={addressErrors}
                      onNewChange={(patch) =>
                        setNewAddress((v) => ({ ...v, ...patch }))
                      }
                      saveNew={saveNew}
                      onSaveNewChange={setSaveNew}
                    />
                  </CheckoutSection>

                  <CheckoutSection number={2} title="Phương thức vận chuyển">
                    <ShippingMethodSection
                      options={shippingOptions}
                      value={shippingCode}
                      onChange={setShippingCode}
                    />
                  </CheckoutSection>

                  <CheckoutSection number={3} title="Phương thức thanh toán">
                    <PaymentMethodSection
                      value={paymentMethod}
                      onChange={setPaymentMethod}
                    />
                  </CheckoutSection>

                  <CheckoutSection number={4} title="Xác nhận & Đặt hàng">
                    <div className="form-group mb-3">
                      <label htmlFor="customer-note" className="form-label">
                        Ghi chú cho đơn hàng (không bắt buộc)
                      </label>
                      <textarea
                        id="customer-note"
                        className="form-control"
                        rows={3}
                        placeholder="Ví dụ: Giao giờ hành chính"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                      />
                    </div>

                    {formError && (
                      <div className="alert alert-danger py-2">{formError}</div>
                    )}

                    <div className="place-order-container">
                      <button
                        type="submit"
                        className="btn btn-primary place-order-btn"
                        disabled={submitting}
                      >
                        <span className="btn-text">
                          {submitting ? "Đang xử lý..." : "Đặt hàng"}
                        </span>
                        <span className="btn-price">{formatVND(total)}</span>
                      </button>
                    </div>
                  </CheckoutSection>
                </form>
              </div>
            </div>

            <div className="col-lg-5">
              <OrderSummary
                items={items}
                subtotal={subtotal}
                discount={discount}
                shippingFee={shippingFee}
                total={total}
                vouchers={vouchers}
                onApplyVoucher={applyVoucher}
                onRemoveVoucher={removeVoucher}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
