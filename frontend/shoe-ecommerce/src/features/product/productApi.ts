import nike1Image from "../../assets/images/nike_1.jpg";
import apiClient from "../../shared/apis/apiClient";
import { PRICE_LIMIT } from "./constants";
import type {
  ApiProductDetailResponse,
  ApiResponse,
  Color,
  ProductDetail,
  ProductFilters,
  ProductResponse,
  ProductSummary,
  Size,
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

function toProductDetail(product: ApiProductDetailResponse): ProductDetail {
  const orderedImages = [...product.images].sort(
    (first, second) => first.displayOrder - second.displayOrder,
  );

  const colors = new Map<number, Color>();
  const sizes = new Map<number, Size>();

  const variants = product.variants.map((variant) => {
    sizes.set(variant.size.id, {
      id: variant.size.id,
      name: variant.size.name,
      displayOrder: variant.size.displayOrder,
    });

    if (variant.color) {
      colors.set(variant.color.id, {
        id: variant.color.id,
        name: variant.color.name,
        hexCode: variant.color.hexCode ?? "#000000",
      });
    }

    return {
      id: variant.id,
      sizeId: variant.size.id,
      colorId: variant.color?.id ?? null,
      sku: variant.sku,
      price: variant.price,
      availableQuantity: variant.availableQuantity,
    };
  });

  const images = orderedImages.map((image) => image.imageUrl);
  const primaryImage =
    orderedImages.find((image) => image.primaryImage)?.imageUrl ??
    images[0] ??
    FALLBACK_PRODUCT_IMAGE;

  return {
    id: product.id,
    name: product.name,
    description: product.description ?? "",
    brandName: product.brand?.name ?? "Không rõ thương hiệu",
    categoryName: product.category?.name ?? "Không rõ danh mục",
    basePrice: product.basePrice,
    primaryImage,
    ratingAverage: 0,
    ratingCount: 0,
    images: images.length > 0 ? images : [FALLBACK_PRODUCT_IMAGE],
    colors: [...colors.values()],
    sizes: [...sizes.values()].sort(
      (first, second) => first.displayOrder - second.displayOrder,
    ),
    variants,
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

export async function getProductById(productId: number): Promise<ProductDetail> {
  const response = await apiClient.get<ApiResponse<ApiProductDetailResponse>>(
    `/api/products/${productId}`,
  );

  return toProductDetail(response.data.data);
}
