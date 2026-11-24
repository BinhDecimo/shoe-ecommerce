import type { CartItem } from "./types";

// TODO: GET /api/cart (server là nguồn dữ liệu giỏ hàng; cần TanStack Query/state dùng chung)
export const mockCartItems: CartItem[] = Array.from({ length: 3 }, (_, i) => ({
  id: i + 1,
  variantId: 100 + i,
  productName: `Giày chạy bộ Nike Pegasus ${40 + i}`,
  productSlug: `giay-chay-bo-nike-pegasus-${i + 1}`,
  imageUrl: `/assets/img/product/product-${i + 1}.webp`,
  colorName: ["Đen", "Trắng", "Đỏ"][i],
  sizeName: String(40 + i),
  sku: `NIKE-PEG-${i + 1}-${40 + i}`,
  unitPrice: 1_890_000 + i * 100_000,
  quantity: i + 1,
  availableQuantity: 5,
  isPurchasable: true,
}));
