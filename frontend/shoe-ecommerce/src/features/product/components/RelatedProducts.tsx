import type { ProductSummary } from "../types";
import ProductCard from "./ProductCard";

// TODO: dữ liệu từ AI recommendation (UC-026), fallback sang sản phẩm phổ biến/mới nhất (FR-061)
export default function RelatedProducts({
  products,
}: {
  products: ProductSummary[];
}) {
  if (products.length === 0) return null;
  return (
    <div className="mt-5">
      <h4 className="mb-4">Sản phẩm gợi ý</h4>
      <div className="row g-4">
        {products.map((p, i) => (
          <div key={p.id} className="col-6 col-lg-3">
            <ProductCard product={p} delay={i * 100} />
          </div>
        ))}
      </div>
    </div>
  );
}
