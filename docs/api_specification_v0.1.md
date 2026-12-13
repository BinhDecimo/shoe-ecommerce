# API SPECIFICATION

| Attribute | Value | 
| ----- | ----- | 
| **Project** | Shoe E-Commerce System | 
| **Document** | REST API & Real-Time Communication Specification | 
| **Version** | 0.1 | 
| **Status** | Aligned with SRS v0.3, Use Case v0.3 & ERD v0.3 | 
| **Date** | November 15, 2026 | 
| **Architecture** | Modular Monolith (Spring Boot 3 / Java 21) + ReactJS (TypeScript) + Python FastAPI (AI Service) | 
| **Base Path** | `/api` | 

# 1. FRONTEND–BACKEND COMMUNICATION CONVENTIONS

This section establishes the strict communication contract between the **ReactJS + TypeScript** frontend (Axios + TanStack Query) and the **Java Spring Boot** backend.

## 1.1 Base URL & Path Convention

* **Local Development:** `http://localhost:8080/api`

* **Production:** `https://api.<domain>/api` (HTTPS mandatory per `NFR-010`)

* **API Base Prefix:** All REST endpoints are prefixed directly with `/api` without URI version segments (e.g., `/api/products`, `/api/orders`).

## 1.2 Transport & Media Types

| Interaction Type | Protocol | Request `Content-Type` | Response `Content-Type` | 
| ----- | ----- | ----- | ----- | 
| Standard CRUD / Business Operations | HTTPS (REST) | `application/json; charset=UTF-8` | `application/json; charset=UTF-8` | 
| File / Image Upload (Avatars, Product Images) | HTTPS (REST) | `multipart/form-data` | `application/json; charset=UTF-8` | 
| VNPay Server-to-Server Callback (IPN) | HTTPS (GET) | Query Parameters | `application/json; charset=UTF-8` | 
| Real-Time Chat & Notifications | WSS / STOMP | JSON STOMP Frame | JSON STOMP Frame | 

## 1.3 Naming & Data Formatting Conventions

* **URL Paths:** `kebab-case` with plural resource nouns (e.g., `/shipping-methods`, `/user-addresses`, `/order-items`).

* **JSON Payload Keys & Query Parameters:** `camelCase` (e.g., `provinceCode`, `variantId`, `orderCode`). The backend maps `camelCase` DTO properties to `snake_case` MySQL columns defined in `ERD_Documentation_v0.3.md`.

* **Timestamps:** ISO-8601 format in UTC (`YYYY-MM-DDTHH:mm:ssZ`, e.g., `2026-11-15T15:30:00Z`).

* **Monetary Values:** Returned as JSON numbers matching `DECIMAL(12,2)` (e.g., `1250000.00` VND). The backend is the single source of truth for all price, discount, shipping fee, and order total calculations (`BR-008`, `BR-013`).

* **Boolean Flags:** `true` / `false` (never `1` / `0`).

* **Null Handling:** Nullable fields are explicitly included as `null` in detail responses so TypeScript interfaces remain predictable.

## 1.4 Authentication, Authorization & Special Headers

### Request Headers

| Header | Required | Description | 
| ----- | ----- | ----- | 
| `Authorization` | Conditional | `Bearer <accessToken>` for all protected endpoints (`NFR-005`). | 
| `Content-Type` | Yes (with body) | `application/json` or `multipart/form-data`. | 
| `Accept-Language` | Optional | `vi` or `en` (default: `vi`) for localized validation/error messages. | 
| `Idempotency-Key` | Conditional | UUID v4 required on `POST /api/orders` to prevent duplicate order creation on double-clicks/retries (`TBD-28`). | 

### Role-Based Access Control (RBAC)

Per `SRS v0.3` (`BR-002`), the system enforces a strict **two-role** model (`CUSTOMER` and `ADMIN`):

* **`PUBLIC`:** Accessible without a token (unauthenticated Customer).

* **`CUSTOMER`:** Requires a valid JWT with `role = CUSTOMER` and `status = ACTIVE`. Resource ownership is strictly enforced (`BR-004`, `BR-021`).

* **`ADMIN`:** Requires a valid JWT with `role = ADMIN` and `status = ACTIVE`. All administrative endpoints reside under `/api/admin/**`.

### Token Lifecycle (`FR-007`)

* **Access Token:** Short-lived JWT (e.g., 15–30 minutes) sent via `Authorization: Bearer <token>`.

* **Refresh Token:** Long-lived opaque/JWT token stored in Redis (rotation enabled). When Axios receives HTTP `401` with error code `AUTH_TOKEN_EXPIRED`, the frontend interceptor calls `POST /api/auth/refresh` once and replays the failed request.

## 1.5 HTTP Status Codes & Application Error Codes

### HTTP Status Code Usage

| HTTP Status | Meaning | When Used | 
| ----- | ----- | ----- | 
| `200 OK` | Success | Standard `GET`, `PUT`, `PATCH`, or action endpoints returning data. | 
| `201 Created` | Resource Created | `POST` endpoints creating a new entity (Register, Create Product, Place Order, Submit Review). | 
| `204 No Content` | Success (Empty Body) | `DELETE` operations (Remove Cart Item, Delete Address, Delete Spam Review). | 
| `400 Bad Request` | Malformed / Validation Error | Invalid JSON syntax, failed field validation (`CF-3`), invalid query parameters. | 
| `401 Unauthorized` | Unauthenticated | Missing, malformed, or expired access token (`CF-1`), or invalid login credentials. | 
| `403 Forbidden` | Unauthorized / Locked | Valid token but wrong role, accessing another user's resource (`CF-2`), or account `LOCKED`. | 
| `404 Not Found` | Resource Missing | Requested ID/slug/orderCode does not exist or is soft-deleted/hidden from caller. | 
| `409 Conflict` | Business / Concurrency Conflict | Duplicate email/SKU/slug, optimistic locking conflict, invalid order status transition, insufficient stock during checkout (`BR-007`). | 
| `422 Unprocessable Entity` | Business Rule Violation | Valid syntax but fails domain logic (e.g., voucher minimum order not met, ineligible to review product, COD not allowed). | 
| `429 Too Many Requests` | Rate Limit Exceeded | Abuse protection triggered on login, OTP/password recovery, or upload endpoints (`NFR-009`). | 
| `500 Internal Server Error` | Unexpected Server Error | Unhandled backend or database transaction failure (`CF-4`). | 
| `502 Bad Gateway` / `503 Service Unavailable` | External Dependency Failure | VNPay gateway unreachable (`E1a` in `UC-020`) or Cloudinary upload failure (`E3a` in `UC-036`). | 

### Domain Application Error Codes (`code` field)

| Domain | Code | HTTP | Description | 
| ----- | ----- | ----- | ----- | 
| **Auth** | `AUTH_INVALID_CREDENTIALS` | `401` | Incorrect email or password. | 
| **Auth** | `AUTH_TOKEN_EXPIRED` | `401` | Access token expired; client should attempt refresh. | 
| **Auth** | `AUTH_REFRESH_INVALID` | `401` | Refresh token expired, revoked, or invalid; redirect to login. | 
| **Auth** | `AUTH_ACCOUNT_LOCKED` | `403` | Account status is `LOCKED` (`BR-025`). | 
| **Auth** | `AUTH_EMAIL_UNVERIFIED` | `403` | Email verification required before performing this action (`TBD-01`). | 
| **Auth** | `AUTH_EMAIL_EXISTS` | `409` | Email address is already registered (`BR-003`). | 
| **Catalog** | `CATALOG_DUPLICATE_SLUG_OR_SKU` | `409` | Product/category slug or variant SKU already exists. | 
| **Catalog** | `CATALOG_RESOURCE_IN_USE` | `409` | Cannot delete category/brand referenced by active products. | 
| **Inventory** | `STOCK_INSUFFICIENT` | `409` | Requested quantity exceeds `availableQuantity` (`BR-007`). | 
| **Inventory** | `STOCK_CONCURRENCY_CONFLICT` | `409` | Concurrent stock update detected; reload and retry. | 
| **Cart** | `CART_ITEM_UNAVAILABLE` | `422` | Product or variant is inactive or out of stock (`UC-015`). | 
| **Voucher** | `VOUCHER_INVALID_OR_EXPIRED` | `422` | Voucher code does not exist, is inactive, or outside validity dates (`FR-036`). | 
| **Voucher** | `VOUCHER_CONDITION_NOT_MET` | `422` | Minimum order value not reached or usage limit exhausted (`BR-011`). | 
| **Voucher** | `VOUCHER_STACKING_CONFLICT` | `422` | Selected voucher cannot be combined with already-applied vouchers (`TBD-11`). | 
| **Order** | `ORDER_INVALID_TRANSITION` | `409` | Requested order status change violates state machine rules (`BR-023`). | 
| **Order** | `ORDER_NOT_CANCELLABLE` | `422` | Order has progressed past cancellable status (`BR-024`). | 
| **Order** | `ORDER_DUPLICATE_SUBMISSION` | `409` | Duplicate `Idempotency-Key` detected while processing or already processed. | 
| **Payment** | `PAYMENT_GATEWAY_ERROR` | `502` | VNPay service unavailable or returned an error. | 
| **Payment** | `PAYMENT_INVALID_SIGNATURE` | `400` | VNPay HMAC signature verification failed (`FR-050`). | 
| **Review** | `REVIEW_NOT_ELIGIBLE` | `422` | No `DELIVERED` order item found or user already reviewed this product (`BR-019`). | 

## 1.6 Standardized Enums (Aligned with ERD v0.3)

| Enum Name | Allowed Values | 
| ----- | ----- | 
| `RoleName` | `CUSTOMER`, `ADMIN` | 
| `AccountStatus` | `ACTIVE`, `LOCKED` | 
| `AuthProvider` | `GOOGLE` | 
| `ProductStatus` | `DRAFT`, `ACTIVE`, `INACTIVE` | 
| `ReservationStatus` | `ACTIVE`, `COMMITTED`, `RELEASED` | 
| `InventoryTransactionType` | `STOCK_IN`, `ADJUSTMENT`, `RESERVE`, `RELEASE`, `COMMIT` | 
| `ShippingMethodCode` | `STANDARD`, `EXPRESS`, `SAME_DAY` | 
| `VoucherDiscountType` | `PERCENTAGE`, `FIXED_AMOUNT` | 
| `OrderStatus` | `PENDING`, `CONFIRMED`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED` | 
| `PaymentMethod` | `VNPAY`, `COD` | 
| `PaymentStatus` | `PENDING`, `SUCCESS`, `FAILED`, `REFUNDED`, `PENDING_COLLECTION`, `COLLECTED` | 
| `ReviewStatus` | `VISIBLE`, `HIDDEN` | 
| `ConversationStatus` | `OPEN`, `CLOSED` | 

# 2. ENDPOINT SUMMARY INDEX

## 2.1 Public & Customer Endpoints

| Module | Method | Endpoint | Auth | UC / FR | 
| ----- | ----- | ----- | ----- | ----- | 
| **Auth** | `POST` | `/api/auth/register` | `PUBLIC` | UC-001 / FR-001 | 
| **Auth** | `POST` | `/api/auth/verify-email` | `PUBLIC` | UC-001 / FR-070 | 
| **Auth** | `POST` | `/api/auth/login` | `PUBLIC` | UC-002 / FR-002 | 
| **Auth** | `POST` | `/api/auth/google` | `PUBLIC` | UC-003 / FR-003 | 
| **Auth** | `POST` | `/api/auth/refresh` | `PUBLIC` | UC-002 / FR-007 | 
| **Auth** | `POST` | `/api/auth/logout` | `CUSTOMER, ADMIN` | UC-004 / FR-007 | 
| **Auth** | `POST` | `/api/auth/forgot-password` | `PUBLIC` | UC-005 / FR-004 | 
| **Auth** | `POST` | `/api/auth/reset-password` | `PUBLIC` | UC-005 / FR-004 | 
| **Profile** | `GET` | `/api/users/me` | `CUSTOMER, ADMIN` | UC-006 / FR-005 | 
| **Profile** | `PATCH` | `/api/users/me` | `CUSTOMER` | UC-006 / FR-005 | 
| **Profile** | `POST` | `/api/users/me/avatar` | `CUSTOMER` | UC-006 / FR-005 | 
| **Address** | `GET` | `/api/users/me/addresses` | `CUSTOMER` | UC-007 / FR-006 | 
| **Address** | `POST` | `/api/users/me/addresses` | `CUSTOMER` | UC-007 / FR-006 | 
| **Address** | `PUT` | `/api/users/me/addresses/{addressId}` | `CUSTOMER` | UC-007 / FR-006 | 
| **Address** | `PATCH` | `/api/users/me/addresses/{addressId}/default` | `CUSTOMER` | UC-007 / FR-006 | 
| **Address** | `DELETE` | `/api/users/me/addresses/{addressId}` | `CUSTOMER` | UC-007 / FR-006 | 
| **Catalog** | `GET` | `/api/products` | `PUBLIC` | UC-008..010 / FR-008..013 | 
| **Catalog** | `GET` | `/api/products/{productId}` | `PUBLIC` | UC-011 / FR-009 | 
| **Catalog** | `GET` | `/api/categories` | `PUBLIC` | UC-008 / FR-008 | 
| **Catalog** | `GET` | `/api/brands` | `PUBLIC` | UC-008 / FR-008 | 
| **Catalog** | `GET` | `/api/sizes` | `PUBLIC` | UC-010 / FR-011 | 
| **Catalog** | `GET` | `/api/colors` | `PUBLIC` | UC-010 / FR-011 | 
| **AI Rec** | `GET` | `/api/recommendations` | `PUBLIC / CUSTOMER` | UC-026 / FR-059..062 | 
| **Cart** | `GET` | `/api/cart` | `CUSTOMER` | UC-013 / FR-024 | 
| **Cart** | `POST` | `/api/cart/items` | `CUSTOMER` | UC-012 / FR-023 | 
| **Cart** | `PATCH` | `/api/cart/items/{itemId}` | `CUSTOMER` | UC-014 / FR-025 | 
| **Cart** | `DELETE` | `/api/cart/items/{itemId}` | `CUSTOMER` | UC-014 / FR-026 | 
| **Cart** | `POST` | `/api/cart/validate` | `CUSTOMER` | UC-015 / FR-027 | 
| **Checkout** | `GET` | `/api/shipping-methods` | `CUSTOMER` | UC-046 / FR-080 | 
| **Checkout** | `POST` | `/api/vouchers/validate` | `CUSTOMER` | UC-018 / FR-035..036 | 
| **Checkout** | `POST` | `/api/checkout/preview` | `CUSTOMER` | UC-016..018 / FR-028..032 | 
| **Orders** | `POST` | `/api/orders` | `CUSTOMER` | UC-019 / FR-038..039 | 
| **Orders** | `GET` | `/api/orders` | `CUSTOMER` | UC-022 / FR-040 | 
| **Orders** | `GET` | `/api/orders/{orderCode}` | `CUSTOMER` | UC-023 / FR-041..042 | 
| **Orders** | `POST` | `/api/orders/{orderCode}/cancel` | `CUSTOMER` | UC-024 / FR-045 | 
| **Payment** | `POST` | `/api/payments/vnpay/create-url` | `CUSTOMER` | UC-020 / FR-046 | 
| **Payment** | `GET` | `/api/payments/vnpay/return` | `PUBLIC` | UC-020 / FR-050 | 
| **Payment** | `GET` | `/api/payments/vnpay/ipn` | `PUBLIC (VNPay)` | UC-021 / FR-050..051 | 
| **Reviews** | `GET` | `/api/products/{productId}/reviews` | `PUBLIC` | UC-011 / FR-055..056 | 
| **Reviews** | `POST` | `/api/reviews` | `CUSTOMER` | UC-025 / FR-053..054 | 
| **Chat** | `GET` | `/api/conversations/me` | `CUSTOMER` | UC-027 / FR-063..066 | 
| **Chat** | `GET` | `/api/conversations/{conversationId}/messages` | `CUSTOMER` | UC-027 / FR-065 | 
| **Chat** | `PATCH` | `/api/conversations/{conversationId}/read` | `CUSTOMER` | UC-027 / FR-068 | 
| **Notify** | `GET` | `/api/notifications` | `CUSTOMER, ADMIN` | UC-029 / FR-073 | 
| **Notify** | `PATCH` | `/api/notifications/{notificationId}/read` | `CUSTOMER, ADMIN` | UC-029 / FR-073 | 
| **Notify** | `PATCH` | `/api/notifications/read-all` | `CUSTOMER, ADMIN` | UC-029 / FR-073 | 

## 2.2 Admin Endpoints

| Module | Method | Endpoint | Auth | UC / FR | 
| ----- | ----- | ----- | ----- | ----- | 
| **Auth** | `POST` | `/api/auth/admin/login` | `PUBLIC` | UC-030 / FR-002 | 
| **Dashboard** | `GET` | `/api/admin/dashboard/summary` | `ADMIN` | UC-031 / FR-074 | 
| **Dashboard** | `GET` | `/api/admin/dashboard/statistics` | `ADMIN` | UC-031 / FR-075 | 
| **Products** | `GET` | `/api/admin/products` | `ADMIN` | UC-032 / FR-014 | 
| **Products** | `POST` | `/api/admin/products` | `ADMIN` | UC-032 / FR-014 | 
| **Products** | `GET` | `/api/admin/products/{productId}` | `ADMIN` | UC-032 / FR-014 | 
| **Products** | `PUT` | `/api/admin/products/{productId}` | `ADMIN` | UC-032 / FR-014 | 
| **Products** | `PATCH` | `/api/admin/products/{productId}/status` | `ADMIN` | UC-032 / FR-014 | 
| **Products** | `DELETE` | `/api/admin/products/{productId}` | `ADMIN` | UC-032 / FR-014 | 
| **Variants** | `POST` | `/api/admin/products/{productId}/variants` | `ADMIN` | UC-033 / FR-014 | 
| **Variants** | `PUT` | `/api/admin/variants/{variantId}` | `ADMIN` | UC-033 / FR-014 | 
| **Images** | `POST` | `/api/admin/products/{productId}/images` | `ADMIN` | UC-036 / FR-017 | 
| **Images** | `PATCH` | `/api/admin/products/{productId}/images/{imageId}/primary` | `ADMIN` | UC-036 / FR-017 | 
| **Images** | `DELETE` | `/api/admin/products/{productId}/images/{imageId}` | `ADMIN` | UC-036 / FR-017 | 
| **Attributes** | `POST / PUT / DELETE` | `/api/admin/categories[/{id}]` | `ADMIN` | UC-034 / FR-015 | 
| **Attributes** | `POST / PUT / DELETE` | `/api/admin/brands[/{id}]` | `ADMIN` | UC-035 / FR-016 | 
| **Attributes** | `POST / PUT / DELETE` | `/api/admin/sizes[/{id}]` | `ADMIN` | UC-033 / FR-014 | 
| **Attributes** | `POST / PUT / DELETE` | `/api/admin/colors[/{id}]` | `ADMIN` | UC-033 / FR-014 | 
| **Inventory** | `GET` | `/api/admin/inventories` | `ADMIN` | UC-037 / FR-018 | 
| **Inventory** | `POST` | `/api/admin/inventories/{variantId}/adjust` | `ADMIN` | UC-037 / FR-019 | 
| **Inventory** | `POST` | `/api/admin/inventories/import` | `ADMIN` | UC-037 / FR-081 | 
| **Inventory** | `GET` | `/api/admin/inventories/{variantId}/transactions` | `ADMIN` | UC-037 / FR-019 | 
| **Orders** | `GET` | `/api/admin/orders` | `ADMIN` | UC-038 / FR-043 | 
| **Orders** | `GET` | `/api/admin/orders/{orderCode}` | `ADMIN` | UC-038 / FR-043 | 
| **Orders** | `PATCH` | `/api/admin/orders/{orderCode}/status` | `ADMIN` | UC-039 / FR-044..045 | 
| **Orders** | `PATCH` | `/api/admin/orders/{orderCode}/cod-collection` | `ADMIN` | UC-040 / FR-052 | 
| **Vouchers** | `GET / POST` | `/api/admin/vouchers` | `ADMIN` | UC-041 / FR-033..034 | 
| **Vouchers** | `PUT` | `/api/admin/vouchers/{voucherId}` | `ADMIN` | UC-041 / FR-033..034 | 
| **Vouchers** | `PATCH` | `/api/admin/vouchers/{voucherId}/status` | `ADMIN` | UC-041 / FR-033 | 
| **Reviews** | `GET` | `/api/admin/reviews` | `ADMIN` | UC-042 / FR-057 | 
| **Reviews** | `PATCH` | `/api/admin/reviews/{reviewId}/status` | `ADMIN` | UC-042 / FR-057 | 
| **Reviews** | `DELETE` | `/api/admin/reviews/{reviewId}` | `ADMIN` | UC-042 / FR-057 | 
| **Users** | `GET` | `/api/admin/users` | `ADMIN` | UC-044 / FR-077 | 
| **Users** | `GET` | `/api/admin/users/{userId}` | `ADMIN` | UC-044 / FR-077 | 
| **Users** | `PATCH` | `/api/admin/users/{userId}/status` | `ADMIN` | UC-044 / FR-078 | 
| **Users** | `PATCH` | `/api/admin/users/{userId}/role` | `ADMIN` | UC-045 / FR-079 | 
| **Chat** | `GET` | `/api/admin/conversations` | `ADMIN` | UC-043 / FR-067 | 
| **Chat** | `GET` | `/api/admin/conversations/{conversationId}/messages` | `ADMIN` | UC-043 / FR-065 | 
| **Chat** | `PATCH` | `/api/admin/conversations/{conversationId}/status` | `ADMIN` | UC-043 / FR-067 | 

# 3. DETAILED REST API SPECIFICATIONS

**END OF DOCUMENT**