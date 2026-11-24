export interface CartItem {
  id: number;
  variantId: number;
  productName: string;
  productSlug: string;
  imageUrl: string;
  colorName: string;
  sizeName: string;
  sku: string;
  unitPrice: number; // giá do server tính (price_override ?? base_price) - BR-008
  quantity: number;
  availableQuantity: number; // quantity_on_hand - quantity_reserved
  isPurchasable: boolean; // false nếu sản phẩm/variant bị ẩn hoặc hết hàng (UC-013 3b)
}
