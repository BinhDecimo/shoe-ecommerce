import type { Category } from "../../types";

interface Props {
  categories: Category[];
  activeSlug: string | null;
  onSelect: (slug: string | null) => void;
}

export default function CategoryTreeWidget({
  categories,
  activeSlug,
  onSelect,
}: Props) {
  const select = (e: React.MouseEvent, slug: string | null) => {
    e.preventDefault();
    onSelect(slug);
  };

  return (
    <div className="product-categories-widget widget-item">
      <h3 className="widget-title">Danh mục</h3>
      <ul className="category-tree list-unstyled mb-0">
        <li className="category-item">
          <a
            href="#"
            className={`category-link ${activeSlug === null ? "fw-bold" : ""}`}
            onClick={(e) => select(e, null)}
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
                  className="category-link"
                  onClick={(e) => e.preventDefault()}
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
                      className={`subcategory-link ${activeSlug === child.slug ? "fw-bold" : ""}`}
                      onClick={(e) => select(e, child.slug)}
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
