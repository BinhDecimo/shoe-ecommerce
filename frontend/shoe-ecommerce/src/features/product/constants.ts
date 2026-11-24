import type { SortOption } from "./types";

export const PRICE_LIMIT = { min: 0, max: 5_000_000, step: 100_000 };

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Mới nhất" },
  { value: "price_asc", label: "Giá: thấp đến cao" },
  { value: "price_desc", label: "Giá: cao đến thấp" },
  { value: "name", label: "Tên sản phẩm (A-Z)" },
];
