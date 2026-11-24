import type { ChatMessage } from "../types";

interface Props {
  message: ChatMessage;
  mine: boolean;
  onRetry: (id: ChatMessage["id"]) => void;
}

export default function MessageBubble({ message, mine, onRetry }: Props) {
  const time = new Date(message.createdAt).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`chat-msg ${mine ? "chat-msg--mine" : ""}`}>
      {/* React tự escape nội dung => không bị XSS; white-space: pre-wrap giữ xuống dòng */}
      <div
        className={`chat-msg__bubble ${message.delivery === "failed" ? "chat-msg__bubble--failed" : ""}`}
      >
        {message.content}
      </div>
      <div className="chat-msg__meta">
        <span>{time}</span>
        {mine && message.delivery === "sending" && <span> · Đang gửi...</span>}
        {mine && message.delivery === "failed" && (
          <span className="text-danger">
            {" · Gửi lỗi · "}
            <button
              type="button"
              className="chat-msg__retry"
              onClick={() => onRetry(message.id)}
            >
              Gửi lại
            </button>
          </span>
        )}
        {mine && message.delivery === "sent" && (
          <span> · {message.isRead ? "Đã xem" : "Đã gửi"}</span>
        )}
      </div>
    </div>
  );
}
