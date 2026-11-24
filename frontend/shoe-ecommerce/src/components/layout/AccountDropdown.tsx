import { Link, useNavigate } from "react-router-dom";
import { siteConfig } from "../../config/siteConfig";
import type { AuthUser } from "../../features/auth/types";

const accountLinks = [
  { to: "/account/profile", icon: "bi-person-circle", label: "Hồ sơ của tôi" },
  { to: "/account/addresses", icon: "bi-geo-alt", label: "Địa chỉ giao hàng" },
  { to: "/account/orders", icon: "bi-bag-check", label: "Đơn hàng của tôi" },
];

interface Props {
  user: AuthUser | null;
  onLogout: () => Promise<void>;
}

export default function AccountDropdown({ user, onLogout }: Props) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await onLogout();
    navigate("/");
  };

  return (
    <div className="dropdown account-dropdown">
      <button
        className="header-action-btn"
        data-bs-toggle="dropdown"
        aria-label="Tài khoản"
      >
        <i className="bi bi-person" />
      </button>
      <div className="dropdown-menu">
        <div className="dropdown-header">
          <h6>
            {user ? (
              <>
                Xin chào,{" "}
                <span className="sitename">{user.fullName ?? user.email}</span>
              </>
            ) : (
              <>
                Chào mừng đến với{" "}
                <span className="sitename">{siteConfig.name}</span>
              </>
            )}
          </h6>
          <p className="mb-0">Quản lý tài khoản &amp; đơn hàng</p>
        </div>

        {user ? (
          <>
            <div className="dropdown-body">
              {accountLinks.map((l) => (
                <Link
                  key={l.to}
                  className="dropdown-item d-flex align-items-center"
                  to={l.to}
                >
                  <i className={`bi ${l.icon} me-2`} />
                  <span>{l.label}</span>
                </Link>
              ))}
            </div>
            <div className="dropdown-footer">
              <button
                className="btn btn-outline-primary w-100"
                type="button"
                onClick={handleLogout}
              >
                Đăng xuất
              </button>
            </div>
          </>
        ) : (
          <div className="dropdown-footer">
            <Link to="/login" className="btn btn-primary w-100 mb-2">
              Đăng nhập
            </Link>
            <Link to="/register" className="btn btn-outline-primary w-100">
              Đăng ký
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
