import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import "../styles/admin.css";
import { useAuth } from "../features/auth/useAuth";
import { ADMIN_NAV } from "../features/admin/constants";
import { notifications } from "../features/admin/mockData";

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const unread = notifications.filter((n) => !n.isRead).length;
  const name = user?.fullName ?? user?.email ?? "Admin";

  return (
    <div className={`adm${open ? " open" : ""}`}>
      <aside className="adm-side">
        <div className="adm-brand">
          <i className="bi bi-lightning-charge-fill" />
          SportShoe
        </div>
        <nav className="adm-nav" onClick={() => setOpen(false)}>
          {ADMIN_NAV.map((g) => (
            <div key={g.title}>
              <div className="adm-navtitle">{g.title}</div>
              {g.items.map((it) => (
                <NavLink key={it.to} to={it.to} end={"end" in it && it.end}>
                  <i className={`bi ${it.icon}`} />
                  {it.label}
                  {it.to.endsWith("notifications") && unread > 0 && (
                    <span className="dot">{unread}</span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <div className="adm-shade" onClick={() => setOpen(false)} />

      <div className="adm-main">
        <header className="adm-top">
          <button
            className="adm-iconbtn adm-burger"
            onClick={() => setOpen(true)}
            aria-label="Mở menu"
          >
            <i className="bi bi-list" />
          </button>
          <div className="grow">
            <b>Xin chào, {name} 👋</b>
          </div>
          <Link to="/" className="adm-iconbtn" title="Về cửa hàng">
            <i className="bi bi-shop" />
          </Link>
          <Link
            to="/admin/notifications"
            className="adm-iconbtn"
            title="Thông báo"
          >
            <i className="bi bi-bell-fill" />
            {unread > 0 && <span className="n">{unread}</span>}
          </Link>
          <div className="adm-user">
            <div className="adm-avatar">{name.charAt(0).toUpperCase()}</div>
            <button
              className="adm-btn soft sm"
              onClick={async () => {
                await logout();
                navigate("/login");
              }}
            >
              <i className="bi bi-box-arrow-right" />
              Đăng xuất
            </button>
          </div>
        </header>
        <main className="adm-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
