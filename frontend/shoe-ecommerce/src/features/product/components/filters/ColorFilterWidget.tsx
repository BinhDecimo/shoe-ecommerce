import type { ApiColor } from "../../types";

interface Props {
  colors: ApiColor[];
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
          {colors.map((color) => (
            <div key={color.id} className="form-check color-option">
              <input
                className="form-check-input"
                type="checkbox"
                id={`color-${color.id}`}
                checked={selectedIds.includes(color.id)}
                onChange={() => onToggle(color.id)}
              />
              <label
                className="form-check-label"
                htmlFor={`color-${color.id}`}
              >
                <span
                  className="color-swatch"
                  style={{ backgroundColor: color.hexCode ?? "#000000" }}
                  title={color.name}
                />
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
