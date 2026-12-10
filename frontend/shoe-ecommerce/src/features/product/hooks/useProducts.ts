import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../productApi";

export function useProducts(page = 0, size = 4) {
  return useQuery({
    queryKey: ["products", { page, size }],
    queryFn: () => getProducts(page, size),
    staleTime: 60_000,
  });
}
