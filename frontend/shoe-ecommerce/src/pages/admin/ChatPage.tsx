import { useEffect, useRef, useState } from "react";
import { formatDateTime } from "../../utils/format";
import { Badge, PageHeader } from "../../features/admin/components/ui";
import { conversations } from "../../features/admin/mockData";

/** UI mock. Khi nối WebSocket/STOMP (Phase 3) chỉ cần thay setConvs bằng message từ socket. */
export default function ChatPage() {
  const [convs, setConvs] = useState(conversations);
  const [activeId, setActiveId] = useState(conversations[0].id);
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const active = convs.find((c) => c.id === activeId)!;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [active.messages.length, activeId]);

  const open = (id: number) => {
    setActiveId(id);
    setConvs((l) => l.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t || active.status === "CLOSED") return;
    setConvs((l) =>
      l.map((c) =>
        c.id === activeId
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: Date.now(),
                  fromAdmin: true,
                  content: t,
                  at: new Date().toISOString(),
                },
              ],
            }
          : c,
      ),
    );
    setText("");
  };
  const toggleStatus = () =>
    setConvs((l) =>
      l.map((c) =>
        c.id === activeId
          ? { ...c, status: c.status === "OPEN" ? "CLOSED" : "OPEN" }
          : c,
      ),
    );

  return (
    <>
      <PageHeader
        title="Chat hỗ trợ"
        subtitle="Hộp thư tin nhắn từ khách hàng"
      />
      <div className="adm-card adm-chat">
        <div className="adm-conv">
          {convs.map((c) => (
            <button
              key={c.id}
              className={c.id === activeId ? "on" : ""}
              onClick={() => open(c.id)}
            >
              <div className="adm-avatar">{c.customerName.slice(-1)}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <b>{c.customerName}</b>
                <div
                  className="adm-muted"
                  style={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {c.messages[c.messages.length - 1].content}
                </div>
              </div>
              {c.unread > 0 && <Badge tone="pink">{c.unread}</Badge>}
            </button>
          ))}
        </div>
        <div className="adm-thread">
          <div className="adm-thread-h">
            <div>
              <b>{active.customerName}</b>{" "}
              <Badge tone={active.status === "OPEN" ? "green" : "gray"}>
                {active.status === "OPEN" ? "Đang mở" : "Đã đóng"}
              </Badge>
            </div>
            <button className="adm-btn soft sm" onClick={toggleStatus}>
              {active.status === "OPEN" ? "Đóng hội thoại" : "Mở lại"}
            </button>
          </div>
          <div className="adm-msgs">
            {active.messages.map((m) => (
              <div key={m.id} className={`adm-msg${m.fromAdmin ? " me" : ""}`}>
                {m.content}
                <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>
                  {formatDateTime(m.at)}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <form className="adm-send" onSubmit={send}>
            <input
              className="adm-in"
              placeholder={
                active.status === "CLOSED"
                  ? "Hội thoại đã đóng"
                  : "Nhập tin nhắn..."
              }
              disabled={active.status === "CLOSED"}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button
              className="adm-btn"
              disabled={!text.trim() || active.status === "CLOSED"}
            >
              <i className="bi bi-send-fill" />
              Gửi
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
