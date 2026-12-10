/*
 Navicat Premium Dump SQL

 Source Server         : localhost
 Source Server Type    : MariaDB
 Source Server Version : 100432 (10.4.32-MariaDB)
 Source Host           : localhost:3306
 Source Schema         : shoe

 Target Server Type    : MariaDB
 Target Server Version : 100432 (10.4.32-MariaDB)
 File Encoding         : 65001

 Date: 30/11/2026 21:58:43
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for auth_providers
-- ----------------------------
DROP TABLE IF EXISTS `auth_providers`;
CREATE TABLE `auth_providers`  (
                                   `id` int(11) NOT NULL AUTO_INCREMENT,
                                   `user_id` int(11) NOT NULL,
                                   `provider` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL COMMENT 'GOOGLE',
                                   `provider_user_id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                   `created_at` datetime NULL DEFAULT NULL,
                                   PRIMARY KEY (`id`) USING BTREE,
                                   UNIQUE INDEX `auth_providers_index_0`(`provider`, `provider_user_id`) USING BTREE,
                                   INDEX `user_id`(`user_id`) USING BTREE,
                                   CONSTRAINT `auth_providers_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of auth_providers
-- ----------------------------

-- ----------------------------
-- Table structure for brands
-- ----------------------------
DROP TABLE IF EXISTS `brands`;
CREATE TABLE `brands`  (
                           `id` int(11) NOT NULL AUTO_INCREMENT,
                           `name` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                           `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                           `created_at` datetime NULL DEFAULT NULL,
                           `updated_at` datetime NULL DEFAULT NULL,
                           PRIMARY KEY (`id`) USING BTREE,
                           UNIQUE INDEX `name`(`name`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 10 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of brands
-- ----------------------------
INSERT INTO `brands` VALUES (1, 'Nike', 'Thương hiệu thể thao hàng đầu thế giới từ Mỹ, nổi tiếng với công nghệ đệm khí Air và thiết kế năng động, dẫn đầu xu hướng giày chạy bộ, bóng rổ và thời trang đường phố.', '2026-11-16 21:09:47', NULL);
INSERT INTO `brands` VALUES (2, 'Adidas', 'Hãng thời trang thể thao danh tiếng đến từ Đức với biểu tượng ba sọc đặc trưng, nổi bật qua dòng đệm Boost êm ái cùng các mẫu giày bóng đá và sneaker kinh điển.', '2026-11-16 21:09:51', NULL);
INSERT INTO `brands` VALUES (3, 'Puma', 'Thương hiệu thể thao toàn cầu của Đức mang phong cách trẻ trung, kết hợp hài hòa giữa hiệu năng thi đấu tốc độ và thiết kế thời trang đường phố hiện đại.', '2026-11-16 21:09:54', NULL);
INSERT INTO `brands` VALUES (4, 'Mizuno', 'Thương hiệu dụng cụ thể thao lâu đời của Nhật Bản, nổi tiếng với công nghệ đế sóng Mizuno Wave giúp giảm chấn tối ưu cho giày chạy bộ, bóng đá và cầu lông.', '2026-11-16 21:09:57', NULL);
INSERT INTO `brands` VALUES (5, 'Asics', 'Hãng giày thể thao chuyên dụng từ Nhật Bản, được giới chạy bộ ưa chuộng nhờ công nghệ đệm GEL bảo vệ khớp chân và độ ổn định vượt trội.', '2026-11-16 21:10:01', NULL);
INSERT INTO `brands` VALUES (6, 'Nms', 'Thương hiệu giày thể thao và phụ kiện nội địa hướng đến phân khúc phổ thông, chú trọng độ bền, form dáng ôm chân và mức giá dễ tiếp cận.', '2026-11-16 21:10:03', NULL);
INSERT INTO `brands` VALUES (7, 'Kamito', 'Thương hiệu thể thao Việt Nam áp dụng tiêu chuẩn công nghệ Nhật Bản, chuyên cung cấp các dòng giày bóng đá sân cỏ nhân tạo, cầu lông và trang phục thi đấu chất lượng cao.', '2026-11-16 21:10:05', NULL);
INSERT INTO `brands` VALUES (8, 'Jordan', 'Thương hiệu nhánh huyền thoại thuộc Nike gắn liền với ngôi sao bóng rổ Michael Jordan, biểu tượng của dòng giày bóng rổ hiệu năng cao và văn hóa sneaker sưu tầm.', '2026-11-16 21:10:09', NULL);
INSERT INTO `brands` VALUES (9, 'Under Armour', 'hương hiệu trang phục và giày thể thao hiệu suất cao từ Mỹ, chuyên về công nghệ hỗ trợ vận động cường độ lớn, tập luyện và chạy bộ.', '2026-11-16 21:10:11', NULL);

-- ----------------------------
-- Table structure for cart_items
-- ----------------------------
DROP TABLE IF EXISTS `cart_items`;
CREATE TABLE `cart_items`  (
                               `id` int(11) NOT NULL AUTO_INCREMENT,
                               `cart_id` int(11) NOT NULL,
                               `variant_id` int(11) NOT NULL,
                               `quantity` int(11) NOT NULL,
                               `added_at` datetime NULL DEFAULT NULL,
                               `updated_at` datetime NULL DEFAULT NULL,
                               PRIMARY KEY (`id`) USING BTREE,
                               UNIQUE INDEX `cart_items_index_12`(`cart_id`, `variant_id`) USING BTREE,
                               INDEX `variant_id`(`variant_id`) USING BTREE,
                               CONSTRAINT `cart_items_ibfk_1` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                               CONSTRAINT `cart_items_ibfk_2` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of cart_items
-- ----------------------------

-- ----------------------------
-- Table structure for carts
-- ----------------------------
DROP TABLE IF EXISTS `carts`;
CREATE TABLE `carts`  (
                          `id` int(11) NOT NULL AUTO_INCREMENT,
                          `user_id` int(11) NOT NULL,
                          `created_at` datetime NULL DEFAULT NULL,
                          `updated_at` datetime NULL DEFAULT NULL,
                          PRIMARY KEY (`id`) USING BTREE,
                          UNIQUE INDEX `user_id`(`user_id`) USING BTREE,
                          CONSTRAINT `carts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of carts
-- ----------------------------

-- ----------------------------
-- Table structure for categories
-- ----------------------------
DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories`  (
                               `id` int(11) NOT NULL AUTO_INCREMENT,
                               `parent_id` int(11) NULL DEFAULT NULL,
                               `name` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                               `slug` varchar(180) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                               `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                               `is_active` tinyint(1) NOT NULL DEFAULT 1,
                               `created_at` datetime NULL DEFAULT NULL,
                               `updated_at` datetime NULL DEFAULT NULL,
                               PRIMARY KEY (`id`) USING BTREE,
                               UNIQUE INDEX `slug`(`slug`) USING BTREE,
                               INDEX `parent_id`(`parent_id`) USING BTREE,
                               CONSTRAINT `categories_ibfk_1` FOREIGN KEY (`parent_id`) REFERENCES `categories` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 10 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of categories
-- ----------------------------
INSERT INTO `categories` VALUES (1, NULL, 'Giày Nam', 'giay-nam', 'Tổng hợp các mẫu giày thể thao, sneaker dành cho nam.', 1, '2026-11-16 21:20:31', NULL);
INSERT INTO `categories` VALUES (2, NULL, 'Giày Nữ', 'giay-nu', 'Các dòng giày thời trang, chạy bộ và tập luyện dành riêng cho nữ.', 1, '2026-11-16 21:20:33', NULL);
INSERT INTO `categories` VALUES (3, NULL, 'Giày Unisex', 'giay-unisex', 'Các thiết kế giày phi giới tính, phù hợp cho cả nam và nữ.', 1, '2026-11-16 21:20:36', NULL);
INSERT INTO `categories` VALUES (4, 1, 'Giày Chạy Bộ Nam', 'giay-chay-bo-nam', 'Giày chuyên dụng cho chạy bộ, thiết kế đệm êm, bám đường tốt cho nam.', 1, '2026-11-16 21:20:40', NULL);
INSERT INTO `categories` VALUES (5, 1, 'Giày Sneaker Nam', 'giay-sneaker-nam', 'Giày thời trang dạo phố, phong cách trẻ trung và năng động cho nam.', 1, '2026-11-16 21:20:42', NULL);
INSERT INTO `categories` VALUES (6, 1, 'Giày Đá Bóng Nam', 'giay-da-bong-nam', 'Giày đá banh sân cỏ nhân tạo, đinh dăm TF hoặc đinh tán AG/FG.', 1, '2026-11-16 21:20:44', NULL);
INSERT INTO `categories` VALUES (7, 2, 'Giày Chạy Bộ Nữ', 'giay-chay-bo-nu', 'Giày chạy bộ nữ trọng lượng nhẹ, hỗ trợ nâng đỡ vòm bàn chân.', 1, '2026-11-16 21:20:47', NULL);
INSERT INTO `categories` VALUES (8, 2, 'Giày Sneaker Nữ', 'giay-sneaker-nu', 'Các mẫu sneaker thịnh hành, dễ phối đồ thời trang cho phái nữ.', 1, '2026-11-16 21:20:49', NULL);
INSERT INTO `categories` VALUES (9, 3, 'Giày Thể Thao Unisex', 'giay-the-thao-unisex', 'Các dòng giày basic, dễ mang, phù hợp cho cặp đôi hoặc hội nhóm.', 1, '2026-11-16 21:20:52', NULL);

-- ----------------------------
-- Table structure for colors
-- ----------------------------
DROP TABLE IF EXISTS `colors`;
CREATE TABLE `colors`  (
                           `id` int(11) NOT NULL AUTO_INCREMENT,
                           `name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL COMMENT 'Ví dụ: Đen, Trắng, Xanh Navy',
                           `hex_code` varchar(7) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL COMMENT 'Mã màu hiển thị, ví dụ: #000000',
                           `created_at` datetime NULL DEFAULT NULL,
                           PRIMARY KEY (`id`) USING BTREE,
                           UNIQUE INDEX `name`(`name`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 11 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of colors
-- ----------------------------
INSERT INTO `colors` VALUES (1, 'Đen', '#000000', '2026-11-16 21:22:43');
INSERT INTO `colors` VALUES (2, 'Trắng', '#FFFFFF', '2026-11-16 21:22:43');
INSERT INTO `colors` VALUES (3, 'Xám / Xám Chì', '#808080', '2026-11-16 21:22:43');
INSERT INTO `colors` VALUES (4, 'Xanh Navy', '#000080', '2026-11-16 21:22:43');
INSERT INTO `colors` VALUES (5, 'Đỏ', '#FF0000', '2026-11-16 21:22:43');
INSERT INTO `colors` VALUES (6, 'Xanh Dương', '#0000FF', '2026-11-16 21:22:43');
INSERT INTO `colors` VALUES (7, 'Be / Kem', '#F5F5DC', '2026-11-16 21:22:43');
INSERT INTO `colors` VALUES (8, 'Hồng Pastel', '#FFC0CB', '2026-11-16 21:22:43');
INSERT INTO `colors` VALUES (9, 'Xanh Lá', '#008000', '2026-11-16 21:22:43');
INSERT INTO `colors` VALUES (10, 'Cam', '#FFA500', '2026-11-16 21:22:43');

-- ----------------------------
-- Table structure for conversations
-- ----------------------------
DROP TABLE IF EXISTS `conversations`;
CREATE TABLE `conversations`  (
                                  `id` int(11) NOT NULL AUTO_INCREMENT,
                                  `customer_id` int(11) NOT NULL,
                                  `status` enum('OPEN','CLOSED') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL DEFAULT 'OPEN',
                                  `created_at` datetime NULL DEFAULT NULL,
                                  `updated_at` datetime NULL DEFAULT NULL,
                                  PRIMARY KEY (`id`) USING BTREE,
                                  INDEX `conversations_index_27`(`customer_id`) USING BTREE,
                                  INDEX `conversations_index_28`(`status`) USING BTREE,
                                  CONSTRAINT `conversations_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of conversations
-- ----------------------------

-- ----------------------------
-- Table structure for inventories
-- ----------------------------
DROP TABLE IF EXISTS `inventories`;
CREATE TABLE `inventories`  (
                                `id` int(11) NOT NULL AUTO_INCREMENT,
                                `variant_id` int(11) NOT NULL,
                                `quantity_on_hand` int(11) NOT NULL DEFAULT 0 COMMENT 'Physical stock not yet sold',
                                `quantity_reserved` int(11) NOT NULL DEFAULT 0 COMMENT 'Stock currently held for orders',
                                `updated_at` datetime NULL DEFAULT NULL,
                                PRIMARY KEY (`id`) USING BTREE,
                                UNIQUE INDEX `variant_id`(`variant_id`) USING BTREE,
                                CONSTRAINT `inventories_ibfk_1` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 83 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci COMMENT = 'Available stock = quantity_on_hand - quantity_reserved' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of inventories
-- ----------------------------
INSERT INTO `inventories` VALUES (1, 1, 18, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (2, 2, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (3, 3, 19, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (4, 4, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (5, 5, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (6, 6, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (7, 7, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (8, 8, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (9, 9, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (10, 10, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (11, 11, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (12, 12, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (13, 13, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (14, 14, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (15, 15, 14, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (16, 16, 16, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (17, 17, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (18, 18, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (19, 19, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (20, 20, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (21, 21, 17, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (22, 22, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (23, 23, 19, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (24, 24, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (25, 25, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (26, 26, 16, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (27, 27, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (28, 28, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (29, 29, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (30, 30, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (31, 31, 13, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (32, 32, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (33, 33, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (34, 34, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (35, 35, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (36, 46, 10, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (37, 47, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (38, 48, 19, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (39, 49, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (40, 50, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (41, 56, 11, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (42, 57, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (43, 58, 19, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (44, 59, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (45, 60, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (46, 71, 9, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (47, 72, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (48, 73, 19, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (49, 74, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (50, 75, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (51, 81, 9, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (52, 82, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (53, 83, 19, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (54, 84, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (55, 85, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (56, 91, 18, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (57, 92, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (58, 93, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (59, 94, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (60, 95, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (61, 101, 15, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (62, 102, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (63, 106, 10, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (64, 107, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (65, 111, 16, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (66, 116, 2, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (67, 121, 7, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (68, 126, 14, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (69, 131, 8, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (70, 136, 4, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (71, 141, 4, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (72, 146, 6, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (73, 151, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (74, 161, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (75, 171, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (76, 176, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (77, 181, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (78, 186, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (79, 191, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (80, 196, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (81, 201, 20, 0, '2026-11-16 21:40:17');
INSERT INTO `inventories` VALUES (82, 206, 20, 0, '2026-11-16 21:40:17');

-- ----------------------------
-- Table structure for inventory_transactions
-- ----------------------------
DROP TABLE IF EXISTS `inventory_transactions`;
CREATE TABLE `inventory_transactions`  (
                                           `id` int(11) NOT NULL AUTO_INCREMENT,
                                           `inventory_id` int(11) NOT NULL,
                                           `reservation_id` int(11) NULL DEFAULT NULL,
                                           `transaction_type` enum('STOCK_IN','STOCK_OUT','ADJUSTMENT','RESERVE','RELEASE','COMMIT') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                           `quantity_change` int(11) NOT NULL DEFAULT 0 COMMENT 'Signed change to physical stock',
                                           `reserved_change` int(11) NOT NULL DEFAULT 0 COMMENT 'Signed change to reserved stock',
                                           `reason` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                                           `reference_code` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                                           `created_by` int(11) NULL DEFAULT NULL,
                                           `created_at` datetime NULL DEFAULT NULL,
                                           PRIMARY KEY (`id`) USING BTREE,
                                           INDEX `inventory_transactions_index_9`(`inventory_id`) USING BTREE,
                                           INDEX `inventory_transactions_index_10`(`transaction_type`) USING BTREE,
                                           INDEX `inventory_transactions_index_11`(`created_at`) USING BTREE,
                                           INDEX `reservation_id`(`reservation_id`) USING BTREE,
                                           INDEX `created_by`(`created_by`) USING BTREE,
                                           CONSTRAINT `inventory_transactions_ibfk_1` FOREIGN KEY (`inventory_id`) REFERENCES `inventories` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                                           CONSTRAINT `inventory_transactions_ibfk_2` FOREIGN KEY (`reservation_id`) REFERENCES `stock_reservations` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                                           CONSTRAINT `inventory_transactions_ibfk_3` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of inventory_transactions
-- ----------------------------

-- ----------------------------
-- Table structure for messages
-- ----------------------------
DROP TABLE IF EXISTS `messages`;
CREATE TABLE `messages`  (
                             `id` int(11) NOT NULL AUTO_INCREMENT,
                             `conversation_id` int(11) NOT NULL,
                             `sender_id` int(11) NOT NULL,
                             `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                             `is_read` tinyint(1) NOT NULL DEFAULT 0,
                             `created_at` datetime NULL DEFAULT NULL,
                             PRIMARY KEY (`id`) USING BTREE,
                             INDEX `messages_index_29`(`conversation_id`) USING BTREE,
                             INDEX `messages_index_30`(`sender_id`) USING BTREE,
                             INDEX `messages_index_31`(`created_at`) USING BTREE,
                             CONSTRAINT `messages_ibfk_1` FOREIGN KEY (`conversation_id`) REFERENCES `conversations` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                             CONSTRAINT `messages_ibfk_2` FOREIGN KEY (`sender_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of messages
-- ----------------------------

-- ----------------------------
-- Table structure for notifications
-- ----------------------------
DROP TABLE IF EXISTS `notifications`;
CREATE TABLE `notifications`  (
                                  `id` int(11) NOT NULL AUTO_INCREMENT,
                                  `user_id` int(11) NOT NULL,
                                  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                                  `notification_type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                                  `reference_type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                                  `reference_id` int(11) NULL DEFAULT NULL,
                                  `is_read` tinyint(1) NOT NULL DEFAULT 0,
                                  `read_at` datetime NULL DEFAULT NULL,
                                  `created_at` datetime NULL DEFAULT NULL,
                                  PRIMARY KEY (`id`) USING BTREE,
                                  INDEX `notifications_index_32`(`user_id`) USING BTREE,
                                  INDEX `notifications_index_33`(`is_read`) USING BTREE,
                                  INDEX `notifications_index_34`(`created_at`) USING BTREE,
                                  CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of notifications
-- ----------------------------

-- ----------------------------
-- Table structure for order_items
-- ----------------------------
DROP TABLE IF EXISTS `order_items`;
CREATE TABLE `order_items`  (
                                `id` int(11) NOT NULL AUTO_INCREMENT,
                                `order_id` int(11) NOT NULL,
                                `product_id` int(11) NOT NULL,
                                `variant_id` int(11) NOT NULL,
                                `product_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                `variant_sku` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                `variant_description` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                                `unit_price` decimal(12, 2) NOT NULL,
                                `quantity` int(11) NOT NULL,
                                `line_total` decimal(12, 2) NOT NULL,
                                `created_at` datetime NULL DEFAULT NULL,
                                PRIMARY KEY (`id`) USING BTREE,
                                INDEX `order_items_index_19`(`order_id`) USING BTREE,
                                INDEX `order_items_index_20`(`product_id`) USING BTREE,
                                INDEX `variant_id`(`variant_id`) USING BTREE,
                                CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                                CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                                CONSTRAINT `order_items_ibfk_3` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of order_items
-- ----------------------------

-- ----------------------------
-- Table structure for orders
-- ----------------------------
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders`  (
                           `id` int(11) NOT NULL AUTO_INCREMENT,
                           `order_code` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                           `user_id` int(11) NOT NULL,
                           `status` enum('PENDING','CONFIRMED','PROCESSING','SHIPPED','DELIVERED','CANCELLED') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL DEFAULT 'PENDING',
                           `recipient_name` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                           `recipient_phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                           `province_code` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                           `province_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                           `ward_code` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                           `ward_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                           `address_line` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                           `shipping_method_id` int(11) NULL DEFAULT NULL,
                           `shipping_method_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL COMMENT 'Snapshot of selected method',
                           `subtotal` decimal(12, 2) NOT NULL,
                           `discount_amount` decimal(12, 2) NOT NULL DEFAULT 0.00,
                           `shipping_fee` decimal(12, 2) NOT NULL DEFAULT 0.00,
                           `total_amount` decimal(12, 2) NOT NULL,
                           `customer_note` text CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                           `cancellation_reason` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                           `confirmed_at` datetime NULL DEFAULT NULL,
                           `shipped_at` datetime NULL DEFAULT NULL,
                           `delivered_at` datetime NULL DEFAULT NULL,
                           `cancelled_at` datetime NULL DEFAULT NULL,
                           `created_at` datetime NULL DEFAULT NULL,
                           `updated_at` datetime NULL DEFAULT NULL,
                           PRIMARY KEY (`id`) USING BTREE,
                           UNIQUE INDEX `order_code`(`order_code`) USING BTREE,
                           INDEX `orders_index_16`(`user_id`) USING BTREE,
                           INDEX `orders_index_17`(`status`) USING BTREE,
                           INDEX `orders_index_18`(`created_at`) USING BTREE,
                           INDEX `shipping_method_id`(`shipping_method_id`) USING BTREE,
                           CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                           CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`shipping_method_id`) REFERENCES `shipping_methods` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of orders
-- ----------------------------

-- ----------------------------
-- Table structure for payments
-- ----------------------------
DROP TABLE IF EXISTS `payments`;
CREATE TABLE `payments`  (
                             `id` int(11) NOT NULL AUTO_INCREMENT,
                             `order_id` int(11) NOT NULL,
                             `payment_method` enum('VNPAY','COD') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                             `status` enum('PENDING','SUCCESS','FAILED','REFUNDED','PENDING_COLLECTION','COLLECTED') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL DEFAULT 'PENDING',
                             `amount` decimal(12, 2) NOT NULL,
                             `provider_transaction_ref` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                             `paid_at` datetime NULL DEFAULT NULL,
                             `collected_at` datetime NULL DEFAULT NULL,
                             `failed_at` datetime NULL DEFAULT NULL,
                             `created_at` datetime NULL DEFAULT NULL,
                             `updated_at` datetime NULL DEFAULT NULL,
                             PRIMARY KEY (`id`) USING BTREE,
                             UNIQUE INDEX `provider_transaction_ref`(`provider_transaction_ref`) USING BTREE,
                             INDEX `payments_index_21`(`order_id`) USING BTREE,
                             INDEX `payments_index_22`(`status`) USING BTREE,
                             CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of payments
-- ----------------------------

-- ----------------------------
-- Table structure for product_images
-- ----------------------------
DROP TABLE IF EXISTS `product_images`;
CREATE TABLE `product_images`  (
                                   `id` int(11) NOT NULL AUTO_INCREMENT,
                                   `product_id` int(11) NOT NULL,
                                   `image_url` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                   `public_id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL COMMENT 'Cloudinary public ID',
                                   `is_primary` tinyint(1) NOT NULL DEFAULT 0,
                                   `display_order` int(11) NOT NULL DEFAULT 0,
                                   `created_at` datetime NULL DEFAULT NULL,
                                   PRIMARY KEY (`id`) USING BTREE,
                                   INDEX `product_images_index_7`(`product_id`) USING BTREE,
                                   CONSTRAINT `product_images_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 81 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of product_images
-- ----------------------------
INSERT INTO `product_images` VALUES (1, 1, 'https://supersports.com.vn/cdn/shop/files/FQ8449-400-2.jpg?v=1732699414&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (2, 1, 'https://supersports.com.vn/cdn/shop/files/FQ8449-800-2.jpg?v=1737453570&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (3, 1, 'https://supersports.com.vn/cdn/shop/files/FQ8449-301-2.jpg?v=1745909006&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (4, 2, 'https://supersports.com.vn/cdn/shop/files/HV4069-400-2.jpg?v=1742530689&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (5, 3, 'https://supersports.com.vn/cdn/shop/files/FQ8374-800-2.jpg?v=1737453543&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (6, 4, 'https://supersports.com.vn/cdn/shop/files/FQ8384-800-2_120x@2x.jpg?v=1731317989', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (7, 4, 'https://supersports.com.vn/cdn/shop/files/FQ8384-800-4.jpg?v=1731317989&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (8, 4, 'https://supersports.com.vn/cdn/shop/files/FQ8384-800-5.jpg?v=1731317989&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (9, 5, 'https://supersports.com.vn/cdn/shop/files/DV4337-002-2.jpg?v=1728985613&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (10, 5, 'https://supersports.com.vn/cdn/shop/files/DV4337-400-2.jpg?v=1728985616&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (11, 5, 'https://supersports.com.vn/cdn/shop/files/DV4337-800-2.jpg?v=1737452814&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (12, 6, 'https://supersports.com.vn/cdn/shop/files/IF8818-2.jpg?v=1725005968&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (13, 6, 'https://supersports.com.vn/cdn/shop/files/JH7615-2.jpg?v=1752053821&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (14, 7, 'https://supersports.com.vn/cdn/shop/files/JH7725-1.jpg?v=1752053873&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (15, 7, 'https://supersports.com.vn/cdn/shop/files/IE1231-1.jpg?v=1734691213&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (16, 7, 'https://supersports.com.vn/cdn/shop/files/JH7724-1.jpg?v=1751364866&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (17, 8, 'https://supersports.com.vn/cdn/shop/files/JI1133-1.jpg?v=1752054004&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (18, 8, 'https://supersports.com.vn/cdn/shop/files/ID3769-1.jpg?v=1735887589&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (19, 9, 'https://supersports.com.vn/cdn/shop/files/JR2852-1.jpg?v=1751365503&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (20, 9, 'https://supersports.com.vn/cdn/shop/files/ID9044-1.jpg?v=1734691118&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (21, 10, 'https://supersports.com.vn/cdn/shop/files/IF8867-1.jpg?v=1717755773&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (22, 10, 'https://supersports.com.vn/cdn/shop/files/IF5441-1.jpg?v=1752743122&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (23, 11, 'https://supersports.com.vn/cdn/shop/files/10852201-1.jpg?v=1752054159&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (24, 11, 'https://supersports.com.vn/cdn/shop/files/10852201-3.jpg?v=1752054159&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (25, 11, 'https://supersports.com.vn/cdn/shop/files/10852201-5.jpg?v=1752054160&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (26, 12, 'https://supersports.com.vn/cdn/shop/files/10860501-1.jpg?v=1752054216&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (27, 12, 'https://supersports.com.vn/cdn/shop/files/10860501-3.jpg?v=1752054216&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (28, 12, 'https://supersports.com.vn/cdn/shop/files/10860501-5.jpg?v=1752054216&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (29, 13, 'https://supersports.com.vn/cdn/shop/files/10883501-1.jpg?v=1752054247&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (30, 13, 'https://supersports.com.vn/cdn/shop/files/10883501-3.jpg?v=1752054247&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (31, 13, 'https://supersports.com.vn/cdn/shop/files/10883501-5.jpg?v=1752054247&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (32, 14, 'https://supersports.com.vn/cdn/shop/files/FQ1456-800-1.jpg?v=1737453396&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (33, 14, 'https://supersports.com.vn/cdn/shop/files/FQ1456-800-2.jpg?v=1737453396&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (34, 14, 'https://supersports.com.vn/cdn/shop/files/FQ1456-800-5.jpg?v=1737453396&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (35, 15, 'https://supersports.com.vn/cdn/shop/files/FJ2577-300-1.jpg?v=1737453189&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (36, 15, 'https://supersports.com.vn/cdn/shop/files/FJ2577-300-2.jpg?v=1737453189&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (37, 15, 'https://supersports.com.vn/cdn/shop/files/FJ2577-300-5.jpg?v=1737453190&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (38, 16, 'https://product.hstatic.net/1000061481/product/anh_sp_add_web_3-02-02-01-01-01-01-01-01-01-0104-03_2a3b4bbb7c144191ae4e07635880cea9_1024x1024.jpg', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (39, 16, 'https://product.hstatic.net/1000061481/product/dsc00984_c4733c62890f4d33a8081f9853592414_1024x1024.jpg', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (40, 16, 'https://product.hstatic.net/1000061481/product/dsc00990_e3e90afe7ac945f88f29dcb079cb2dab_1024x1024.jpg', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (41, 17, 'https://product.hstatic.net/1000061481/product/anh_sp_add_web_3-02-02-01-01-01-01-01-01-01-0101-04-03_3482d62c836345f58461a737fdff7b63_1024x1024.jpg', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (42, 17, 'https://product.hstatic.net/1000061481/product/dsc00993_e648af27fb8044e9a480cfff7df828b5_1024x1024.jpg', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (43, 17, 'https://product.hstatic.net/1000061481/product/dsc00999_4b61eb8dff184760a502a5faae4dff92_1024x1024.jpg', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (44, 18, 'https://product.hstatic.net/1000061481/product/anh_sp_add_web_4-02-02-078971-01-2-02-02-02-01-01-02-01_386cf5b2d6ac4e80b5c18bbee1b4e629_1024x1024.jpg', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (45, 18, 'https://product.hstatic.net/1000061481/product/nms03652_66787edc57004a70be6ec1bb88880407_1024x1024.jpg', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (46, 18, 'https://product.hstatic.net/1000061481/product/nms03657_092b10c151194bd5bf3922039acbd87f_1024x1024.jpg', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (47, 19, 'https://product.hstatic.net/1000061481/product/anh_sp_add_web_4-02-02-002-02-02-001-029-01-2-2_d0c4dc6c563e40978e2c0f6316d7ef3c_1024x1024.jpg', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (48, 20, 'https://product.hstatic.net/1000061481/product/anh_sp_add77-01777883901-573-2_e9e65b8724a34533a902354eb461e851_1024x1024.jpg', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (49, 20, 'https://product.hstatic.net/1000061481/product/nms00186_4b806f2b1495466286cadf2ef540cb98_1024x1024.jpg', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (50, 20, 'https://product.hstatic.net/1000061481/product/nms00191_a871acf1353b468090aa42c3352492d7_1024x1024.jpg', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (51, 21, 'https://supersports.com.vn/cdn/shop/files/FD2336-160-1.jpg?v=1728295225&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (52, 21, 'https://supersports.com.vn/cdn/shop/files/FD2336-160-4.jpg?v=1728295225&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (53, 21, 'https://supersports.com.vn/cdn/shop/files/FD2336-160-6.jpg?v=1728295227&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (54, 22, 'https://supersports.com.vn/cdn/shop/files/DR8786-402-1.jpg?v=1717495944&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (55, 22, 'https://supersports.com.vn/cdn/shop/files/DR8786-402-4.jpg?v=1717495944&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (56, 22, 'https://supersports.com.vn/cdn/shop/files/DR8786-402-6.jpg?v=1717495944&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (57, 23, 'https://supersports.com.vn/cdn/shop/files/FQ3681-501-1.jpg?v=1740566699&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (58, 23, 'https://supersports.com.vn/cdn/shop/files/FQ3681-501-4.jpg?v=1740566699&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (59, 23, 'https://supersports.com.vn/cdn/shop/files/FQ3681-501-6.jpg?v=1740566699&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (60, 24, 'https://supersports.com.vn/cdn/shop/files/FB2237-004-1.jpg?v=1725531193&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (61, 24, 'https://supersports.com.vn/cdn/shop/files/FB2237-004-4.jpg?v=1725531193&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (62, 24, 'https://supersports.com.vn/cdn/shop/files/FB2237-004-6.jpg?v=1725531193&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (63, 25, 'https://supersports.com.vn/cdn/shop/files/FQ3681-700-1.jpg?v=1740566732&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (64, 25, 'https://supersports.com.vn/cdn/shop/files/FQ3681-700-4.jpg?v=1740566732&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (65, 25, 'https://supersports.com.vn/cdn/shop/files/FQ3681-700-6.jpg?v=1740566732&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (66, 26, 'https://supersports.com.vn/cdn/shop/files/FQ1285-003-1.jpg?v=1737453319&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (67, 26, 'https://supersports.com.vn/cdn/shop/files/FQ1285-003-4.jpg?v=1737453319&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (68, 26, 'https://supersports.com.vn/cdn/shop/files/FQ1285-003-6.jpg?v=1737453319&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (69, 27, 'https://supersports.com.vn/cdn/shop/files/FB2598-600-1.jpg?v=1737453023&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (70, 27, 'https://supersports.com.vn/cdn/shop/files/FB2598-600-4.jpg?v=1737453023&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (71, 27, 'https://supersports.com.vn/cdn/shop/files/FB2598-600-6.jpg?v=1737453023&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (72, 28, 'https://supersports.com.vn/cdn/shop/files/FD2336-007-1.jpg?v=1728985664&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (73, 28, 'https://supersports.com.vn/cdn/shop/files/FD2336-007-4.jpg?v=1728985664&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (74, 28, 'https://supersports.com.vn/cdn/shop/files/FD2336-007-6.jpg?v=1728985664&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (75, 29, 'https://supersports.com.vn/cdn/shop/files/FB2237-402-1.jpg?v=1728985664&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (76, 29, 'https://supersports.com.vn/cdn/shop/files/FB2237-402-4.jpg?v=1728985665&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (77, 29, 'https://supersports.com.vn/cdn/shop/files/FB2237-402-6.jpg?v=1728985665&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (78, 30, 'https://supersports.com.vn/cdn/shop/files/DX9012-800-1.jpg?v=1721988894&width=1000', NULL, 1, 0, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (79, 30, 'https://supersports.com.vn/cdn/shop/files/DX9012-800-4.jpg?v=1721988894&width=1000', NULL, 0, 1, '2026-11-16 21:32:10');
INSERT INTO `product_images` VALUES (80, 30, 'https://supersports.com.vn/cdn/shop/files/DX9012-800-6.jpg?v=1721988894&width=1000', NULL, 0, 2, '2026-11-16 21:32:10');

-- ----------------------------
-- Table structure for product_variants
-- ----------------------------
DROP TABLE IF EXISTS `product_variants`;
CREATE TABLE `product_variants`  (
                                     `id` int(11) NOT NULL AUTO_INCREMENT,
                                     `product_id` int(11) NOT NULL,
                                     `size_id` int(11) NOT NULL,
                                     `color_id` int(11) NULL DEFAULT NULL,
                                     `sku` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                     `price_override` decimal(12, 2) NULL DEFAULT NULL,
                                     `is_active` tinyint(1) NOT NULL DEFAULT 1,
                                     `created_at` datetime NULL DEFAULT NULL,
                                     `updated_at` datetime NULL DEFAULT NULL,
                                     PRIMARY KEY (`id`) USING BTREE,
                                     UNIQUE INDEX `sku`(`sku`) USING BTREE,
                                     INDEX `product_variants_index_4`(`product_id`) USING BTREE,
                                     INDEX `product_variants_index_5`(`size_id`) USING BTREE,
                                     INDEX `product_variants_index_6`(`color_id`) USING BTREE,
                                     CONSTRAINT `product_variants_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                                     CONSTRAINT `product_variants_ibfk_2` FOREIGN KEY (`size_id`) REFERENCES `sizes` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                                     CONSTRAINT `product_variants_ibfk_3` FOREIGN KEY (`color_id`) REFERENCES `colors` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 207 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of product_variants
-- ----------------------------
INSERT INTO `product_variants` VALUES (1, 1, 4, 6, 'SKU-P1-V1', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (2, 1, 5, 6, 'SKU-P1-V2', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (3, 1, 6, 6, 'SKU-P1-V3', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (4, 1, 7, 6, 'SKU-P1-V4', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (5, 1, 8, 6, 'SKU-P1-V5', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (6, 1, 4, 5, 'SKU-P1-V6', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (7, 1, 5, 5, 'SKU-P1-V7', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (8, 1, 6, 5, 'SKU-P1-V8', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (9, 1, 7, 5, 'SKU-P1-V9', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (10, 1, 8, 5, 'SKU-P1-V10', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (11, 1, 4, 9, 'SKU-P1-V11', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (12, 1, 5, 9, 'SKU-P1-V12', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (13, 1, 6, 9, 'SKU-P1-V13', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (14, 1, 7, 9, 'SKU-P1-V14', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (15, 1, 8, 9, 'SKU-P1-V15', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (16, 2, 4, 4, 'SKU-P2-V16', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (17, 2, 5, 4, 'SKU-P2-V17', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (18, 2, 6, 4, 'SKU-P2-V18', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (19, 2, 7, 4, 'SKU-P2-V19', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (20, 2, 8, 4, 'SKU-P2-V20', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (21, 3, 4, 5, 'SKU-P3-V21', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (22, 3, 5, 5, 'SKU-P3-V22', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (23, 3, 6, 5, 'SKU-P3-V23', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (24, 3, 7, 5, 'SKU-P3-V24', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (25, 3, 8, 5, 'SKU-P3-V25', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (26, 4, 4, 10, 'SKU-P4-V26', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (27, 4, 5, 10, 'SKU-P4-V27', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (28, 4, 6, 10, 'SKU-P4-V28', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (29, 4, 7, 10, 'SKU-P4-V29', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (30, 4, 8, 10, 'SKU-P4-V30', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (31, 5, 4, 1, 'SKU-P5-V31', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (32, 5, 5, 1, 'SKU-P5-V32', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (33, 5, 6, 1, 'SKU-P5-V33', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (34, 5, 7, 1, 'SKU-P5-V34', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (35, 5, 8, 1, 'SKU-P5-V35', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (46, 6, 4, 6, 'SKU-P6-V46', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (47, 6, 5, 6, 'SKU-P6-V47', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (48, 6, 6, 6, 'SKU-P6-V48', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (49, 6, 7, 6, 'SKU-P6-V49', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (50, 6, 8, 6, 'SKU-P6-V50', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (56, 7, 4, 1, 'SKU-P7-V56', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (57, 7, 5, 1, 'SKU-P7-V57', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (58, 7, 6, 1, 'SKU-P7-V58', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (59, 7, 7, 1, 'SKU-P7-V59', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (60, 7, 8, 1, 'SKU-P7-V60', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (71, 8, 4, 1, 'SKU-P8-V71', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (72, 8, 5, 1, 'SKU-P8-V72', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (73, 8, 6, 1, 'SKU-P8-V73', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (74, 8, 7, 1, 'SKU-P8-V74', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (75, 8, 8, 1, 'SKU-P8-V75', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (81, 9, 4, 1, 'SKU-P9-V81', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (82, 9, 5, 1, 'SKU-P9-V82', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (83, 9, 6, 1, 'SKU-P9-V83', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (84, 9, 7, 1, 'SKU-P9-V84', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (85, 9, 8, 1, 'SKU-P9-V85', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (91, 10, 4, 6, 'SKU-P10-V91', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (92, 10, 5, 6, 'SKU-P10-V92', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (93, 10, 6, 6, 'SKU-P10-V93', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (94, 10, 7, 6, 'SKU-P10-V94', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (95, 10, 8, 6, 'SKU-P10-V95', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (101, 11, 4, 6, 'SKU-P11-V101', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (102, 11, 5, 6, 'SKU-P11-V102', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (106, 12, 4, 2, 'SKU-P12-V106', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (107, 12, 5, 2, 'SKU-P12-V107', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (111, 13, 4, 2, 'SKU-P13-V111', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (116, 14, 4, 5, 'SKU-P14-V116', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (121, 15, 4, 6, 'SKU-P15-V121', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (126, 16, 4, 3, 'SKU-P16-V126', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (131, 17, 4, 2, 'SKU-P17-V131', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (136, 18, 4, 5, 'SKU-P18-V136', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (141, 19, 4, 2, 'SKU-P19-V141', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (146, 20, 4, 2, 'SKU-P20-V146', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (151, 21, 4, 2, 'SKU-P21-V151', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (161, 22, 4, 6, 'SKU-P22-V161', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (171, 23, 4, 3, 'SKU-P23-V171', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (176, 24, 4, 1, 'SKU-P24-V176', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (181, 25, 4, 10, 'SKU-P25-V181', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (186, 26, 4, 1, 'SKU-P26-V186', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (191, 27, 4, 5, 'SKU-P27-V191', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (196, 28, 4, 1, 'SKU-P28-V196', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (201, 29, 4, 6, 'SKU-P29-V201', NULL, 1, '2026-11-16 21:40:17', NULL);
INSERT INTO `product_variants` VALUES (206, 30, 4, 5, 'SKU-P30-V206', NULL, 1, '2026-11-16 21:40:17', NULL);

-- ----------------------------
-- Table structure for products
-- ----------------------------
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products`  (
                             `id` int(11) NOT NULL AUTO_INCREMENT,
                             `brand_id` int(11) NULL DEFAULT NULL,
                             `category_id` int(11) NOT NULL,
                             `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                             `slug` varchar(280) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                             `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                             `base_price` decimal(12, 2) NOT NULL,
                             `status` enum('DRAFT','ACTIVE','INACTIVE') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL DEFAULT 'DRAFT',
                             `created_at` datetime NULL DEFAULT NULL,
                             `updated_at` datetime NULL DEFAULT NULL,
                             `deleted_at` datetime NULL DEFAULT NULL,
                             PRIMARY KEY (`id`) USING BTREE,
                             UNIQUE INDEX `slug`(`slug`) USING BTREE,
                             INDEX `products_index_1`(`brand_id`) USING BTREE,
                             INDEX `products_index_2`(`category_id`) USING BTREE,
                             INDEX `products_index_3`(`status`) USING BTREE,
                             CONSTRAINT `products_ibfk_1` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                             CONSTRAINT `products_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 31 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of products
-- ----------------------------
INSERT INTO `products` VALUES (1, 1, 2, 'Giày Bóng Đá Dành Cho Sân Cỏ Nhân Tạo Nam Nike Zoom Vapor 16 Academy', 'giay-bong-da-nike-zoom-vapor-16-1', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (2, 1, 2, 'Giàu Đá Bóng Dành Cho Sân Cỏ Nhân Tạo Nam Nike Phantom Gx Ii Academy Erling Haaland', 'giay-da-bong-nike-phantom-gx-ii-2', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2889000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (3, 1, 2, 'Giày Đá Bóng Dành Cho Mọi Loại Sân Nam Nike Zoom Vapor 16 Academy Fg/Mg', 'giay-da-bong-nike-zoom-vapor-16-fg-3', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (4, 1, 2, 'Giày Đá Bóng Sân Cỏ Nhân Tạo Nam Nike Air Zoom Mercurial Vapor 16 Academy Tf Mbappé Personal Edition', 'giay-da-bong-nike-mercurial-vapor-16-mbappe-4', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2889000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (5, 1, 2, 'Giày Đá Bóng Dành Cho Sân Cỏ Tự Nhiên Nam Nike Legend 10 Academy', 'giay-da-bong-nike-legend-10-academy-5', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2579000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (6, 2, 2, 'Giày Đá Bóng Nam Adidas F50 Elite Firm Ground (Dành Cho Sân Cỏ Tự Nhiên)', 'giay-da-bong-adidas-f50-elite-fg-6', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2889000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (7, 2, 2, 'Giày Đá Bóng Dành Cho Sân Cỏ Nhân Tạo Nam Adidas F50 League', 'giay-da-bong-adidas-f50-league-7', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (8, 2, 2, 'Giày Đá Bóng Dành Cho Sân Cỏ Nhân Tạo Nam Adidas Predator League', 'giay-da-bong-adidas-predator-league-8', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2889000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (9, 2, 2, 'Giày Đá Bóng Sân Cỏ Nhân Tạo Nam Adidas Copa Pure Iii League', 'giay-da-bong-adidas-copa-pure-iii-9', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2889000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (10, 2, 2, 'Giày Đá Bóng Nam Adidas Predator Elite Firm Ground (Dành Cho Sân Cỏ Tự Nhiên)', 'giay-da-bong-adidas-predator-elite-fg-10', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2579000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (11, 3, 2, 'Giày Đá Bóng Dành Cho Sân Cỏ Nhân Tạo Nam Puma Ultra 6 Match Tt', 'giay-da-bong-puma-ultra-6-match-11', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2889000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (12, 3, 2, 'Giày Đá Bóng Dành Cho Sân Cỏ Nhân Tạo Nam Puma Future 8 Play Tt', 'giay-da-bong-puma-future-8-play-12', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2889000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (13, 3, 2, 'Giày Đá Bóng Dành Cho Sân Cỏ Nhân Tạo Nam Puma King Match Tt', 'giay-da-bong-puma-king-match-13', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2889000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (14, 1, 2, 'Giày Đá Bóng Dành Cho Mọi Loại Sân Nam Nike Zm Superfly 10 Acad Fg/Mg', 'giay-da-bong-nike-zm-superfly-10-14', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2579000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (15, 1, 2, 'Giày Bóng Đá Dành Cho Sân Cỏ Nhân Tạo Nam Nike Phantom Gx Ii Academy Tf', 'giay-da-bong-nike-phantom-gx-ii-tf-15', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2889000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (16, 4, 2, 'Giày đá bóng Mizuno Morelia II Pro AG', 'giay-da-bong-mizuno-morelia-ii-16', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (17, 4, 2, 'Giày đá bóng Mizuno Morelia II Pro AG (v2)', 'giay-da-bong-mizuno-morelia-ii-v2-17', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2889000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (18, 4, 2, 'Giày đá bóng Mizuno Alpha II Pro FG Red Ruby Pack', 'giay-da-bong-mizuno-alpha-ii-18', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (19, 4, 2, 'Giày đá bóng Mizuno Morelia Neo Sala Beta Made in Japan TF Platinum Silver', 'giay-da-bong-mizuno-morelia-neo-19', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (20, 4, 2, 'Giày đá bóng Mizuno Morelia Sala Elite AS TF Frontier Pack', 'giay-da-bong-mizuno-morelia-sala-20', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (21, 1, 3, 'Giày Bóng Rổ Nam Nike Jordan One Take 5 Pf', 'giay-bong-ro-nike-jordan-one-take-21', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2579000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (22, 1, 3, 'Giày Bóng Rổ Nam Nike Ja 1 Ep', 'giay-bong-ro-nike-ja-1-ep-22', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (23, 1, 3, 'Giày Bóng Rổ Nam Nike Giannis Immortality 4 Ep', 'giay-bong-ro-nike-giannis-immortality-23', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (24, 1, 3, 'Giày Bóng Rổ Nam Nike Lebron Witness Viii Ep', 'giay-bong-ro-nike-lebron-witness-viii-24', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (25, 1, 3, 'Giày Bóng Rổ Nam Nike Giannis Immortality 4 Ep (v2)', 'giay-bong-ro-nike-giannis-immortality-v2-25', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (26, 1, 3, 'Giày Bóng Rổ Nam Nike Jordan Luka 3 Pf', 'giay-bong-ro-nike-jordan-luka-3-26', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (27, 1, 3, 'Giày Bóng Rổ Nam Nike Air Zoom G.T. Cut Academy Ep', 'giay-bong-ro-nike-air-zoom-gt-cut-27', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (28, 1, 3, 'Giày Bóng Rổ Nam Nike Jordan One Take 5 Pf (v2)', 'giay-bong-ro-nike-jordan-one-take-v2-28', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (29, 1, 3, 'Giày Bóng Rổ Nam Nike Lebron Witness Viii Ep (v2)', 'giay-bong-ro-nike-lebron-witness-v2-29', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);
INSERT INTO `products` VALUES (30, 1, 3, 'Giày Bóng Rổ Nam Nike Jordan Luka 2 Pf', 'giay-bong-ro-nike-jordan-luka-2-30', 'Bạn đã sẵn sàng nâng tầm cuộc chơi? Với [Tên Giày], mỗi bước chạy, mỗi pha chạm bóng của bạn sẽ trở nên sắc bén và hiệu quả hơn bao giờ hết.', 2719000.00, 'ACTIVE', '2026-11-16 21:32:10', NULL, NULL);

-- ----------------------------
-- Table structure for reviews
-- ----------------------------
DROP TABLE IF EXISTS `reviews`;
CREATE TABLE `reviews`  (
                            `id` int(11) NOT NULL AUTO_INCREMENT,
                            `user_id` int(11) NOT NULL,
                            `product_id` int(11) NOT NULL,
                            `order_item_id` int(11) NOT NULL,
                            `rating` int(11) NOT NULL COMMENT '1 to 5 stars',
                            `comment` text CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                            `status` enum('VISIBLE','HIDDEN') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL DEFAULT 'VISIBLE',
                            `created_at` datetime NULL DEFAULT NULL,
                            `updated_at` datetime NULL DEFAULT NULL,
                            PRIMARY KEY (`id`) USING BTREE,
                            UNIQUE INDEX `reviews_index_23`(`user_id`, `product_id`) USING BTREE,
                            UNIQUE INDEX `reviews_index_24`(`order_item_id`) USING BTREE,
                            INDEX `reviews_index_25`(`product_id`) USING BTREE,
                            INDEX `reviews_index_26`(`status`) USING BTREE,
                            CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                            CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                            CONSTRAINT `reviews_ibfk_3` FOREIGN KEY (`order_item_id`) REFERENCES `order_items` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of reviews
-- ----------------------------

-- ----------------------------
-- Table structure for roles
-- ----------------------------
DROP TABLE IF EXISTS `roles`;
CREATE TABLE `roles`  (
                          `id` int(11) NOT NULL AUTO_INCREMENT,
                          `name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL COMMENT 'CUSTOMER or ADMIN',
                          PRIMARY KEY (`id`) USING BTREE,
                          UNIQUE INDEX `name`(`name`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of roles
-- ----------------------------

-- ----------------------------
-- Table structure for shipping_methods
-- ----------------------------
DROP TABLE IF EXISTS `shipping_methods`;
CREATE TABLE `shipping_methods`  (
                                     `id` int(11) NOT NULL AUTO_INCREMENT,
                                     `code` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL COMMENT 'STANDARD, EXPRESS, SAME_DAY',
                                     `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                     `description` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                                     `is_active` tinyint(1) NOT NULL DEFAULT 1,
                                     `created_at` datetime NULL DEFAULT NULL,
                                     `updated_at` datetime NULL DEFAULT NULL,
                                     PRIMARY KEY (`id`) USING BTREE,
                                     UNIQUE INDEX `code`(`code`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of shipping_methods
-- ----------------------------

-- ----------------------------
-- Table structure for sizes
-- ----------------------------
DROP TABLE IF EXISTS `sizes`;
CREATE TABLE `sizes`  (
                          `id` int(11) NOT NULL AUTO_INCREMENT,
                          `name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL COMMENT 'Ví dụ: 39, 40, US 8',
                          `display_order` int(11) NOT NULL DEFAULT 0 COMMENT 'Dùng để sắp xếp size trên web',
                          `created_at` datetime NULL DEFAULT NULL,
                          PRIMARY KEY (`id`) USING BTREE,
                          UNIQUE INDEX `name`(`name`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 11 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sizes
-- ----------------------------
INSERT INTO `sizes` VALUES (1, '36', 1, '2026-11-16 21:22:52');
INSERT INTO `sizes` VALUES (2, '37', 2, '2026-11-16 21:22:52');
INSERT INTO `sizes` VALUES (3, '38', 3, '2026-11-16 21:22:52');
INSERT INTO `sizes` VALUES (4, '39', 4, '2026-11-16 21:22:52');
INSERT INTO `sizes` VALUES (5, '40', 5, '2026-11-16 21:22:52');
INSERT INTO `sizes` VALUES (6, '41', 6, '2026-11-16 21:22:52');
INSERT INTO `sizes` VALUES (7, '42', 7, '2026-11-16 21:22:52');
INSERT INTO `sizes` VALUES (8, '43', 8, '2026-11-16 21:22:52');
INSERT INTO `sizes` VALUES (9, '44', 9, '2026-11-16 21:22:52');
INSERT INTO `sizes` VALUES (10, '45', 10, '2026-11-16 21:22:52');

-- ----------------------------
-- Table structure for stock_reservations
-- ----------------------------
DROP TABLE IF EXISTS `stock_reservations`;
CREATE TABLE `stock_reservations`  (
                                       `id` int(11) NOT NULL AUTO_INCREMENT,
                                       `inventory_id` int(11) NOT NULL,
                                       `order_item_id` int(11) NOT NULL,
                                       `quantity` int(11) NOT NULL,
                                       `status` enum('ACTIVE','COMMITTED','RELEASED') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL DEFAULT 'ACTIVE',
                                       `reserved_at` datetime NOT NULL,
                                       `expires_at` datetime NULL DEFAULT NULL COMMENT 'VNPay timeout policy TBD',
                                       `completed_at` datetime NULL DEFAULT NULL,
                                       PRIMARY KEY (`id`) USING BTREE,
                                       UNIQUE INDEX `order_item_id`(`order_item_id`) USING BTREE,
                                       INDEX `stock_reservations_index_8`(`inventory_id`, `status`) USING BTREE,
                                       CONSTRAINT `stock_reservations_ibfk_1` FOREIGN KEY (`inventory_id`) REFERENCES `inventories` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                                       CONSTRAINT `stock_reservations_ibfk_2` FOREIGN KEY (`order_item_id`) REFERENCES `order_items` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of stock_reservations
-- ----------------------------

-- ----------------------------
-- Table structure for user_addresses
-- ----------------------------
DROP TABLE IF EXISTS `user_addresses`;
CREATE TABLE `user_addresses`  (
                                   `id` int(11) NOT NULL AUTO_INCREMENT,
                                   `user_id` int(11) NOT NULL,
                                   `recipient_name` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                   `phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                   `province_code` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                   `province_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                   `ward_code` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                   `ward_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                   `address_line` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                                   `is_default` tinyint(1) NOT NULL DEFAULT 0,
                                   `created_at` datetime NULL DEFAULT NULL,
                                   `updated_at` datetime NULL DEFAULT NULL,
                                   PRIMARY KEY (`id`) USING BTREE,
                                   INDEX `user_id`(`user_id`) USING BTREE,
                                   CONSTRAINT `user_addresses_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of user_addresses
-- ----------------------------

-- ----------------------------
-- Table structure for users
-- ----------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users`  (
                          `id` int(11) NOT NULL AUTO_INCREMENT,
                          `role_id` int(11) NOT NULL,
                          `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                          `password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                          `full_name` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                          `phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                          `avatar_url` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                          `status` enum('ACTIVE','LOCKED') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL DEFAULT 'ACTIVE',
                          `email_verified_at` datetime NULL DEFAULT NULL,
                          `created_at` datetime NULL DEFAULT NULL,
                          `updated_at` datetime NULL DEFAULT NULL,
                          PRIMARY KEY (`id`) USING BTREE,
                          UNIQUE INDEX `email`(`email`) USING BTREE,
                          INDEX `role_id`(`role_id`) USING BTREE,
                          CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of users
-- ----------------------------

-- ----------------------------
-- Table structure for voucher_usages
-- ----------------------------
DROP TABLE IF EXISTS `voucher_usages`;
CREATE TABLE `voucher_usages`  (
                                   `id` int(11) NOT NULL AUTO_INCREMENT,
                                   `voucher_id` int(11) NOT NULL,
                                   `user_id` int(11) NOT NULL,
                                   `order_id` int(11) NOT NULL,
                                   `discount_amount` decimal(12, 2) NOT NULL COMMENT 'Số tiền thực tế mà voucher này giảm cho đơn hàng',
                                   `used_at` datetime NULL DEFAULT NULL,
                                   PRIMARY KEY (`id`) USING BTREE,
                                   INDEX `voucher_usages_index_13`(`voucher_id`) USING BTREE,
                                   INDEX `voucher_usages_index_14`(`user_id`) USING BTREE,
                                   INDEX `voucher_usages_index_15`(`order_id`) USING BTREE,
                                   CONSTRAINT `voucher_usages_ibfk_1` FOREIGN KEY (`voucher_id`) REFERENCES `vouchers` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                                   CONSTRAINT `voucher_usages_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
                                   CONSTRAINT `voucher_usages_ibfk_3` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of voucher_usages
-- ----------------------------

-- ----------------------------
-- Table structure for vouchers
-- ----------------------------
DROP TABLE IF EXISTS `vouchers`;
CREATE TABLE `vouchers`  (
                             `id` int(11) NOT NULL AUTO_INCREMENT,
                             `code` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                             `description` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NULL DEFAULT NULL,
                             `discount_type` enum('PERCENTAGE','FIXED_AMOUNT') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
                             `discount_value` decimal(12, 2) NOT NULL,
                             `minimum_order_value` decimal(12, 2) NOT NULL DEFAULT 0.00,
                             `maximum_discount` decimal(12, 2) NULL DEFAULT NULL,
                             `usage_limit` int(11) NULL DEFAULT NULL,
                             `used_count` int(11) NOT NULL DEFAULT 0,
                             `start_at` datetime NULL DEFAULT NULL,
                             `end_at` datetime NULL DEFAULT NULL,
                             `is_active` tinyint(1) NOT NULL DEFAULT 1,
                             `created_at` datetime NULL DEFAULT NULL,
                             `updated_at` datetime NULL DEFAULT NULL,
                             PRIMARY KEY (`id`) USING BTREE,
                             UNIQUE INDEX `code`(`code`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_vietnamese_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of vouchers
-- ----------------------------

SET FOREIGN_KEY_CHECKS = 1;
