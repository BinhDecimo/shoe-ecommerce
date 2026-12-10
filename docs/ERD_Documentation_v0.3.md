# Shoe E-commerce — ERD Documentation

**Version:** 0.3 (Official)  
**Date:** 15/11/2026  
**Database:** MySQL

This document describes the tables, columns, data types, constraints, and relationships in the Shoe E-commerce ERD. All primary keys and foreign keys have been standardized to the `INT` data type.

**Conventions:** `PK` = Primary Key; `FK` = Foreign Key; `UNIQUE` = unique value; `NOT NULL` = required; `NULL` = nullable. Foreign keys are listed separately in the **Foreign Key (FK / Ref)** column.

---

# 1. Detailed Table and Column Descriptions

## 1.1 Identity & Access

### `roles` — Roles

Stores the roles supported by the system. Expected to include only `CUSTOMER` and `ADMIN`.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Role ID |
| `name` | VARCHAR(50) | NOT NULL, UNIQUE | — | Role name (`CUSTOMER` or `ADMIN`) |

### `users` — Users

Stores login credentials and profile information for Customers and Admins. Each user belongs to one role.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | User ID |
| `role_id` | INT | NOT NULL | roles.id | Role |
| `email` | VARCHAR(255) | NOT NULL, UNIQUE | — | Login email |
| `password` | VARCHAR(255) | NULL | — | Hashed password; NULL if using OAuth only |
| `full_name` | VARCHAR(150) | NULL | — | Full name |
| `phone` | VARCHAR(20) | NULL | — | Phone number |
| `avatar_url` | VARCHAR(500) | NULL | — | Avatar image URL |
| `status` | account_status | NOT NULL, DEFAULT ACTIVE | — | `ACTIVE` or `LOCKED` |
| `email_verified_at` | DATETIME | NULL | — | Timestamp when email was verified (`NULL` = unverified) |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

### `auth_providers` — External Account Links

Stores account IDs issued by OAuth providers, such as Google.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Link ID |
| `user_id` | INT | NOT NULL | users.id | Owning user |
| `provider` | VARCHAR(50) | NOT NULL | — | OAuth provider, e.g., `GOOGLE` |
| `provider_user_id` | VARCHAR(255) | NOT NULL | — | User ID at the provider |
| `created_at` | DATETIME | NULL | — | Timestamp when linked |

**Unique:** (`provider`, `provider_user_id`).

### `user_addresses` — User Addresses

Stores Customer addresses following Vietnam's two-tier administrative model (Province/City and Ward/Commune). Orders still store a separate address snapshot to preserve historical data.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Address ID |
| `user_id` | INT | NOT NULL | users.id | Address owner |
| `recipient_name` | VARCHAR(150) | NOT NULL | — | Recipient name |
| `phone` | VARCHAR(20) | NOT NULL | — | Phone number |
| `province_code` | VARCHAR(20) | NOT NULL | — | Province/City code |
| `province_name` | VARCHAR(100) | NOT NULL | — | Province/City name |
| `ward_code` | VARCHAR(20) | NOT NULL | — | Ward/Commune code |
| `ward_name` | VARCHAR(100) | NOT NULL | — | Ward/Commune name |
| `address_line` | VARCHAR(255) | NOT NULL | — | Street address, house number, village/hamlet |
| `is_default` | BOOLEAN | NOT NULL, DEFAULT FALSE | — | Default address flag |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

---

## 1.2 Product Catalog

### `brands` — Brands

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Brand ID |
| `name` | VARCHAR(150) | NOT NULL, UNIQUE | — | Brand name |
| `description` | TEXT | NULL | — | Description |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

### `categories` — Categories

Supports parent/child categories via `parent_id`.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Category ID |
| `parent_id` | INT | NULL | categories.id | Parent category |
| `name` | VARCHAR(150) | NOT NULL | — | Category name |
| `slug` | VARCHAR(180) | NOT NULL, UNIQUE | — | SEO-friendly URL slug |
| `description` | TEXT | NULL | — | Description |
| `is_active` | BOOLEAN | NOT NULL, DEFAULT TRUE | — | Active status |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

### `colors` — Colors

Standardized lookup table for colors and display hex codes on the UI.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Color ID |
| `name` | VARCHAR(50) | NOT NULL, UNIQUE | — | Color name (e.g., Black, White, Navy Blue) |
| `hex_code` | VARCHAR(7) | NULL | — | Display Hex color code (e.g., `#000000`) |
| `created_at` | DATETIME | NULL | — | Creation timestamp |

### `sizes` — Shoe Sizes

Standardized lookup table for shoe sizes and display order.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Size ID |
| `name` | VARCHAR(30) | NOT NULL, UNIQUE | — | Size name (e.g., `39`, `40`, `US 8`) |
| `display_order` | INT | NOT NULL, DEFAULT 0 | — | Sort order on the UI |
| `created_at` | DATETIME | NULL | — | Creation timestamp |

### `products` — Products

Stores general information for a shoe model. Sizes, colors, SKUs, and inventory belong to `product_variants`.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Product ID |
| `brand_id` | INT | NULL | brands.id | Brand |
| `category_id` | INT | NOT NULL | categories.id | Category |
| `name` | VARCHAR(255) | NOT NULL | — | Product name |
| `slug` | VARCHAR(280) | NOT NULL, UNIQUE | — | SEO-friendly URL slug |
| `description` | TEXT | NULL | — | Detailed description |
| `base_price` | DECIMAL(12,2) | NOT NULL | — | Base price |
| `status` | product_status | NOT NULL, DEFAULT DRAFT | — | `DRAFT` / `ACTIVE` / `INACTIVE` |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |
| `deleted_at` | DATETIME | NULL | — | Soft deletion timestamp |

### `product_variants` — Product Variants

Represents a specific option combination such as shoe model + size + color. Inventory is managed per variant.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Variant ID |
| `product_id` | INT | NOT NULL | products.id | Parent product |
| `size_id` | INT | NOT NULL | sizes.id | Shoe size |
| `color_id` | INT | NULL | colors.id | Shoe color |
| `sku` | VARCHAR(100) | NOT NULL, UNIQUE | — | Unique SKU identifier |
| `price_override` | DECIMAL(12,2) | NULL | — | Custom price; NULL falls back to `base_price` |
| `is_active` | BOOLEAN | NOT NULL, DEFAULT TRUE | — | Whether the variant is available for sale |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

### `product_images` — Product Images

The database stores image URLs and Cloudinary public IDs; actual image files are hosted on Cloudinary.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Image ID |
| `product_id` | INT | NOT NULL | products.id | Product |
| `image_url` | VARCHAR(500) | NOT NULL | — | Display image URL |
| `public_id` | VARCHAR(255) | NULL | — | Cloudinary public ID for file management/deletion |
| `is_primary` | BOOLEAN | NOT NULL, DEFAULT FALSE | — | Primary image flag |
| `display_order` | INT | NOT NULL, DEFAULT 0 | — | Display sort order |
| `created_at` | DATETIME | NULL | — | Creation timestamp |

---

## 1.3 Inventory

### `inventories` — Inventories

Each variant has one inventory record. `quantity_on_hand` represents physical stock available in the warehouse; `quantity_reserved` represents stock currently reserved for orders awaiting payment/confirmation.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Inventory ID |
| `variant_id` | INT | NOT NULL, UNIQUE | product_variants.id | Managed variant |
| `quantity_on_hand` | INT | NOT NULL, DEFAULT 0 | — | Physical quantity in the warehouse |
| `quantity_reserved` | INT | NOT NULL, DEFAULT 0 | — | Temporarily reserved quantity |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

`available_quantity = quantity_on_hand - quantity_reserved`.

Ensure that `quantity_on_hand >= 0`, `quantity_reserved >= 0`, and `quantity_reserved <= quantity_on_hand`.

### `stock_reservations` — Stock Reservations

Links reserved stock quantities to individual order items, tracking which order is holding stock and preventing duplicate processing.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Reservation ID |
| `inventory_id` | INT | NOT NULL | inventories.id | Related inventory record |
| `order_item_id` | INT | NOT NULL, UNIQUE | order_items.id | Order item holding the stock |
| `quantity` | INT | NOT NULL | — | Reserved quantity |
| `status` | reservation_status | NOT NULL, DEFAULT ACTIVE | — | `ACTIVE` / `COMMITTED` / `RELEASED` |
| `reserved_at` | DATETIME | NOT NULL | — | Reservation timestamp |
| `expires_at` | DATETIME | NULL | — | Reservation expiration timestamp (e.g., VNPay timeout) |
| `completed_at` | DATETIME | NULL | — | Commit/release timestamp |

### `inventory_transactions` — Inventory Transactions

Logs stock inbound, outbound, adjustment, reservation, release, and commit history for auditing and reconciliation.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Transaction ID |
| `inventory_id` | INT | NOT NULL | inventories.id | Affected inventory record |
| `reservation_id` | INT | NULL | stock_reservations.id | Related reservation |
| `transaction_type` | inventory_transaction_type | NOT NULL | — | Transaction type |
| `quantity_change` | INT | NOT NULL, DEFAULT 0 | — | Change in physical quantity (negative indicates a decrease) |
| `reserved_change` | INT | NOT NULL, DEFAULT 0 | — | Change in reserved quantity (negative indicates a decrease) |
| `reason` | VARCHAR(500) | NULL | — | Reason for transaction |
| `reference_code` | VARCHAR(100) | NULL | — | Voucher/reference code |
| `created_by` | INT | NULL | users.id | User who performed the action; NULL if system-generated |
| `created_at` | DATETIME | NULL | — | Timestamp |

---

## 1.4 Shopping Cart

### `carts` — Shopping Carts

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Cart ID |
| `user_id` | INT | NOT NULL, UNIQUE | users.id | Cart owner; one cart per user |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

### `cart_items` — Cart Items

Adding items to a cart does not reserve inventory; stock is re-validated during checkout and order creation.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Item ID |
| `cart_id` | INT | NOT NULL | carts.id | Containing cart |
| `variant_id` | INT | NOT NULL | product_variants.id | Selected variant |
| `quantity` | INT | NOT NULL | — | Desired purchase quantity |
| `added_at` | DATETIME | NULL | — | Timestamp when added |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

**Unique:** (`cart_id`, `variant_id`).

---

## 1.5 Shipping

### `shipping_methods` — Shipping Methods

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Shipping method ID |
| `code` | VARCHAR(50) | NOT NULL, UNIQUE | — | `STANDARD` / `EXPRESS` / `SAME_DAY` |
| `name` | VARCHAR(100) | NOT NULL | — | Display name |
| `description` | VARCHAR(255) | NULL | — | Description |
| `is_active` | BOOLEAN | NOT NULL, DEFAULT TRUE | — | Whether the method is currently offered |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

---

## 1.6 Voucher

### `vouchers` — Vouchers

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Voucher ID |
| `code` | VARCHAR(50) | NOT NULL, UNIQUE | — | Discount code |
| `description` | VARCHAR(255) | NULL | — | Description |
| `discount_type` | voucher_discount_type | NOT NULL | — | `PERCENTAGE` / `FIXED_AMOUNT` |
| `discount_value` | DECIMAL(12,2) | NOT NULL | — | Discount value |
| `minimum_order_value` | DECIMAL(12,2) | NOT NULL, DEFAULT 0 | — | Minimum order value required |
| `maximum_discount` | DECIMAL(12,2) | NULL | — | Maximum discount cap |
| `usage_limit` | INT | NULL | — | Maximum total uses allowed |
| `used_count` | INT | NOT NULL, DEFAULT 0 | — | Number of times used |
| `start_at` | DATETIME | NULL | — | Valid from timestamp |
| `end_at` | DATETIME | NULL | — | Valid until timestamp |
| `is_active` | BOOLEAN | NOT NULL, DEFAULT TRUE | — | Active status flag |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

### `voucher_usages` — Voucher Usages

Supports applying multiple vouchers to a single order via a 1-to-many relationship between `orders` and `voucher_usages`.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Usage ID |
| `voucher_id` | INT | NOT NULL | vouchers.id | Applied voucher |
| `user_id` | INT | NOT NULL | users.id | Customer who used the voucher |
| `order_id` | INT | NOT NULL | orders.id | Applied order (allows multiple vouchers per order) |
| `discount_amount` | DECIMAL(12,2) | NOT NULL | — | Actual discount amount applied by this voucher |
| `used_at` | DATETIME | NULL | — | Timestamp recorded |

---

## 1.7 Order & Payment

### `orders` — Orders

Stores order summary information, current status, a two-tier administrative address snapshot, and monetary totals at the time of placement.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Order ID |
| `order_code` | VARCHAR(50) | NOT NULL, UNIQUE | — | Display order code |
| `user_id` | INT | NOT NULL | users.id | Ordering customer |
| `status` | order_status | NOT NULL, DEFAULT PENDING | — | Current order status |
| `recipient_name` | VARCHAR(150) | NOT NULL | — | Recipient name snapshot |
| `recipient_phone` | VARCHAR(20) | NOT NULL | — | Recipient phone snapshot |
| `province_code` | VARCHAR(20) | NOT NULL | — | Province/City code snapshot |
| `province_name` | VARCHAR(100) | NOT NULL | — | Province/City name snapshot |
| `ward_code` | VARCHAR(20) | NOT NULL | — | Ward/Commune code snapshot |
| `ward_name` | VARCHAR(100) | NOT NULL | — | Ward/Commune name snapshot |
| `address_line` | VARCHAR(255) | NOT NULL | — | Detailed street address snapshot |
| `shipping_method_id` | INT | NULL | shipping_methods.id | Selected shipping method |
| `shipping_method_name` | VARCHAR(100) | NOT NULL | — | Shipping method name snapshot |
| `subtotal` | DECIMAL(12,2) | NOT NULL | — | Item subtotal before discounts and shipping |
| `discount_amount` | DECIMAL(12,2) | NOT NULL, DEFAULT 0 | — | Total discount amount |
| `shipping_fee` | DECIMAL(12,2) | NOT NULL, DEFAULT 0 | — | Shipping fee |
| `total_amount` | DECIMAL(12,2) | NOT NULL | — | Total payable amount |
| `customer_note` | TEXT | NULL | — | Customer note |
| `cancellation_reason` | VARCHAR(500) | NULL | — | Cancellation reason |
| `confirmed_at` | DATETIME | NULL | — | Confirmation timestamp |
| `shipped_at` | DATETIME | NULL | — | Shipment timestamp |
| `delivered_at` | DATETIME | NULL | — | Delivery timestamp |
| `cancelled_at` | DATETIME | NULL | — | Cancellation timestamp |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

Order status includes six values: `PENDING`, `CONFIRMED`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`.

### `order_items` — Order Items

Stores each purchased variant along with snapshots of its name, SKU, and price so historical orders remain unchanged if the catalog is modified.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Order item ID |
| `order_id` | INT | NOT NULL | orders.id | Owning order |
| `product_id` | INT | NOT NULL | products.id | Parent product |
| `variant_id` | INT | NOT NULL | product_variants.id | Purchased variant |
| `product_name` | VARCHAR(255) | NOT NULL | — | Product name snapshot |
| `variant_sku` | VARCHAR(100) | NOT NULL | — | SKU snapshot |
| `variant_description` | VARCHAR(150) | NULL | — | Size/color snapshot |
| `unit_price` | DECIMAL(12,2) | NOT NULL | — | Unit price at time of purchase |
| `quantity` | INT | NOT NULL | — | Quantity |
| `line_total` | DECIMAL(12,2) | NOT NULL | — | Unit price * quantity |
| `created_at` | DATETIME | NULL | — | Creation timestamp |

### `payments` — Payments

Decouples payment status from order status. Supports VNPay and COD.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Payment ID |
| `order_id` | INT | NOT NULL | orders.id | Related order |
| `payment_method` | payment_method | NOT NULL | — | `VNPAY` / `COD` |
| `status` | payment_status | NOT NULL, DEFAULT PENDING | — | Payment status |
| `amount` | DECIMAL(12,2) | NOT NULL | — | Payment/collection amount |
| `provider_transaction_ref` | VARCHAR(150) | UNIQUE, NULL | — | Transaction reference code from payment gateway |
| `paid_at` | DATETIME | NULL | — | Timestamp when online payment succeeded |
| `collected_at` | DATETIME | NULL | — | Timestamp when COD payment was collected |
| `failed_at` | DATETIME | NULL | — | Failure timestamp |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

---

## 1.8 Reviews

### `reviews` — Product Reviews

Only Customers who have purchased and received the product may leave a review. A Customer can review a Product only once.

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Review ID |
| `user_id` | INT | NOT NULL | users.id | Reviewer |
| `product_id` | INT | NOT NULL | products.id | Reviewed product |
| `order_item_id` | INT | NOT NULL, UNIQUE | order_items.id | Order item serving as proof of purchase |
| `rating` | INT | NOT NULL | — | Star rating, expected 1-5 |
| `comment` | TEXT | NULL | — | Review comment |
| `status` | review_status | NOT NULL, DEFAULT VISIBLE | — | `VISIBLE` / `HIDDEN` |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last update timestamp |

**Unique:** (`user_id`, `product_id`) and `order_item_id`.

---

## 1.9 Communication

### `conversations` — Conversations

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Conversation ID |
| `customer_id` | INT | NOT NULL | users.id | Participating customer |
| `status` | conversation_status | NOT NULL, DEFAULT OPEN | — | `OPEN` / `CLOSED` |
| `created_at` | DATETIME | NULL | — | Creation timestamp |
| `updated_at` | DATETIME | NULL | — | Last updated timestamp |

### `messages` — Messages

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Message ID |
| `conversation_id` | INT | NOT NULL | conversations.id | Containing conversation |
| `sender_id` | INT | NOT NULL | users.id | Sender |
| `content` | TEXT | NOT NULL | — | Message content |
| `is_read` | BOOLEAN | NOT NULL, DEFAULT FALSE | — | Read status flag |
| `created_at` | DATETIME | NULL | — | Sent timestamp |

### `notifications` — Notifications

| **Column Name** | **Data Type** | **Constraints** | **Foreign Key (FK / Ref)** | **Description** |
|---|---|---|---|---|
| `id` | INT | PK, AUTO_INCREMENT | — | Notification ID |
| `user_id` | INT | NOT NULL | users.id | Recipient |
| `title` | VARCHAR(255) | NOT NULL | — | Title |
| `content` | TEXT | NULL | — | Content |
| `notification_type` | VARCHAR(50) | NULL | — | Notification type |
| `reference_type` | VARCHAR(50) | NULL | — | Referenced entity type |
| `reference_id` | INT | NULL | — | Referenced entity ID |
| `is_read` | BOOLEAN | NOT NULL, DEFAULT FALSE | — | Read status flag |
| `read_at` | DATETIME | NULL | — | Read timestamp |
| `created_at` | DATETIME | NULL | — | Creation timestamp |

---

# 2. Table Relationships

| Parent Table       | Relationship | Child Table              | Description                                                |
|:-------------------|:-------------|:-------------------------|:-----------------------------------------------------------|
| `roles`            | 1-N          | `users`                  | One role has many users                                    |
| `users`            | 1-N          | `auth_providers`         | A user can link multiple OAuth providers                   |
| `users`            | 1-N          | `user_addresses`         | A user has many addresses                                  |
| `users`            | 1-1          | `carts`                  | One user has one cart                                      |
| `brands`           | 1-N          | `products`               | One brand has many products                                |
| `categories`       | 1-N          | `products`               | One category has many products                             |
| `categories`       | 1-N          | `categories`             | Parent/child category self-relationship                    |
| `products`         | 1-N          | `product_variants`       | One product has many variants                              |
| `sizes`            | 1-N          | `product_variants`       | One size applies to many variants                          |
| `colors`           | 1-N          | `product_variants`       | One color applies to many variants                         |
| `products`         | 1-N          | `product_images`         | One product has many images                                |
| `product_variants` | 1-1          | `inventories`            | One variant has one inventory record                       |
| `inventories`      | 1-N          | `stock_reservations`     | One inventory record has many reservations                 |
| `order_items`      | 1-0..1       | `stock_reservations`     | Each order item has at most one reservation                |
| `inventories`      | 1-N          | `inventory_transactions` | One inventory record has many transactions                 |
| `carts`            | 1-N          | `cart_items`             | A cart has many items                                      |
| `product_variants` | 1-N          | `cart_items`             | A variant can appear in many carts                         |
| `shipping_methods` | 1-N          | `orders`                 | One shipping method is used across many orders             |
| `users`            | 1-N          | `orders`                 | A customer can place many orders                           |
| `orders`           | 1-N          | `order_items`            | One order has many order items                             |
| `orders`           | 1-N          | `payments`               | One order has associated payment records                   |
| `vouchers`         | 1-N          | `voucher_usages`         | A voucher has many usage records                           |
| `users`            | 1-N          | `voucher_usages`         | A user has many voucher usage records                      |
| `orders`           | 1-N          | `voucher_usages`         | One order can apply multiple vouchers                      |
| `users`            | 1-N          | `reviews`                | A user can write many reviews                              |
| `products`         | 1-N          | `reviews`                | A product can receive many reviews                         |
| `order_items`      | 1-0..1       | `reviews`                | An order item has at most one review                       |
| `users`            | 1-N          | `conversations`          | A customer can have many conversations                     |
| `conversations`    | 1-N          | `messages`               | A conversation has many messages                           |
| `users`            | 1-N          | `messages`               | A user can send many messages                              |
| `users`            | 1-N          | `notifications`          | A user can receive many notifications                      |