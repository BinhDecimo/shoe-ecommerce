import nike1Image from "../../assets/images/nike_1.jpg";
import apiClient from "../../shared/apis/apiClient";
import { PRICE_LIMIT } from "./constants";
import type {
  ApiResponse,
  ProductFilters,
  ProductResponse,
  ProductSummary,
} from "./types";

const FALLBACK_PRODUCT_IMAGE = nike1Image;

export interface ProductPage {
  products: ProductSummary[];
  meta: ApiResponse<ProductResponse[]>["meta"];
}

function toProductSummary(product: ProductResponse): ProductSummary {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    brandName: product.brandName ?? "Không rõ thương hiệu",
    categoryName: "",
    basePrice: product.basePrice,
    primaryImage: product.primaryImageUrl ?? FALLBACK_PRODUCT_IMAGE,
    ratingAverage: 0,
    ratingCount: 0,
    available: product.available,
  };
}

function buildProductParams(
  page: number,
  size: number,
  filters?: ProductFilters,
): URLSearchParams {
  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
  });

  if (!filters) {
    return params;
  }

  if (filters.keyword) {
    params.set("keyword", filters.keyword);
  }

  if (filters.categoryId !== null) {
    params.set("categoryId", String(filters.categoryId));
  }

  if (filters.brandId !== null) {
    params.set("brandId", String(filters.brandId));
  }

  if (filters.minPrice > PRICE_LIMIT.min) {
    params.set("minPrice", String(filters.minPrice));
  }

  if (filters.maxPrice < PRICE_LIMIT.max) {
    params.set("maxPrice", String(filters.maxPrice));
  }

  filters.sizeIds.forEach((id) => {
    params.append("sizeIds", String(id));
  });

  filters.colorIds.forEach((id) => {
    params.append("colorIds", String(id));
  });

  if (filters.inStockOnly) {
    params.set("inStock", "true");
  }

  if (filters.sort !== "newest") {
    params.set("sort", filters.sort);
  }

  return params;
}

export async function getProducts(
  page = 0,
  size = 4,
  filters?: ProductFilters,
): Promise<ProductPage> {
  const response = await apiClient.get<ApiResponse<ProductResponse[]>>(
    "/api/products",
    {
      params: buildProductParams(page, size, filters),
    },
  );

  return {
    products: response.data.data.map(toProductSummary),
    meta: response.data.meta,
  };
}
