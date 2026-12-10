-- =====================================================================
-- V2__fix_seed_data.sql
-- Mục đích:
--   1. Seed bảng roles (CUSTOMER, ADMIN)
--   2. Seed bảng shipping_methods (STANDARD, EXPRESS, SAME_DAY)
--   3. Sửa category_id sai của 30 sản phẩm seed
--   4. Thay placeholder "[Tên Giày]" trong products.description
-- Migration này idempotent: chạy lại không tạo dữ liệu trùng.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. ROLES (SRS BR-002: chỉ có CUSTOMER và ADMIN)
-- ---------------------------------------------------------------------
INSERT INTO roles (name)
VALUES ('CUSTOMER'),
       ('ADMIN')
    ON DUPLICATE KEY UPDATE name = VALUES(name);

-- ---------------------------------------------------------------------
-- 2. SHIPPING METHODS
-- Danh sách method khả dụng còn là TBD-31 trong Use Case Spec.
-- Tạm thời chỉ bật STANDARD; EXPRESS và SAME_DAY tạo sẵn nhưng is_active = 0.
-- Khi chốt TBD-31 chỉ cần UPDATE is_active, không cần đổi schema.
-- ---------------------------------------------------------------------
INSERT INTO shipping_methods (code, name, description, is_active, created_at)
VALUES ('STANDARD', 'Giao hàng tiêu chuẩn', 'Giao hàng tiêu chuẩn', 1, NOW()),
       ('EXPRESS',  'Giao hàng nhanh',      'Giao hàng nhanh',      0, NOW()),
       ('SAME_DAY', 'Giao hàng trong ngày', 'Giao hàng trong ngày', 0, NOW())
    ON DUPLICATE KEY UPDATE
                         name        = VALUES(name),
                         description = VALUES(description);

-- ---------------------------------------------------------------------
-- 3. CATEGORY
-- 3a. Tạo category "Giày Bóng Rổ Nam" (con của "Giày Nam") nếu chưa có
-- ---------------------------------------------------------------------
INSERT INTO categories (parent_id, name, slug, description, is_active, created_at)
SELECT c.id,
       'Giày Bóng Rổ Nam',
       'giay-bong-ro-nam',
       'Giày bóng rổ hiệu năng cao dành cho nam, bám sân và hỗ trợ cổ chân tốt.',
       1,
       NOW()
FROM categories c
WHERE c.slug = 'giay-nam'
    ON DUPLICATE KEY UPDATE slug = VALUES(slug);

-- 3b. Giày đá bóng (product 1-20): Giày Nữ -> Giày Đá Bóng Nam
UPDATE products
SET category_id = (SELECT id FROM categories WHERE slug = 'giay-da-bong-nam'),
    updated_at  = NOW()
WHERE id BETWEEN 1 AND 20
  AND category_id = 2;

-- 3c. Giày bóng rổ (product 21-30): Giày Unisex -> Giày Bóng Rổ Nam
UPDATE products
SET category_id = (SELECT id FROM categories WHERE slug = 'giay-bong-ro-nam'),
    updated_at  = NOW()
WHERE id BETWEEN 21 AND 30
  AND category_id = 3;

-- ---------------------------------------------------------------------
-- 4. DESCRIPTION: thay placeholder bằng tên sản phẩm thật
-- ---------------------------------------------------------------------
UPDATE products
SET description = REPLACE(description, '[Tên Giày]', name),
    updated_at  = NOW()
WHERE LOCATE('[Tên Giày]', description) > 0;