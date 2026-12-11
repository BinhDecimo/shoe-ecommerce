import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { PRICE_LIMIT, SORT_OPTIONS } from "../constants";
import type { ProductFilters, SortOption } from "../types";

const toNumber = (value: string | null, fallback: number) => {
  const number = Number(value);
  return value !== null && Number.isFinite(number) ? number : fallback;
};

const toNullableNumber = (value: string | null): number | null => {
  if (value === null || value.trim() === "") {
    return null;
  }

  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

const toNumberList = (values: string[]) =>
  values
    .flatMap((value) => value.split(","))
    .map(Number)
    .filter(Number.isFinite);

export function useProductFilters() {
  const [params, setParams] = useSearchParams();

  const filters: ProductFilters = useMemo(() => {
    const sort = params.get("sort") as SortOption | null;

    return {
      keyword: params.get("keyword") ?? "",
      categoryId: toNullableNumber(params.get("categoryId")),
      brandId: toNullableNumber(params.get("brandId")),
      colorIds: toNumberList(params.getAll("colorIds")),
      sizeIds: toNumberList(params.getAll("sizeIds")),
      minPrice: toNumber(params.get("minPrice"), PRICE_LIMIT.min),
      maxPrice: toNumber(params.get("maxPrice"), PRICE_LIMIT.max),
      inStockOnly: params.get("inStock") === "true",
      sort: SORT_OPTIONS.some((option) => option.value === sort)
        ? (sort as SortOption)
        : "newest",
      page: Math.max(1, toNumber(params.get("page"), 1)),
    };
  }, [params]);

  const updateFilters = useCallback(
    (patch: Partial<ProductFilters>) => {
      const next: ProductFilters = { ...filters, ...patch };

      if (!("page" in patch)) {
        next.page = 1;
      }

      const nextParams = new URLSearchParams();

      if (next.keyword) {
        nextParams.set("keyword", next.keyword);
      }

      if (next.categoryId !== null) {
        nextParams.set("categoryId", String(next.categoryId));
      }

      if (next.brandId !== null) {
        nextParams.set("brandId", String(next.brandId));
      }

      next.colorIds.forEach((id) => {
        nextParams.append("colorIds", String(id));
      });

      next.sizeIds.forEach((id) => {
        nextParams.append("sizeIds", String(id));
      });

      if (next.minPrice > PRICE_LIMIT.min) {
        nextParams.set("minPrice", String(next.minPrice));
      }

      if (next.maxPrice < PRICE_LIMIT.max) {
        nextParams.set("maxPrice", String(next.maxPrice));
      }

      if (next.inStockOnly) {
        nextParams.set("inStock", "true");
      }

      if (next.sort !== "newest") {
        nextParams.set("sort", next.sort);
      }

      if (next.page > 1) {
        nextParams.set("page", String(next.page));
      }

      setParams(nextParams);
    },
    [filters, setParams],
  );

  const clearFilters = useCallback(() => setParams({}), [setParams]);

  return { filters, updateFilters, clearFilters };
}
