import { useState } from "react";
import { formatDate } from "../../utils/format";
import {
  Badge,
  ConfirmModal,
  DataTable,
  PageHeader,
  Stars,
  Tabs,
} from "../../features/admin/components/ui";
import { reviews } from "../../features/admin/mockData";
import type { AdminReview } from "../../features/admin/types";

export default function ReviewsPage() {
  const [list, setList] = useState(reviews);
  const [tab, setTab] = useState<"ALL" | "VISIBLE" | "HIDDEN">("ALL");
  const [rating, setRating] = useState(0);
  const [deleting, setDeleting] = useState<AdminReview | null>(null);

  const rows = list.filter(
    (r) =>
      (tab === "ALL" || r.status === tab) && (!rating || r.rating === rating),
  );
  const toggle = (r: AdminReview) =>
    setList((l) =>
      l.map((x) =>
        x.id === r.id
          ? { ...x, status: x.status === "VISIBLE" ? "HIDDEN" : "VISIBLE" }
          : x,
      ),
    );

  return (
    <>
      <PageHeader
        title="Đánh giá"
        subtitle="Kiểm duyệt đánh giá — ẩn hoặc xóa đánh giá vi phạm"
      />
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "ALL", label: "Tất cả", count: list.length },
          {
            value: "VISIBLE",
            label: "Đang hiển thị",
            count: list.filter((r) => r.status === "VISIBLE").length,
          },
          {
            value: "HIDDEN",
            label: "Đã ẩn",
            count: list.filter((r) => r.status === "HIDDEN").length,
          },
        ]}
      />
      <div className="adm-card">
        <div className="adm-toolbar">
          <select
            className="adm-in"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value={0}>Mọi số sao</option>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} sao
              </option>
            ))}
          </select>
        </div>
        <DataTable
          rows={rows}
          rowKey={(r) => r.id}
          columns={[
            { header: "Sản phẩm", cell: (r) => <b>{r.productName}</b> },
            {
              header: "Người đánh giá",
              cell: (r) => (
                <>
                  {r.reviewerName}
                  <div className="adm-muted">{formatDate(r.createdAt)}</div>
                </>
              ),
            },
            { header: "Sao", cell: (r) => <Stars value={r.rating} /> },
            {
              header: "Nội dung",
              cell: (r) => (
                <span style={{ display: "block", maxWidth: 320 }}>
                  {r.comment}
                </span>
              ),
            },
            {
              header: "Trạng thái",
              cell: (r) => (
                <Badge tone={r.status === "VISIBLE" ? "green" : "gray"}>
                  {r.status === "VISIBLE" ? "Hiển thị" : "Đã ẩn"}
                </Badge>
              ),
            },
            {
              header: "",
              className: "r",
              cell: (r) => (
                <div className="adm-actions">
                  <button className="adm-btn soft sm" onClick={() => toggle(r)}>
                    {r.status === "VISIBLE" ? "Ẩn" : "Hiện"}
                  </button>
                  <button
                    className="adm-btn danger sm"
                    onClick={() => setDeleting(r)}
                  >
                    Xóa
                  </button>
                </div>
              ),
            },
          ]}
        />
      </div>
      {deleting && (
        <ConfirmModal
          danger
          title="Xóa đánh giá"
          confirmLabel="Xóa"
          message="Xóa đánh giá này? (Xóa mềm hay xóa vĩnh viễn: TBD — FR-057)"
          onConfirm={() =>
            setList((l) => l.filter((x) => x.id !== deleting.id))
          }
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  );
}
