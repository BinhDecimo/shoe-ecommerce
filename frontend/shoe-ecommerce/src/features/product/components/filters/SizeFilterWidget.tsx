import type { Size } from "../../types";

interface Props {
  sizes: Size[];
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
        {sizes.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`btn btn-sm ${selectedIds.includes(s.id) ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => onToggle(s.id)}
          >
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
