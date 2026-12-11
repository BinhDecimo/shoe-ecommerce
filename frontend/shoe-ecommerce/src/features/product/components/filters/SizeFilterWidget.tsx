import type { ApiSize } from "../../types";

interface Props {
  sizes: ApiSize[];
  selectedIds: number[];
  onToggle: (id: number) => void;
}

export default function SizeFilterWidget({
  sizes,
  selectedIds,
  onToggle,
}: Props) {
  return (
    <div className="widget-item">
      <h3 className="widget-title">Kích thước</h3>
      <div className="d-flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size.id}
            type="button"
            className={`btn btn-sm ${selectedIds.includes(size.id) ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => onToggle(size.id)}
          >
            {size.name}
          </button>
        ))}
      </div>
    </div>
  );
}
