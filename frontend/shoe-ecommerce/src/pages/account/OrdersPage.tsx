import { useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "../../components/common/Pagination";
import OrderCard from "../../features/order/components/OrderCard";
import { mockOrders } from "../../features/order/mockData";
import type { Order } from "../../features/order/types";

export default function OrdersPage() {
  // TODO: GET /api/orders?page= (đơn của chính user, mới nhất trước - UC-022)
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [page, setPage] = useState(1);

  // TODO: POST /api/orders/{id}/cancel { reason } -> backend kiểm tra điều kiện, nhả kho/voucher (UC-024)
  const cancelOrder = (orderId: number, reason: string) =>
    setOrders((list) =>
      list.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: "CANCELLED",
              canCancel: false,
              cancelledAt: new Date().toISOString(),
              cancellationReason: reason || null,
            }
          : o,
      ),
    );

  return (
    <div>
      <div className="section-header">
        <h2>Đơn hàng của tôi</h2>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-5">
          <p>Bạn chưa có đơn hàng nào.</p>
          <Link to="/products" className="btn btn-dark">
            Đến cửa hàng
          </Link>
        </div>
      ) : (
        <div className="orders-grid">
          {orders.map((order, i) => (
            <OrderCard
              key={order.id}
              order={order}
              onCancel={cancelOrder}
              delay={i * 100}
            />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={1} onChange={setPage} />
    </div>
  );
}
