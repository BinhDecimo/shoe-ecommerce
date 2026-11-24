import { useEffect, useState } from "react";
import { formatVND } from "../../../../utils/format";
import { PRICE_LIMIT } from "../../constants";

interface Props {
  min: number;
  max: number;
  onApply: (min: number, max: number) => void;
}

export default function PriceRangeWidget({ min, max, onApply }: Props) {
  const [range, setRange] = useState({ min, max });
  useEffect(() => setRange({ min, max }), [min, max]);

  const { min: LIMIT_MIN, max: LIMIT_MAX, step } = PRICE_LIMIT;
  const span = LIMIT_MAX - LIMIT_MIN;
  const left = ((range.min - LIMIT_MIN) / span) * 100;
  const right = 100 - ((range.max - LIMIT_MIN) / span) * 100;

  return (
    <div className="pricing-range-widget widget-item">
      <h3 className="widget-title">Giá tiền</h3>
      <div className="price-range-container">
        <div className="current-range mb-3">
          <span className="min-price">{formatVND(range.min)}</span>
          <span className="max-price float-end">{formatVND(range.max)}</span>
        </div>

        <div className="range-slider">
          <div className="slider-track" />
          <div
            className="slider-progress"
            style={{ left: `${left}%`, right: `${right}%` }}
          />
          <input
            type="range"
            className="min-range"
            min={LIMIT_MIN}
            max={LIMIT_MAX}
            step={step}
            value={range.min}
            onChange={(e) =>
              setRange((r) => ({
                ...r,
                min: Math.min(Number(e.target.value), r.max - step),
              }))
            }
          />
          <input
            type="range"
            className="max-range"
            min={LIMIT_MIN}
            max={LIMIT_MAX}
            step={step}
            value={range.max}
            onChange={(e) =>
              setRange((r) => ({
                ...r,
                max: Math.max(Number(e.target.value), r.min + step),
              }))
            }
          />
        </div>

        <div className="filter-actions mt-3">
          <button
            type="button"
            className="btn btn-sm btn-dark w-100"
            onClick={() => onApply(range.min, range.max)}
          >
            Áp dụng
          </button>
        </div>
      </div>
    </div>
  );
}
