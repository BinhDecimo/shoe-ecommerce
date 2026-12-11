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

  if (filters.categoryId !== null) {
    const category = flattenCategories(catalog.categories).find(
      (item) => item.id === filters.categoryId,
    );

    tags.push({
      key: "category",
      label: category?.name ?? String(filters.categoryId),
      onRemove: () => onChange({ categoryId: null }),
    });
  }

  if (filters.brandId !== null) {
    const brand = catalog.brands.find(
      (item) => item.id === filters.brandId,
    );

    tags.push({
      key: "brand",
      label: brand?.name ?? String(filters.brandId),
      onRemove: () => onChange({ brandId: null }),
    });
  }

  for (const id of filters.colorIds) {
    const color = catalog.colors.find((item) => item.id === id);

    tags.push({
      key: `color-${id}`,
      label: `Màu ${color?.name ?? id}`,
      onRemove: () =>
        onChange({
          colorIds: filters.colorIds.filter((value) => value !== id),
        }),
    });
  }

  for (const id of filters.sizeIds) {
    const size = catalog.sizes.find((item) => item.id === id);

    tags.push({
      key: `size-${id}`,
      label: `Size ${size?.name ?? id}`,
      onRemove: () =>
        onChange({
          sizeIds: filters.sizeIds.filter((value) => value !== id),
        }),
    });
  }

  if (
    filters.minPrice > PRICE_LIMIT.min
    || filters.maxPrice < PRICE_LIMIT.max
  ) {
    tags.push({
      key: "price",
      label: `${formatVND(filters.minPrice)} - ${formatVND(filters.maxPrice)}`,
      onRemove: () =>
        onChange({
          minPrice: PRICE_LIMIT.min,
          maxPrice: PRICE_LIMIT.max,
        }),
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

  useEffect(() => {
    setKeyword(filters.keyword);
  }, [filters.keyword]);

  const tags = buildTags({ filters, catalog, onChange });

  return (
    <section id="category-header" className="category-header section">
      <div className="container" data-aos="fade-up">
        <div className="filter-container mb-4">
          <div className="row g-3">
            <div className="col-12 col-md-7 col-lg-8">
              <form
                className="filter-item search-form"
                onSubmit={(event) => {
                  event.preventDefault();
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
                    onChange={(event) => setKeyword(event.target.value)}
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
                  onChange={(event) =>
                    onChange({ sort: event.target.value as SortOption })
                  }
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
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
                    {tags.map((tag) => (
                      <span key={tag.key} className="filter-tag">
                        {tag.label}
                        <button
                          type="button"
                          className="filter-remove"
                          onClick={tag.onRemove}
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
