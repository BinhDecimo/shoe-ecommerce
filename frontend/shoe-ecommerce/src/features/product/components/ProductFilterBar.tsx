import { useEffect, useState } from "react";
import { formatVND } from "../../../utils/format";
import { PRICE_LIMIT, SORT_OPTIONS } from "../constants";
import type { CatalogOptions, ProductFilters, SortOption } from "../types";
import { flattenCategories } from "../utils";

interface Props {
  filters: ProductFilters;
  catalog: CatalogOptions;
  onChange: (patch: Partial<ProductFilters>) => void;
  onClear: () => void;
}

interface Tag {
  key: string;
  label: string;
  onRemove: () => void;
}

function buildTags({
  filters,
  catalog,
  onChange,
}: Omit<Props, "onClear">): Tag[] {
  const tags: Tag[] = [];

  if (filters.keyword) {
    tags.push({
      key: "keyword",
      label: `"${filters.keyword}"`,
      onRemove: () => onChange({ keyword: "" }),
    });
  }
  if (filters.categorySlug) {
    const cat = flattenCategories(catalog.categories).find(
      (c) => c.slug === filters.categorySlug,
    );
    tags.push({
      key: "category",
      label: cat?.name ?? filters.categorySlug,
      onRemove: () => onChange({ categorySlug: null }),
    });
  }
  for (const slug of filters.brandSlugs) {
    const brand = catalog.brands.find((b) => b.slug === slug);
    tags.push({
      key: `brand-${slug}`,
      label: brand?.name ?? slug,
      onRemove: () =>
        onChange({ brandSlugs: filters.brandSlugs.filter((s) => s !== slug) }),
    });
  }
  for (const id of filters.colorIds) {
    const color = catalog.colors.find((c) => c.id === id);
    tags.push({
      key: `color-${id}`,
      label: `Màu ${color?.name ?? id}`,
      onRemove: () =>
        onChange({ colorIds: filters.colorIds.filter((x) => x !== id) }),
    });
  }
  for (const id of filters.sizeIds) {
    const size = catalog.sizes.find((s) => s.id === id);
    tags.push({
      key: `size-${id}`,
      label: `Size ${size?.name ?? id}`,
      onRemove: () =>
        onChange({ sizeIds: filters.sizeIds.filter((x) => x !== id) }),
    });
  }
  if (
    filters.minPrice > PRICE_LIMIT.min ||
    filters.maxPrice < PRICE_LIMIT.max
  ) {
    tags.push({
      key: "price",
      label: `${formatVND(filters.minPrice)} - ${formatVND(filters.maxPrice)}`,
      onRemove: () =>
        onChange({ minPrice: PRICE_LIMIT.min, maxPrice: PRICE_LIMIT.max }),
    });
  }
  if (filters.inStockOnly) {
    tags.push({
      key: "stock",
      label: "Còn hàng",
      onRemove: () => onChange({ inStockOnly: false }),
    });
  }
  return tags;
}

export default function ProductFilterBar({
  filters,
  catalog,
  onChange,
  onClear,
}: Props) {
  const [keyword, setKeyword] = useState(filters.keyword);
  useEffect(() => setKeyword(filters.keyword), [filters.keyword]);

  const tags = buildTags({ filters, catalog, onChange });

  return (
    <section id="category-header" className="category-header section">
      <div className="container" data-aos="fade-up">
        <div className="filter-container mb-4">
          <div className="row g-3">
            <div className="col-12 col-md-7 col-lg-8">
              <form
                className="filter-item search-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  onChange({ keyword: keyword.trim() });
                }}
              >
                <label htmlFor="productSearch" className="form-label">
                  Tìm kiếm sản phẩm
                </label>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    id="productSearch"
                    placeholder="Tìm kiếm sản phẩm..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                  />
                  <button
                    className="btn search-btn"
                    type="submit"
                    aria-label="Tìm kiếm"
                  >
                    <i className="bi bi-search" />
                  </button>
                </div>
              </form>
            </div>

            <div className="col-12 col-md-5 col-lg-4">
              <div className="filter-item">
                <label htmlFor="sortBy" className="form-label">
                  Sắp xếp
                </label>
                <select
                  className="form-select"
                  id="sortBy"
                  value={filters.sort}
                  onChange={(e) =>
                    onChange({ sort: e.target.value as SortOption })
                  }
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {tags.length > 0 && (
            <div className="row mt-3">
              <div className="col-12">
                <div className="active-filters">
                  <span className="active-filter-label">Đang lọc:</span>
                  <div className="filter-tags">
                    {tags.map((t) => (
                      <span key={t.key} className="filter-tag">
                        {t.label}
                        <button
                          type="button"
                          className="filter-remove"
                          onClick={t.onRemove}
                          aria-label="Bỏ lọc"
                        >
                          <i className="bi bi-x" />
                        </button>
                      </span>
                    ))}
                    <button
                      type="button"
                      className="clear-all-btn"
                      onClick={onClear}
                    >
                      Xóa tất cả
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
