import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Tone } from "../types";

export function Badge({
  tone = "gray",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return <span className={`adm-badge ${tone}`}>{children}</span>;
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="adm-pagehead">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  icon,
  tone,
  label,
  value,
}: {
  icon: string;
  tone: Tone;
  label: string;
  value: string | number;
}) {
  return (
    <div className="adm-card adm-stat">
      <div className={`ico ${tone}`}>
        <i className={`bi ${icon}`} />
      </div>
      <div>
        <small>{label}</small>
        <b>{value}</b>
      </div>
    </div>
  );
}

export function Stars({ value }: { value: number }) {
  return (
    <span className="adm-star" aria-label={`${value} sao`}>
      {"★".repeat(value)}
      {"☆".repeat(5 - value)}
    </span>
  );
}

export function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`adm-field ${className ?? ""}`}>
      <span>{label}</span>
      {children}
      {error && <small className="err">{error}</small>}
    </label>
  );
}

export function Tabs<T extends string>({
  value,
  onChange,
  items,
}: {
  value: T;
  onChange: (v: T) => void;
  items: { value: T; label: string; count?: number }[];
}) {
  return (
    <div className="adm-tabs">
      {items.map((t) => (
        <button
          key={t.value}
          className={t.value === value ? "on" : ""}
          onClick={() => onChange(t.value)}
        >
          {t.label}
          {t.count !== undefined && <em>{t.count}</em>}
        </button>
      ))}
    </div>
  );
}

export function Modal({
  title,
  onClose,
  children,
  footer,
  wide,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="adm-backdrop" onMouseDown={onClose}>
      <div
        className={`adm-modal${wide ? " wide" : ""}`}
        role="dialog"
        aria-modal="true"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="adm-modal-h">
          <h3>{title}</h3>
          <button className="adm-x" onClick={onClose} aria-label="Đóng">
            <i className="bi bi-x-lg" />
          </button>
        </div>
        <div className="adm-modal-b">{children}</div>
        {footer && <div className="adm-modal-f">{footer}</div>}
      </div>
    </div>
  );
}

export function ConfirmModal({
  title,
  message,
  confirmLabel = "Xác nhận",
  danger,
  onConfirm,
  onClose,
}: {
  title: string;
  message: ReactNode;
  confirmLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Modal
      title={title}
      onClose={onClose}
      footer={
        <>
          <button className="adm-btn soft" onClick={onClose}>
            Hủy
          </button>
          <button
            className={`adm-btn${danger ? " danger" : ""}`}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <p style={{ margin: 0 }}>{message}</p>
    </Modal>
  );
}

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
}

/** Bảng + phân trang client-side (khi nối API thật thì chuyển sang phân trang server, FR-013) */
export function DataTable<T>({
  rows,
  columns,
  rowKey,
  pageSize = 8,
  empty = "Không có dữ liệu",
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (r: T) => string | number;
  pageSize?: number;
  empty?: string;
}) {
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const cur = Math.min(page, pages);
  const slice = rows.slice((cur - 1) * pageSize, cur * pageSize);
  return (
    <>
      <div className="adm-tablewrap">
        <table className="adm-table">
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={i} className={c.className}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="adm-empty">
                  {empty}
                </td>
              </tr>
            ) : (
              slice.map((r) => (
                <tr key={rowKey(r)}>
                  {columns.map((c, i) => (
                    <td key={i} className={c.className}>
                      {c.cell(r)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <div className="adm-pager">
          <span>{rows.length} kết quả</span>
          <div>
            <button
              className="adm-btn soft sm"
              disabled={cur <= 1}
              onClick={() => setPage(cur - 1)}
            >
              <i className="bi bi-chevron-left" />
            </button>
            <b>
              {cur} / {pages}
            </b>
            <button
              className="adm-btn soft sm"
              disabled={cur >= pages}
              onClick={() => setPage(cur + 1)}
            >
              <i className="bi bi-chevron-right" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
