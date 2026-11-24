import type { Color } from "../../types";

interface Props {
  colors: Color[];
  selectedIds: number[];
  onToggle: (id: number) => void;
}

export default function ColorFilterWidget({
  colors,
  selectedIds,
  onToggle,
}: Props) {
  return (
    <div className="color-filter-widget widget-item">
      <h3 className="widget-title">Màu sắc</h3>
      <div className="color-filter-content">
        <div className="color-options">
          {colors.map((c) => (
            <div key={c.id} className="form-check color-option">
              <input
                className="form-check-input"
                type="checkbox"
                id={`color-${c.id}`}
                checked={selectedIds.includes(c.id)}
                onChange={() => onToggle(c.id)}
              />
              <label className="form-check-label" htmlFor={`color-${c.id}`}>
                <span
                  className="color-swatch"
                  style={{ backgroundColor: c.hexCode }}
                  title={c.name}
                />
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
