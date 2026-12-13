export interface Brand {
  id: number;
  name: string;
  slug: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  children?: Category[];
}

export interface Color {
  id: number;
  name: string;
  hexCode: string;
}

export interface Size {
  id: number;
  name: string;
  displayOrder: number;
}

export interface CatalogOptions {
  categories: ApiCategory[];
  brands: ApiBrand[];
  colors: ApiColor[];
  sizes: ApiSize[];
}

export interface ProductSummary {
  id: number;
  slug: string;
  name: string;
  brandName: string;
  categoryName: string;
  basePrice: number;
  primaryImage: string;
  hoverImage?: string;
  ratingAverage: number;
  ratingCount: number;
  available?: boolean;
  isNew?: boolean;
}

/** Response item returned by GET /api/products. */
export interface ProductResponse {
  id: number;
  name: string;
  slug: string;
  basePrice: number;
  brandName: string | null;
  primaryImageUrl: string | null;
  available: boolean;
}

export interface ApiProductImage {
  id: number;
  imageUrl: string;
  primaryImage: boolean;
  displayOrder: number;
}

export interface ApiProductVariantDetail {
  id: number;
  sku: string;
  price: number;
  size: ApiSize;
  color: ApiColor | null;
  availableQuantity: number;
  available: boolean;
}

/** Response returned by GET /api/products/{productId}. */
export interface ApiProductDetailResponse {
  id: number;
  name: string;
  description: string | null;
  basePrice: number;
  available: boolean;
  brand: ApiBrand | null;
  category: ApiCategory | null;
  images: ApiProductImage[];
  variants: ApiProductVariantDetail[];
}

export interface PageMeta {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface ApiError {
  code: string;
  message: string;
  details: string[];
}

export interface ApiResponse<T> {
  data: T;
  meta: PageMeta | null;
  error: ApiError | null;
}

export interface ApiCategory {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
  children?: ApiCategory[];
}

export interface ApiBrand {
  id: number;
  name: string;
}

export interface ApiSize {
  id: number;
  name: string;
  displayOrder: number;
}

export interface ApiColor {
  id: number;
  name: string;
  hexCode: string | null;
}

export interface ProductVariant {
  id: number;
  sizeId: number;
  colorId: number | null;
  sku: string;
  price: number; // = price_override ?? base_price (backend tính)
  availableQuantity: number; // = quantity_on_hand - quantity_reserved
}

export interface ProductDetail {
  id: number;
  name: string;
  description: string;
  brandName: string;
  categoryName: string;
  basePrice: number;
  primaryImage: string;
  ratingAverage: number;
  ratingCount: number;
  images: string[];
  colors: Color[];
  sizes: Size[];
  variants: ProductVariant[];
}

export interface Review {
  id: number;
  reviewerName: string;
  avatarUrl?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface RatingSummary {
  average: number;
  total: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}

export type SortOption = "newest" | "price_asc" | "price_desc" | "name";

export interface ProductFilters {
  keyword: string;
  categoryId: number | null;
  brandId: number | null;
  colorIds: number[];
  sizeIds: number[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  sort: SortOption;
  page: number;
}
