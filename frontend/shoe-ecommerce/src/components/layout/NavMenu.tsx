import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { brands, categories } from "../../features/product/mockData";

interface NavGroup {
  key: string;
  label: string;
  to: string;
  items: { label: string; to: string }[];
}

// TODO: thay bằng dữ liệu từ API (categories, brands)
const navGroups: NavGroup[] = [
  ...categories.map((c) => ({
    key: c.slug,
    label: c.name,
    to: `/products?category=${c.slug}`,
    items: (c.children ?? []).map((ch) => ({
      label: ch.name,
      to: `/products?category=${ch.slug}`,
    })),
  })),
  {
    key: "brands",
    label: "Thương hiệu",
    to: "/products",
    items: brands.map((b) => ({
      label: b.name,
      to: `/products?brand=${b.slug}`,
    })),
  },
];

export default function NavMenu({ onNavigate }: { onNavigate: () => void }) {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className="header-nav">
      <div className="container-fluid container-xl position-relative">
        <nav id="navmenu" className="navmenu">
          <ul>
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? "active" : "")}
                onClick={onNavigate}
              >
                Trang chủ
              </NavLink>
            </li>

            {navGroups.map((group) => {
              const isOpen = openKey === group.key;
              return (
                <li key={group.key} className="dropdown">
                  <Link
                    to={group.to}
                    className={isOpen ? "active" : ""}
                    onClick={onNavigate}
                  >
                    <span>{group.label}</span>
                    <i
                      className="bi bi-chevron-down toggle-dropdown"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setOpenKey(isOpen ? null : group.key);
                      }}
                    />
                  </Link>
                  <ul className={isOpen ? "dropdown-active" : ""}>
                    {group.items.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} onClick={onNavigate}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
