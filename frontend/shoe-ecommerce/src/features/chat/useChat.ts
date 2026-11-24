import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { chatService } from "./chatService";
import type { ChatMessage, Conversation, ConnectionState } from "./types";

/**
 * @param enabled  chỉ kết nối khi đã đăng nhập (FR-063)
 * @param isOpen   khung chat đang mở => tin nhắn mới coi như đã đọc (FR-069)
 */
export function useChat(enabled: boolean, isOpen: boolean) {
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [connection, setConnection] = useState<ConnectionState>("connecting");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Tải lịch sử + mở kết nối real-time
  useEffect(() => {
    if (!enabled) {
      setConversation(null);
      setMessages([]);
      return;
    }

    let cancelled = false;
    let disconnect: (() => void) | undefined;
    setLoading(true);
    setError(null);
    (async () => {
      try {
        const conv = await chatService.getOrCreateConversation();
        const history = await chatService.getHistory(conv.id);
        if (cancelled) return;
        setConversation(conv);
        setMessages(history);
        disconnect = chatService.connect(conv.id, {
          onConnectionChange: setConnection,
          // Chống trùng: server có thể gửi lại tin của chính mình qua WebSocket
          onMessage: (m) =>
            setMessages((list) =>
              list.some((x) => x.id === m.id) ? list : [...list, m],
            ),
        });
      } catch {
        if (!cancelled)
          setError("Không thể tải cuộc trò chuyện. Vui lòng thử lại sau.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      disconnect?.();
    };
  }, [enabled]);

  const unreadCount = useMemo(
    () => messages.filter((m) => m.senderRole === "ADMIN" && !m.isRead).length,
    [messages],
  );

  // Mở khung chat => đánh dấu đã đọc
  const conversationId = conversation?.id;
  useEffect(() => {
    if (!isOpen || conversationId === undefined || unreadCount === 0) return;
    setMessages((list) =>
      list.map((m) =>
        m.senderRole === "ADMIN" && !m.isRead ? { ...m, isRead: true } : m,
      ),
    );
    chatService.markAsRead(conversationId).catch(() => {
      /* thử lại ở lần mở sau */
    });
  }, [isOpen, conversationId, unreadCount]);

  const send = useCallback(
    async (content: string) => {
      if (conversationId === undefined) return;
      const tempId = `tmp-${Date.now()}`;
      const optimistic: ChatMessage = {
        id: tempId,
        conversationId,
        senderId: 0,
        senderRole: "CUSTOMER",
        content,
        isRead: false,
        createdAt: new Date().toISOString(),
        delivery: "sending",
      };
      setMessages((list) => [...list, optimistic]);

      try {
        const saved = await chatService.sendMessage(conversationId, content);
        setMessages((list) => {
          const rest = list.filter((m) => m.id !== tempId);
          return rest.some((m) => m.id === saved.id) ? rest : [...rest, saved];
        });
      } catch {
        // Không hiển thị là đã gửi khi thất bại (UC-027 E3a)
        setMessages((list) =>
          list.map((m) => (m.id === tempId ? { ...m, delivery: "failed" } : m)),
        );
      }
    },
    [conversationId],
  );

  const retry = useCallback(
    (id: ChatMessage["id"]) => {
      const failed = messages.find((m) => m.id === id);
      if (!failed) return;
      setMessages((list) => list.filter((m) => m.id !== id));
      void send(failed.content);
    },
    [messages, send],
  );

  return { messages, connection, loading, error, unreadCount, send, retry };
}
