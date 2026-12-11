import { useMemo } from "react";
import ErrorMessage from "../../components/common/ErrorMessage";
import Pagination from "../../components/common/Pagination";
import PageTitle from "../../components/common/PageTitle";
import SpinningLoading from "../../components/common/SpinningLoading";
import ProductCard from "../../features/product/components/ProductCard";
import ProductFilterBar from "../../features/product/components/ProductFilterBar";
import ProductFilterSidebar from "../../features/product/components/ProductFilterSidebar";
import { buildCategoryTree } from "../../features/product/catalogUtils";
import { useCatalogOptions } from "../../features/product/hooks/useCatalogOptions";
import { useProductFilters } from "../../features/product/hooks/useProductFilters";
import { useProducts } from "../../features/product/hooks/useProducts";
import type { CatalogOptions } from "../../features/product/types";
import { usePageClass } from "../../utils/usePageClass";

const PAGE_SIZE = 12;

export default function ProductListPage() {
  usePageClass("category-page");

  const { filters, updateFilters, clearFilters } = useProductFilters();
  const catalogQuery = useCatalogOptions();
  const productQuery = useProducts(
    Math.max(filters.page - 1, 0),
    PAGE_SIZE,
    filters,
  );

  const catalog = useMemo<CatalogOptions | null>(() => {
    if (!catalogQuery.data) {
      return null;
    }

    return {
      categories: buildCategoryTree(catalogQuery.data.categories),
      brands: catalogQuery.data.brands,
      colors: catalogQuery.data.colors,
      sizes: catalogQuery.data.sizes,
    };
  }, [catalogQuery.data]);

  const isLoading = catalogQuery.isLoading || productQuery.isLoading;
  const isError = catalogQuery.isError || productQuery.isError;

  return (
    <>
      <PageTitle
        title="Danh sách sản phẩm"
        crumbs={[
          { label: "Trang chủ", to: "/" },
          { label: "Danh sách sản phẩm" },
        ]}
      />

      {isLoading && <SpinningLoading />}

      {!isLoading && isError && (
        <div className="container py-5">
          <ErrorMessage message="Không thể tải dữ liệu sản phẩm. Vui lòng thử lại sau." />
        </div>
      )}

      {!isLoading && !isError && catalog && (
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
                  {!productQuery.data?.products.length ? (
                    <p className="text-center py-5">
                      Không tìm thấy sản phẩm phù hợp.
                    </p>
                  ) : (
                    <div className="row g-4">
                      {productQuery.data.products.map((product, index) => (
                        <div
                          key={product.id}
                          className="col-6 col-xl-4"
                        >
                          <ProductCard
                            product={product}
                            delay={index * 100}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              <Pagination
                page={filters.page}
                totalPages={productQuery.data?.meta?.totalPages ?? 0}
                onChange={(page) => updateFilters({ page })}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
