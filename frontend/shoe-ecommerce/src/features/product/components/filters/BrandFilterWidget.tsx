import { useState } from "react";
import type { Brand } from "../../types";

interface Props {
  brands: Brand[];
  selectedSlugs: string[];
  onToggle: (slug: string) => void;
}

export default function BrandFilterWidget({
  brands,
  selectedSlugs,
  onToggle,
}: Props) {
  const [keyword, setKeyword] = useState("");
  const visible = brands.filter((b) =>
    b.name.toLowerCase().includes(keyword.trim().toLowerCase()),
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
            onChange={(e) => setKeyword(e.target.value)}
          />
          <i className="bi bi-search" />
        </div>
        <div className="brand-list">
          {visible.map((b) => (
            <div key={b.id} className="brand-item">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`brand-${b.id}`}
                  checked={selectedSlugs.includes(b.slug)}
                  onChange={() => onToggle(b.slug)}
                />
                <label className="form-check-label" htmlFor={`brand-${b.id}`}>
                  {b.name}
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
