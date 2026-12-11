import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../productApi";
import type { ProductFilters } from "../types";

export function useProducts(
  page = 0,
  size = 4,
  filters?: ProductFilters,
) {
  return useQuery({
    queryKey: ["products", { page, size, filters }],
    queryFn: () => getProducts(page, size, filters),
    staleTime: 60_000,
  });
}
