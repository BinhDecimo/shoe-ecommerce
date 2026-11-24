import { toggleItem } from "../../../utils/format";
import type { CatalogOptions, ProductFilters } from "../types";
import CategoryTreeWidget from "./filters/CategoryTreeWidget";
import PriceRangeWidget from "./filters/PriceRangeWidget";
import ColorFilterWidget from "./filters/ColorFilterWidget";
import SizeFilterWidget from "./filters/SizeFilterWidget";
import BrandFilterWidget from "./filters/BrandFilterWidget";

interface Props {
  filters: ProductFilters;
  catalog: CatalogOptions;
  onChange: (patch: Partial<ProductFilters>) => void;
}

export default function ProductFilterSidebar({
  filters,
  catalog,
  onChange,
}: Props) {
  return (
    <div className="col-lg-4 sidebar">
      <div className="widgets-container">
        <CategoryTreeWidget
          categories={catalog.categories}
          activeSlug={filters.categorySlug}
          onSelect={(slug) => onChange({ categorySlug: slug })}
        />
        <PriceRangeWidget
          min={filters.minPrice}
          max={filters.maxPrice}
          onApply={(min, max) => onChange({ minPrice: min, maxPrice: max })}
        />
        <SizeFilterWidget
          sizes={catalog.sizes}
          selectedIds={filters.sizeIds}
          onToggle={(id) =>
            onChange({ sizeIds: toggleItem(filters.sizeIds, id) })
          }
        />
        <ColorFilterWidget
          colors={catalog.colors}
          selectedIds={filters.colorIds}
          onToggle={(id) =>
            onChange({ colorIds: toggleItem(filters.colorIds, id) })
          }
        />
        <BrandFilterWidget
          brands={catalog.brands}
          selectedSlugs={filters.brandSlugs}
          onToggle={(slug) =>
            onChange({ brandSlugs: toggleItem(filters.brandSlugs, slug) })
          }
        />

        <div className="widget-item">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="in-stock-only"
              checked={filters.inStockOnly}
              onChange={(e) => onChange({ inStockOnly: e.target.checked })}
            />
            <label className="form-check-label" htmlFor="in-stock-only">
              Chỉ hiển thị sản phẩm còn hàng
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
