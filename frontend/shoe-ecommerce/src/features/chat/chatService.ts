import { mockChatService } from "./mockChatService";
import type { ChatService } from "./types";

// TODO: đổi sang bản thật (REST + WebSocket/STOMP) khi backend sẵn sàng
export const chatService: ChatService = mockChatService;
