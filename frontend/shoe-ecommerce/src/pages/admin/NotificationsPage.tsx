import { useState } from "react";
import { formatDateTime } from "../../utils/format";
import { PageHeader, Tabs } from "../../features/admin/components/ui";
import { notifications } from "../../features/admin/mockData";
import { NOTI_META, TONE_HEX } from "../../features/admin/constants";

export default function NotificationsPage() {
  const [list, setList] = useState(notifications);
  const [tab, setTab] = useState<"ALL" | "UNREAD">("ALL");

  const unread = list.filter((n) => !n.isRead).length;
  const rows = tab === "ALL" ? list : list.filter((n) => !n.isRead);

  const read = (id: number) =>
    setList((l) => l.map((n) => (n.id === id ? { ...n, isRead: true } : n)));

  const readAll = () => setList((l) => l.map((n) => ({ ...n, isRead: true })));

  return (
    <>
      <PageHeader
        title="Thông báo"
        subtitle="Sự kiện hệ thống dành cho Admin"
        action={
          <button
            className="adm-btn soft"
            disabled={unread === 0}
            onClick={readAll}
          >
            <i className="bi bi-check2-all" />
            Đánh dấu tất cả đã đọc
          </button>
        }
      />

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "ALL", label: "Tất cả", count: list.length },
          { value: "UNREAD", label: "Chưa đọc", count: unread },
        ]}
      />

      <div className="adm-card">
        {rows.length === 0 ? (
          <div className="adm-empty">Không có thông báo nào</div>
        ) : (
          <div className="adm-noti-list">
            {rows.map((n) => {
              const meta = NOTI_META[n.type];
              return (
                <div
                  key={n.id}
                  className={`adm-noti-item${n.isRead ? "" : " unread"}`}
                  onClick={() => !n.isRead && read(n.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === " ") && !n.isRead) {
                      e.preventDefault();
                      read(n.id);
                    }
                  }}
                >
                  <div
                    className={`ico ${meta.tone}`}
                    style={{ borderColor: TONE_HEX[meta.tone] }}
                  >
                    <i className={`bi ${meta.icon}`} />
                  </div>
                  <div className="adm-noti-body">
                    <div className="adm-noti-top">
                      <b>{n.title}</b>
                      <span className="adm-muted">
                        {formatDateTime(n.createdAt)}
                      </span>
                    </div>
                    <p>{n.content}</p>
                  </div>
                  {!n.isRead && (
                    <button
                      type="button"
                      className="adm-btn soft sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        read(n.id);
                      }}
                    >
                      Đã đọc
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
