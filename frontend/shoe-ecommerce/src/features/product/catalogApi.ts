import apiClient from "../../shared/apis/apiClient";
import type {
  ApiBrand,
  ApiCategory,
  ApiColor,
  ApiResponse,
  ApiSize,
} from "./types";

async function getLookupData<T>(url: string): Promise<T[]> {
  const response = await apiClient.get<ApiResponse<T[]>>(url);

  return response.data.data;
}

export function getCategories(): Promise<ApiCategory[]> {
  return getLookupData<ApiCategory>("/api/categories");
}

export function getBrands(): Promise<ApiBrand[]> {
  return getLookupData<ApiBrand>("/api/brands");
}

export function getSizes(): Promise<ApiSize[]> {
  return getLookupData<ApiSize>("/api/sizes");
}

export function getColors(): Promise<ApiColor[]> {
  return getLookupData<ApiColor>("/api/colors");
}

export interface CatalogApiOptions {
  categories: ApiCategory[];
  brands: ApiBrand[];
  sizes: ApiSize[];
  colors: ApiColor[];
}

export async function getCatalogOptions(): Promise<CatalogApiOptions> {
  const [categories, brands, sizes, colors] = await Promise.all([
    getCategories(),
    getBrands(),
    getSizes(),
    getColors(),
  ]);

  return {
    categories,
    brands,
    sizes,
    colors,
  };
}
