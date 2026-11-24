import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { PRICE_LIMIT, SORT_OPTIONS } from "../constants";
import type { ProductFilters, SortOption } from "../types";

const toList = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);
const toNumber = (v: string | null, fallback: number) => {
  const n = Number(v);
  return v !== null && Number.isFinite(n) ? n : fallback;
};
const toNumberList = (v: string | null) =>
  toList(v).map(Number).filter(Number.isFinite);

export function useProductFilters() {
  const [params, setParams] = useSearchParams();

  const filters: ProductFilters = useMemo(() => {
    const sort = params.get("sort") as SortOption | null;
    return {
      keyword: params.get("keyword") ?? "",
      categorySlug: params.get("category"),
      brandSlugs: toList(params.get("brand")),
      colorIds: toNumberList(params.get("color")),
      sizeIds: toNumberList(params.get("size")),
      minPrice: toNumber(params.get("minPrice"), PRICE_LIMIT.min),
      maxPrice: toNumber(params.get("maxPrice"), PRICE_LIMIT.max),
      inStockOnly: params.get("inStock") === "1",
      sort: SORT_OPTIONS.some((o) => o.value === sort)
        ? (sort as SortOption)
        : "newest",
      page: Math.max(1, toNumber(params.get("page"), 1)),
    };
  }, [params]);

  const updateFilters = useCallback(
    (patch: Partial<ProductFilters>) => {
      const next: ProductFilters = { ...filters, ...patch };
      if (!("page" in patch)) next.page = 1; // đổi bộ lọc thì về trang 1

      const p = new URLSearchParams();
      if (next.keyword) p.set("keyword", next.keyword);
      if (next.categorySlug) p.set("category", next.categorySlug);
      if (next.brandSlugs.length) p.set("brand", next.brandSlugs.join(","));
      if (next.colorIds.length) p.set("color", next.colorIds.join(","));
      if (next.sizeIds.length) p.set("size", next.sizeIds.join(","));
      if (next.minPrice > PRICE_LIMIT.min)
        p.set("minPrice", String(next.minPrice));
      if (next.maxPrice < PRICE_LIMIT.max)
        p.set("maxPrice", String(next.maxPrice));
      if (next.inStockOnly) p.set("inStock", "1");
      if (next.sort !== "newest") p.set("sort", next.sort);
      if (next.page > 1) p.set("page", String(next.page));
      setParams(p);
    },
    [filters, setParams],
  );

  const clearFilters = useCallback(() => setParams({}), [setParams]);

  return { filters, updateFilters, clearFilters };
}
