import type { ChatMessage, ChatRole, ConnectionState } from "../types";
import MessageInput from "./MessageInput";
import MessageList from "./MessageList";

interface Props {
  messages: ChatMessage[];
  viewerRole: ChatRole;
  connection: ConnectionState;
  loading: boolean;
  error: string | null;
  onSend: (content: string) => void;
  onRetry: (id: ChatMessage["id"]) => void;
}

export default function ChatWindow({
  messages,
  viewerRole,
  connection,
  loading,
  error,
  onSend,
  onRetry,
}: Props) {
  const showBanner = !loading && !error && connection !== "connected";

  return (
    <div className="chat-window">
      {showBanner && (
        <div className="chat-banner">
          {connection === "connecting"
            ? "Đang kết nối..."
            : "Mất kết nối. Đang thử kết nối lại..."}
        </div>
      )}

      <div className="chat-window__body">
        {loading && <p className="chat-empty">Đang tải tin nhắn...</p>}
        {!loading && error && <p className="chat-empty text-danger">{error}</p>}
        {!loading && !error && messages.length === 0 && (
          <p className="chat-empty">
            Hãy gửi tin nhắn đầu tiên để được cửa hàng tư vấn.
          </p>
        )}
        {!loading && !error && messages.length > 0 && (
          <MessageList
            messages={messages}
            viewerRole={viewerRole}
            onRetry={onRetry}
          />
        )}
      </div>

      <MessageInput
        disabled={loading || !!error || connection !== "connected"}
        onSend={onSend}
      />
    </div>
  );
}
