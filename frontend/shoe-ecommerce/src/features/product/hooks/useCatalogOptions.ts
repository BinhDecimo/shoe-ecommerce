import { useQuery } from "@tanstack/react-query";
import {
  getCatalogOptions,
  type CatalogApiOptions,
} from "../catalogApi";

export function useCatalogOptions() {
  return useQuery<CatalogApiOptions>({
    queryKey: ["catalog-options"],
    queryFn: getCatalogOptions,
    staleTime: 5 * 60 * 1000,
  });
}
