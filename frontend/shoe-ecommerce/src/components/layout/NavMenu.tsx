import { useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { buildCategoryTree } from "../../features/product/catalogUtils";
import { useCatalogOptions } from "../../features/product/hooks/useCatalogOptions";

interface NavGroup {
  key: string;
  label: string;
  to: string;
  items: { label: string; to: string }[];
}

export default function NavMenu({ onNavigate }: { onNavigate: () => void }) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const catalogQuery = useCatalogOptions();

  const navGroups = useMemo<NavGroup[]>(() => {
    if (!catalogQuery.data) {
      return [];
    }

    const categories = buildCategoryTree(catalogQuery.data.categories);

    return [
      ...categories.map((category) => ({
        key: `category-${category.id}`,
        label: category.name,
        to: `/products?categoryId=${category.id}`,
        items: (category.children ?? []).map((child) => ({
          label: child.name,
          to: `/products?categoryId=${child.id}`,
        })),
      })),
      {
        key: "brands",
        label: "Thương hiệu",
        to: "/products",
        items: catalogQuery.data.brands.map((brand) => ({
          label: brand.name,
          to: `/products?brandId=${brand.id}`,
        })),
      },
    ];
  }, [catalogQuery.data]);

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

            {catalogQuery.isLoading && (
              <li>
                <span>Đang tải danh mục...</span>
              </li>
            )}

            {catalogQuery.isError && (
              <li>
                <span>Không thể tải danh mục</span>
              </li>
            )}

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
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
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
