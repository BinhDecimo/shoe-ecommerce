import { useState } from "react";
import type { ApiBrand } from "../../types";

interface Props {
  brands: ApiBrand[];
  selectedId: number | null;
  onToggle: (id: number) => void;
}

export default function BrandFilterWidget({
  brands,
  selectedId,
  onToggle,
}: Props) {
  const [keyword, setKeyword] = useState("");
  const visible = brands.filter((brand) =>
    brand.name.toLowerCase().includes(keyword.trim().toLowerCase()),
  );

  return (
    <div className="brand-filter-widget widget-item">
      <h3 className="widget-title">Thương hiệu</h3>
      <div className="brand-filter-content">
        <div className="brand-search">
          <input
            type="text"
            className="form-control"
            placeholder="Tìm kiếm thương hiệu..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
          <i className="bi bi-search" />
        </div>

        <div className="brand-list">
          {visible.map((brand) => (
            <div key={brand.id} className="brand-item">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`brand-${brand.id}`}
                  checked={selectedId === brand.id}
                  onChange={() => onToggle(brand.id)}
                />
                <label
                  className="form-check-label"
                  htmlFor={`brand-${brand.id}`}
                >
                  {brand.name}
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
