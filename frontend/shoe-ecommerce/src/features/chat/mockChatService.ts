import type {
  ChatHandlers,
  ChatMessage,
  ChatService,
  Conversation,
} from "./types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let nextId = 1;
const conversation: Conversation = { id: 1, customerId: 1, status: "OPEN" };
const store: ChatMessage[] = [
  {
    id: nextId++,
    conversationId: 1,
    senderId: 2,
    senderRole: "ADMIN",
    content: "Xin chào! Cửa hàng có thể giúp gì cho bạn?",
    isRead: false,
    createdAt: new Date().toISOString(),
    delivery: "sent",
  },
];
let activeHandlers: ChatHandlers | null = null;

export const mockChatService: ChatService = {
  async getOrCreateConversation() {
    await delay(300);
    return conversation;
  },

  async getHistory() {
    await delay(300);
    return store.map((m) => ({ ...m }));
  },

  async markAsRead() {
    store.forEach((m) => {
      if (m.senderRole === "ADMIN") m.isRead = true;
    });
  },

  async sendMessage(conversationId, content) {
    await delay(400);
    if (content.includes("[fail]")) throw new Error("Mock: gửi thất bại"); // để thử nút "Gửi lại"

    const saved: ChatMessage = {
      id: nextId++,
      conversationId,
      senderId: 1,
      senderRole: "CUSTOMER",
      content,
      isRead: false,
      createdAt: new Date().toISOString(),
      delivery: "sent",
    };
    store.push(saved);

    // Giả lập Admin trả lời (chỉ để xem giao diện nhận tin real-time)
    setTimeout(() => {
      const reply: ChatMessage = {
        id: nextId++,
        conversationId,
        senderId: 2,
        senderRole: "ADMIN",
        content: "Cảm ơn bạn! Cửa hàng sẽ phản hồi trong ít phút.",
        isRead: false,
        createdAt: new Date().toISOString(),
        delivery: "sent",
      };
      store.push(reply);
      activeHandlers?.onMessage({ ...reply });
    }, 1500);

    return { ...saved };
  },

  connect(_conversationId, handlers) {
    activeHandlers = handlers;
    handlers.onConnectionChange("connecting");
    const timer = setTimeout(
      () => handlers.onConnectionChange("connected"),
      500,
    );
    return () => {
      clearTimeout(timer);
      activeHandlers = null;
    };
  },
};
