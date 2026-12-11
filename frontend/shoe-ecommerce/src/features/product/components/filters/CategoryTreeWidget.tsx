import type { MouseEvent } from "react";
import type { ApiCategory } from "../../types";

interface Props {
  categories: ApiCategory[];
  activeId: number | null;
  onSelect: (id: number | null) => void;
}

export default function CategoryTreeWidget({
  categories,
  activeId,
  onSelect,
}: Props) {
  const select = (event: MouseEvent<HTMLAnchorElement>, id: number | null) => {
    event.preventDefault();
    onSelect(id);
  };

  return (
    <div className="product-categories-widget widget-item">
      <h3 className="widget-title">Danh mục</h3>
      <ul className="category-tree list-unstyled mb-0">
        <li className="category-item">
          <a
            href="#"
            className={`category-link ${activeId === null ? "fw-bold" : ""}`}
            onClick={(event) => select(event, null)}
          >
            Tất cả sản phẩm
          </a>
        </li>

        {categories.map((parent) => {
          const targetId = `category-sub-${parent.id}`;

          return (
            <li key={parent.id} className="category-item">
              <div
                className="d-flex justify-content-between align-items-center category-header collapsed"
                data-bs-toggle="collapse"
                data-bs-target={`#${targetId}`}
                aria-expanded="false"
                aria-controls={targetId}
              >
                <a
                  href="#"
                  className={`category-link ${activeId === parent.id ? "fw-bold" : ""}`}
                  onClick={(event) => select(event, parent.id)}
                >
                  {parent.name}
                </a>
                <span className="category-toggle">
                  <i className="bi bi-chevron-down" />
                  <i className="bi bi-chevron-up" />
                </span>
              </div>

              <ul
                id={targetId}
                className="subcategory-list list-unstyled collapse ps-3 mt-2"
              >
                {parent.children?.map((child) => (
                  <li key={child.id}>
                    <a
                      href="#"
                      className={`subcategory-link ${activeId === child.id ? "fw-bold" : ""}`}
                      onClick={(event) => select(event, child.id)}
                    >
                      {child.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
