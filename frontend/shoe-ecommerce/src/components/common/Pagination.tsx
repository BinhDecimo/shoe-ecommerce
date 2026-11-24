interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

function getPageItems(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const items: (number | "…")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) items.push("…");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < total - 1) items.push("…");
  items.push(total);
  return items;
}

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;

  const go = (e: React.MouseEvent, target: number) => {
    e.preventDefault();
    if (target >= 1 && target <= totalPages && target !== page)
      onChange(target);
  };

  return (
    <section id="category-pagination" className="category-pagination section">
      <div className="container">
        <nav className="d-flex justify-content-center" aria-label="Phân trang">
          <ul>
            <li>
              <a
                href="#"
                aria-label="Trang trước"
                onClick={(e) => go(e, page - 1)}
              >
                <i className="bi bi-arrow-left" />
                <span className="d-none d-sm-inline">Trước</span>
              </a>
            </li>
            {getPageItems(page, totalPages).map((item, idx) =>
              item === "…" ? (
                <li key={`ellipsis-${idx}`} className="ellipsis">
                  …
                </li>
              ) : (
                <li key={item}>
                  <a
                    href="#"
                    className={item === page ? "active" : ""}
                    onClick={(e) => go(e, item)}
                  >
                    {item}
                  </a>
                </li>
              ),
            )}
            <li>
              <a
                href="#"
                aria-label="Trang sau"
                onClick={(e) => go(e, page + 1)}
              >
                <span className="d-none d-sm-inline">Sau</span>
                <i className="bi bi-arrow-right" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
