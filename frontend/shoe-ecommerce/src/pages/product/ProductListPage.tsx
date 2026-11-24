import Pagination from "../../components/common/Pagination";
import PageTitle from "../../components/common/PageTitle";
import ProductCard from "../../features/product/components/ProductCard";
import ProductFilterBar from "../../features/product/components/ProductFilterBar";
import ProductFilterSidebar from "../../features/product/components/ProductFilterSidebar";
import { useProductFilters } from "../../features/product/hooks/useProductFilters";
import { categories, brands, colors, sizes, mockProducts } from "../../features/product/mockData";
import type { CatalogOptions } from "../../features/product/types";
import { usePageClass } from "../../utils/usePageClass";


const catalog: CatalogOptions = { categories, brands, colors, sizes };
const TOTAL_PAGES = 10;

export default function ProductListPage() {
  usePageClass("category-page");
  const { filters, updateFilters, clearFilters } = useProductFilters();
  const products = mockProducts;

  return (
    <>
      <PageTitle
        title="Danh sách sản phẩm"
        crumbs={[
          { label: "Trang chủ", to: "/" },
          { label: "Danh sách sản phẩm" },
        ]}
      />

      <div className="container">
        <div className="row">
          <ProductFilterSidebar
            filters={filters}
            catalog={catalog}
            onChange={updateFilters}
          />

          <div className="col-lg-8">
            <ProductFilterBar
              filters={filters}
              catalog={catalog}
              onChange={updateFilters}
              onClear={clearFilters}
            />

            <section
              id="category-product-list"
              className="category-product-list section"
            >
              <div className="container">
                {products.length === 0 ? (
                  <p className="text-center py-5">
                    Không tìm thấy sản phẩm phù hợp.
                  </p>
                ) : (
                  <div className="row g-4">
                    {products.map((p, i) => (
                      <div key={p.id} className="col-6 col-xl-4">
                        <ProductCard product={p} delay={i * 100} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            <Pagination
              page={filters.page}
              totalPages={TOTAL_PAGES}
              onChange={(page) => updateFilters({ page })}
            />
          </div>
        </div>
      </div>
    </>
  );
}
