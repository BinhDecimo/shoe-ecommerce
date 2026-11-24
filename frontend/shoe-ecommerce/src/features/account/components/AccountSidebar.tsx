import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";

const links = [
  { to: "/account/orders", icon: "bi-box-seam", label: "Đơn hàng của tôi" },
  { to: "/account/addresses", icon: "bi-geo-alt", label: "Địa chỉ giao hàng" },
  { to: "/account/profile", icon: "bi-person", label: "Thông tin cá nhân" },
];

export default function AccountSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <div className="mobile-menu d-lg-none mb-4">
        <button
          className="mobile-menu-toggle"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#profileMenu"
        >
          <i className="bi bi-grid" /> <span>Menu</span>
        </button>
      </div>

      <div className="profile-menu collapse d-lg-block" id="profileMenu">
        <div className="user-info">
          <div className="user-avatar">
            <img
              src={user?.avatarUrl ?? "/assets/img/person/person-m-5.webp"}
              alt={user?.fullName ?? "Avatar"}
              loading="lazy"
            />
            {user?.emailVerified && (
              <span className="status-badge">
                <i className="bi bi-shield-check" />
              </span>
            )}
          </div>
          <h4>{user?.fullName ?? user?.email}</h4>
          <div className="user-status">
            <span>{user?.email}</span>
          </div>
        </div>

        <nav className="menu-nav">
          <ul className="nav flex-column">
            {links.map((l) => (
              <li key={l.to} className="nav-item">
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                >
                  <i className={`bi ${l.icon}`} /> <span>{l.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="menu-footer">
            <a
              href="#"
              className="logout-link"
              onClick={async (e) => {
                e.preventDefault();
                await logout();
                navigate("/");
              }}
            >
              <i className="bi bi-box-arrow-right" /> <span>Đăng xuất</span>
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
