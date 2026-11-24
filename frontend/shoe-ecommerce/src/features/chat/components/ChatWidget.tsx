import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import { useChat } from "../useChat";
import ChatWindow from "./ChatWindow";
import "../../../styles/chat.css";

const CONNECTION_LABEL = {
  connecting: "Đang kết nối...",
  connected: "Đã kết nối",
  disconnected: "Mất kết nối",
} as const;

export default function ChatWidget() {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const isCustomer = isAuthenticated && user?.role === "CUSTOMER";
  const chat = useChat(isCustomer, open);

  // Admin dùng hộp thư chat riêng ở khu vực quản trị (UC-043), không hiện widget này
  if (user?.role === "ADMIN") return null;

  return (
    <>
      {open && (
        <div
          className="chat-panel"
          role="dialog"
          aria-label="Chat với cửa hàng"
        >
          <div className="chat-panel__header">
            <div>
              <strong>Chat với cửa hàng</strong>
              {isCustomer && (
                <small
                  className={`chat-status chat-status--${chat.connection}`}
                >
                  {CONNECTION_LABEL[chat.connection]}
                </small>
              )}
            </div>
            <button
              type="button"
              className="chat-panel__close"
              onClick={() => setOpen(false)}
              aria-label="Đóng khung chat"
            >
              <i className="bi bi-x-lg" />
            </button>
          </div>

          {isCustomer ? (
            <ChatWindow
              messages={chat.messages}
              viewerRole="CUSTOMER"
              connection={chat.connection}
              loading={chat.loading}
              error={chat.error}
              onSend={chat.send}
              onRetry={chat.retry}
            />
          ) : (
            <div className="chat-guest">
              <i className="bi bi-chat-dots display-4" />
              <p>Vui lòng đăng nhập để nhắn tin với cửa hàng.</p>
              <Link
                to="/login"
                state={{ from: location }}
                className="btn btn-dark"
                onClick={() => setOpen(false)}
              >
                Đăng nhập
              </Link>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        className="chat-launcher"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Đóng khung chat" : "Mở khung chat"}
      >
        <i className={`bi ${open ? "bi-chevron-down" : "bi-chat-dots-fill"}`} />
        {!open && chat.unreadCount > 0 && (
          <span className="chat-launcher__badge">
            {chat.unreadCount > 9 ? "9+" : chat.unreadCount}
          </span>
        )}
      </button>
    </>
  );
}
