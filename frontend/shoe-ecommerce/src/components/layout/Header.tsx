import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "../../config/siteConfig";
import TopBar from "./TopBar";
import SearchForm from "./SearchForm";
import AccountDropdown from "./AccountDropdown";
import NavMenu from "./NavMenu";
import { useAuth } from "../../features/auth/useAuth";

export default function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const cartCount = 0; // TODO: lấy từ cart state/API (cần đăng nhập - BR-004)
  const { user, logout } = useAuth();

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-active", mobileNavOpen);
    return () => document.body.classList.remove("mobile-nav-active");
  }, [mobileNavOpen]);

  return (
    <header id="header" className="header sticky-top">
      <TopBar />

      <div className="main-header">
        <div className="container-fluid container-xl">
          <div className="d-flex py-3 align-items-center justify-content-between">
            <Link to="/" className="logo d-flex align-items-center">
              <h1 className="sitename">{siteConfig.name}</h1>
            </Link>

            <SearchForm className="desktop-search-form" />

            <div className="header-actions d-flex align-items-center justify-content-end">
              <button
                className="header-action-btn mobile-search-toggle d-xl-none"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#mobileSearch"
                aria-expanded="false"
                aria-controls="mobileSearch"
              >
                <i className="bi bi-search" />
              </button>

              <AccountDropdown user={user} onLogout={logout} />

              <Link
                to="/cart"
                className="header-action-btn"
                aria-label="Giỏ hàng"
              >
                <i className="bi bi-cart3" />
                {cartCount > 0 && <span className="badge">{cartCount}</span>}
              </Link>

              <i
                className={`mobile-nav-toggle d-xl-none bi me-0 ${mobileNavOpen ? "bi-x" : "bi-list"}`}
                onClick={() => setMobileNavOpen((v) => !v)}
              />
            </div>
          </div>
        </div>
      </div>

      <NavMenu onNavigate={() => setMobileNavOpen(false)} />

      <div className="collapse" id="mobileSearch">
        <div className="container">
          <SearchForm />
        </div>
      </div>
    </header>
  );
}
