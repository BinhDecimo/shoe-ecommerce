import { useEffect, useRef } from "react";
import type { ChatMessage, ChatRole } from "../types";
import MessageBubble from "./MessageBubble";

interface Props {
  messages: ChatMessage[];
  viewerRole: ChatRole;
  onRetry: (id: ChatMessage["id"]) => void;
}

export default function MessageList({ messages, viewerRole, onRetry }: Props) {
  const listRef = useRef<HTMLDivElement>(null);

  // Tự cuộn xuống tin mới nhất (cuộn trong khung chat, không làm trôi cả trang)
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  return (
    <div className="chat-list" ref={listRef} aria-live="polite">
      {messages.map((m) => (
        <MessageBubble
          key={m.id}
          message={m}
          mine={m.senderRole === viewerRole}
          onRetry={onRetry}
        />
      ))}
    </div>
  );
}
