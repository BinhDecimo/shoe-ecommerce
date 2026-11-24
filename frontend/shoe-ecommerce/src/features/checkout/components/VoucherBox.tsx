import { useState } from "react";
import { formatVND } from "../../../utils/format";
import type { AppliedVoucher } from "../types";

interface Props {
  applied: AppliedVoucher[];
  onApply: (code: string) => Promise<string | null>; // trả về message lỗi hoặc null nếu thành công
  onRemove: (code: string) => void;
}

export default function VoucherBox({ applied, onApply, onRemove }: Props) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    const message = await onApply(code);
    setLoading(false);
    setError(message);
    if (!message) setCode("");
  };

  return (
    <div className="promo-code">
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Nhập mã giảm giá"
          aria-label="Mã giảm giá"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              submit();
            }
          }}
        />
        <button
          className="btn btn-outline-primary"
          type="button"
          disabled={loading}
          onClick={submit}
        >
          {loading ? "Đang kiểm tra..." : "Áp dụng"}
        </button>
      </div>
      {error && <div className="text-danger small mt-2">{error}</div>}

      {applied.length > 0 && (
        <ul className="list-unstyled mt-3 mb-0">
          {applied.map((v) => (
            <li
              key={v.code}
              className="d-flex justify-content-between align-items-center small mb-1"
            >
              <span>
                <i className="bi bi-ticket-perforated me-1" />
                <strong>{v.code}</strong> – {v.description}
              </span>
              <span>
                -{formatVND(v.discountAmount)}
                <button
                  type="button"
                  className="btn btn-sm btn-link text-danger"
                  onClick={() => onRemove(v.code)}
                  aria-label={`Bỏ mã ${v.code}`}
                >
                  <i className="bi bi-x-lg" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
