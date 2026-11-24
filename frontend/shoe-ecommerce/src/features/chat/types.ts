export type ChatRole = "CUSTOMER" | "ADMIN";
export type ConnectionState = "connecting" | "connected" | "disconnected";
export type DeliveryStatus = "sending" | "sent" | "failed"; // 'sending'/'failed' chỉ tồn tại phía client

// Khớp ERD: conversations
export interface Conversation {
  id: number;
  customerId: number;
  status: "OPEN" | "CLOSED";
}

// Khớp ERD: messages (is_read), thêm senderRole để UI biết bên nào gửi
export interface ChatMessage {
  id: number | string; // string = id tạm phía client khi đang gửi
  conversationId: number;
  senderId: number;
  senderRole: ChatRole;
  content: string;
  isRead: boolean;
  createdAt: string;
  delivery: DeliveryStatus;
}

export interface ChatHandlers {
  onMessage: (message: ChatMessage) => void;
  onConnectionChange: (state: ConnectionState) => void;
}

export interface ChatService {
  /** UC-027 bước 2: lấy cuộc trò chuyện OPEN hiện có hoặc tạo mới */
  getOrCreateConversation(): Promise<Conversation>;
  /** Lịch sử tin nhắn từ MySQL (FR-065). TODO: phân trang khi có nhiều tin */
  getHistory(conversationId: number): Promise<ChatMessage[]>;
  markAsRead(conversationId: number): Promise<void>;
  sendMessage(conversationId: number, content: string): Promise<ChatMessage>;
  /** Mở kết nối real-time, trả về hàm đóng kết nối */
  connect(conversationId: number, handlers: ChatHandlers): () => void;
}
