import nike1Image from "../../assets/images/nike_1.jpg";
import apiClient from "../../shared/apis/apiClient";
import type {
  ApiResponse,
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

export async function getProducts(
  page = 0,
  size = 4,
): Promise<ProductPage> {
  const response = await apiClient.get<ApiResponse<ProductResponse[]>>(
    "/api/products",
    { params: { page, size } },
  );

  return {
    products: response.data.data.map(toProductSummary),
    meta: response.data.meta,
  };
}
