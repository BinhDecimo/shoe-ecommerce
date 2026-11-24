import type {
  Brand,
  Category,
  Color,
  ProductDetail,
  ProductSummary,
  ProductVariant,
  RatingSummary,
  Review,
  Size,
} from "./types";

export const categories: Category[] = [
  {
    id: 1,
    name: "Giày thể thao",
    slug: "giay-the-thao",
    children: [
      { id: 3, name: "Bóng đá", slug: "giay-bong-da" },
      { id: 4, name: "Bóng rổ", slug: "giay-bong-ro" },
      { id: 5, name: "Bóng chuyền", slug: "giay-bong-chuyen" },
      { id: 6, name: "Chạy bộ", slug: "giay-chay-bo" },
    ],
  },
  {
    id: 2,
    name: "Giày thời trang",
    slug: "giay-thoi-trang",
    children: [
      { id: 7, name: "Giày nam", slug: "giay-nam" },
      { id: 8, name: "Giày nữ", slug: "giay-nu" },
    ],
  },
];

export const brands: Brand[] = [
  "Adidas",
  "Asics",
  "Jordan",
  "Kamito",
  "Mizuno",
  "Nike",
  "Puma",
  "Under Armour",
].map((name, i) => ({
  id: i + 1,
  name,
  slug: name.toLowerCase().replace(/\s+/g, "-"),
}));

export const colors: Color[] = [
  { id: 1, name: "Đen", hexCode: "#000000" },
  { id: 2, name: "Trắng", hexCode: "#ffffff" },
  { id: 3, name: "Đỏ", hexCode: "#e74c3c" },
  { id: 4, name: "Xanh dương", hexCode: "#3498db" },
  { id: 5, name: "Xanh lá", hexCode: "#2ecc71" },
  { id: 6, name: "Vàng", hexCode: "#f1c40f" },
  { id: 7, name: "Cam", hexCode: "#e67e22" },
  { id: 8, name: "Nâu", hexCode: "#795548" },
];

export const sizes: Size[] = Array.from({ length: 7 }, (_, i) => ({
  id: i + 1,
  name: String(38 + i),
  displayOrder: i,
}));

// Chỉ 1 template, nhân bản bằng vòng lặp
export const mockProducts: ProductSummary[] = Array.from(
  { length: 8 },
  (_, i) => ({
    id: i + 1,
    slug: `giay-chay-bo-nike-pegasus-${i + 1}`,
    name: `Giày chạy bộ Nike Pegasus ${40 + i}`,
    brandName: "Nike",
    categoryName: "Chạy bộ",
    basePrice: 1_890_000 + i * 100_000,
    primaryImage: `/assets/img/product/product-${i + 1}.webp`,
    hoverImage: `/assets/img/product/product-${((i + 1) % 8) + 1}.webp`,
    ratingAverage: 4.5,
    ratingCount: 24,
    isNew: i < 2,
  }),
);

export function getMockProductDetail(slug: string): ProductDetail | undefined {
  const summary = mockProducts.find((p) => p.slug === slug);
  if (!summary) return undefined;

  const productColors = colors.slice(0, 4);
  const variants: ProductVariant[] = productColors.flatMap((color) =>
    sizes.map((size) => ({
      id: color.id * 100 + size.id,
      colorId: color.id,
      sizeId: size.id,
      sku: `${summary.slug}-${color.id}-${size.name}`.toUpperCase(),
      price: summary.basePrice,
      availableQuantity: (color.id + size.id) % 4 === 0 ? 0 : 5 + size.id, // mô phỏng hết hàng
    })),
  );

  return {
    ...summary,
    description:
      "Đôi giày chạy bộ nhẹ, đệm êm, đế ngoài bám tốt, phù hợp cho cả luyện tập hằng ngày và thi đấu phong trào. Phần upper thoáng khí giúp chân luôn khô thoáng khi vận động nhiều.",
    images: [6, 7, 8, 4, 5, 3].map(
      (n) => `/assets/img/product/product-details-${n}.webp`,
    ),
    colors: productColors,
    sizes,
    variants,
  };
}

export const mockRatingSummary: RatingSummary = {
  average: 4.6,
  total: 127,
  distribution: { 5: 86, 4: 28, 3: 8, 2: 4, 1: 1 },
};

export const mockReviews: Review[] = Array.from({ length: 3 }, (_, i) => ({
  id: i + 1,
  reviewerName: ["Nguyễn Minh A.", "Trần Quốc B.", "Lê Thị C."][i],
  rating: [5, 4, 5][i],
  comment: [
    "Giày đẹp, đi rất êm chân, đúng size như mô tả. Giao hàng nhanh.",
    "Chất lượng tốt so với giá. Lúc đầu hơi cứng, đi vài ngày là mềm.",
    "Bám sân tốt, hỗ trợ cổ chân khi vận động mạnh. Rất hài lòng.",
  ][i],
  createdAt: `2026-0${i + 1}-1${i + 5}T10:00:00`,
}));
