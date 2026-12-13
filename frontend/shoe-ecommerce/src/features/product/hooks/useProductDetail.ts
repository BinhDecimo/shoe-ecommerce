import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../productApi";

export function useProductDetail(productId: number | null) {
  return useQuery({
    queryKey: ["product-detail", productId],
    queryFn: () => getProductById(productId as number),
    enabled: productId !== null,
    staleTime: 60_000,
  });
}
