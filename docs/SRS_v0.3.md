# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

**Project:** Shoe E-Commerce System\
**Document Version:** 0.3 -- Aligned with Use Case Diagram\
**Document Status:** Official -- For Review\
**Prepared Date:** November 14, 2026\
**Business Model:** Single-vendor E-commerce\
**Architecture Direction:** Modular Monolith with a separate AI recommendation service 

> **Document note:** This is a working SRS draft based on the project research document, the Use Case Diagram, and decisions made during requirements discussions. Requirements that still need detailed business decisions are marked **TBD**. This document describes *what* the system must do; implementation-level decisions belong in the System Design and Technical Design documents.

## Revision History

| Version | Date | Summary of Changes |
| :--- | :--- | :--- |
| 0.2 | Nov 12, 2026 | Updated version with three actors (Guest, Customer, Admin). |
| **0.3** | **Nov 14, 2026** | **Aligned with `Shoe E-commerce Usecase Diagram`:** (1) actors reduced to **two** (Customer, Admin); the Guest actor is removed and an unauthenticated visitor is treated as a Customer who has not signed in; (2) added Admin **Customer/User Management** (FR-077, FR-078, FR-079) and BR-025; (3) added **Shipping Method Selection** (FR-080) and **Stock Import** (FR-081); (4) updated FR-045 (Admin cancels orders; Customer cancellation to be confirmed), FR-057 (hide **or delete** spam reviews), FR-073 (view notifications for Customer and Admin, now Should Have); (5) fixed phase conflict for password-recovery email (now Phase 1); (6) corrected the research-document file name in References and changed the status from "Official" to "Draft" to match the document note. No other requirement was changed. |

---

# 1. INTRODUCTION

## 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional requirements, non-functional requirements, business rules, interfaces, constraints, and planned delivery phases of the Shoe E-Commerce System.

It is intended to serve as the baseline for:

- Use Case Analysis and Use Case Specifications.
- System Architecture and Component Design.
- Database Design and ERD.
- REST API and integration specifications.
- Frontend and backend implementation.
- Functional, integration, security, and performance testing.

## 1.2 Product Scope

The Shoe E-Commerce System is a web-based, **single-vendor** online footwear store. The platform is operated by one business. Customers can discover footwear products, manage a cart, place orders, choose an available payment method, and track order progress. An administrator manages the store's catalog, inventory, orders, promotions, reviews, customer accounts, and customer support conversations.

The system includes an AI-powered product recommendation capability and real-time customer-to-admin chat. Product search by image is explicitly reserved for a future enhancement.

### In Scope -- Initial Product Release

- Public browsing before sign-in and customer account management.
- Customer authentication, including email/password and Google sign-in.
- Product catalog, categories, brands, product variants, and images.
- Product search, filtering, sorting, and pagination.
- Shopping cart and checkout.
- Inventory management by product variant (for example, shoe size), including stock adjustment and stock import.
- Custom shipping-fee calculation logic and shipping-method selection.
- Order placement and order-status management.
- VNPay online payment and Cash on Delivery (COD).
- Voucher creation, validation, and application.
- Product reviews consisting of a star rating and written comment.
- AI-based product recommendations.
- Real-time chat between customers and the administrator.
- Email and relevant in-app/realtime notifications.
- Administrative dashboard and management functions, including customer account management.

### Out of Scope

- Multi-vendor marketplace and independent seller accounts.
- Staff role or staff-specific permission model.
- Wishlist.
- Product search by image in the initial release.
- Third-party shipping-provider integration in the initial scope; shipping fees are calculated by the system's own configurable business logic.
- Complex loyalty, affiliate, and marketing automation features unless added through a later approved change.

## 1.3 Business Model and Actors

The system follows a single-vendor model. The store owner/operator is represented by the **Admin** role. There is no Staff role in the current scope. The system has **two actors**.

| Actor | Description |
| :--- | :--- |
| **Customer** | A person who uses the storefront. Public functions (browsing, search, filtering, sorting, product details, registration, sign-in, password recovery) do not require authentication; a visitor who has not signed in is treated as a Customer in the *unauthenticated* state. A registered, authenticated Customer can manage their account, cart, orders, payments, reviews, vouchers, recommendations, notifications, and chat conversations. |
| **Admin** | The store administrator who manages products, catalog data, inventory, orders, vouchers, reviews, customer accounts, dashboard information, notifications, and customer chat. |

## 1.4 Definitions and Acronyms

| Term | Description |
| :--- | :--- |
| **SRS** | Software Requirements Specification |
| **API** | Application Programming Interface |
| **REST** | Representational State Transfer |
| **JWT** | JSON Web Token |
| **OAuth2** | Authorization framework |
| **OTP** | One-Time Password |
| **RBAC** | Role-Based Access Control |
| **CRUD** | Create, Read, Update, Delete |
| **VNPay** | Online payment gateway |
| **COD** | Cash on Delivery |
| **AI** | Artificial Intelligence |
| **ML** | Machine Learning |
| **ERD** | Entity Relationship Diagram |
| **CI/CD** | Continuous Integration / Continuous Deployment |
| **TBD** | To Be Determined |

## 1.5 References

- `Document_Research_Shoe_Ecommerce.docx` -- Project research, architecture direction, roadmap, technical topics, and technology stack.
- `Shoe E-commerce Usecase Diagram` -- Use Case Diagram with actors Customer and Admin.
- IEEE 29148 -- Requirements Engineering reference.
- Official documentation for the selected frameworks and external services, to be finalized in the technical design.

---

# 2. OVERALL DESCRIPTION

## 2.1 Product Perspective

The product is a web application with a React-based frontend and a Java Spring Boot backend. The main business capabilities are intended to be organized as a **modular monolith**. The AI recommendation capability is provided by a separate Python FastAPI service.

The system is expected to interact with:

- MySQL as the primary relational database.
- Redis for caching and temporary data such as OTPs and rate-limiting data.
- VNPay for online payment.
- Google OAuth2 for social sign-in.
- An email service using SMTP.
- Cloudinary for product image and media storage.
- A separate AI recommendation service.
- WebSocket/STOMP for real-time chat and relevant notifications.

The exact deployment topology and production infrastructure will be specified in the System Design and DevOps documents.

## 2.2 User Classes and Characteristics

### 2.2.1 Customer

A Customer **who has not signed in** (unauthenticated state) can:

- View the home page and public product catalog.
- Browse product categories and brands.
- View product details, images, variants, prices, availability, and product reviews.
- Search, filter, sort, and paginate product listings.
- Register, sign in, or recover an account.

A Customer must authenticate before using customer-specific functions such as adding to the cart, placing an order, submitting a review, or accessing a personal chat history.

An **authenticated** Customer can additionally:

- Sign out.
- Sign in using Google where enabled.
- View and update profile information.
- Manage delivery addresses.
- Add products and selected variants to a shopping cart.
- Update or remove cart items.
- Select a delivery address and a shipping method.
- Apply eligible vouchers during checkout.
- View the shipping fee calculated by the system.
- Place an order using VNPay or COD.
- View order history and order details.
- Track order status.
- Submit a product rating and written review when eligible.
- View AI-powered product recommendations.
- Start and continue a real-time chat with the Admin.
- View relevant notifications.

### 2.2.2 Admin

The Admin can:

- Sign in to and sign out of the administrative area.
- View dashboard summaries and sales/order statistics.
- Create, view, update, and deactivate products.
- Manage product categories and brands.
- Manage product variants, including shoe sizes, and product images.
- Manage inventory for each product variant, including stock adjustment and stock import.
- View and manage customer orders, update order statuses according to permitted business rules, and cancel orders.
- Manage vouchers and promotion conditions.
- View and moderate product reviews, including hiding or deleting spam reviews.
- View the customer list, activate or deactivate customer accounts, and manage user permissions within the two-role model.
- Participate in customer chat conversations.
- View system notifications.

The system has no Staff role in the current scope. Administrative permissions are assigned to the Admin role.

## 2.3 Operating Environment and Technology Direction

The following stack reflects the current project direction. Exact versions and library choices may be refined during technical design.

| Layer | Technology / Tool |
| :--- | :--- |
| **Frontend** | ReactJS, TypeScript, Vite |
| **Frontend Routing** | React Router |
| **Global Client State** | Redux Toolkit |
| **Server State / API Cache** | TanStack Query |
| **HTTP Client** | Axios |
| **Form Handling** | React Hook Form, Zod |
| **UI Styling** | Bootstrap and/or Tailwind CSS |
| **Frontend Testing** | Vitest |
| **Backend** | Java 21, Spring Boot, Spring MVC |
| **Security** | Spring Security, JWT, Google OAuth2 |
| **Persistence** | Spring Data JPA, Hibernate |
| **Database** | MySQL 8.0 |
| **Cache / Temporary Data** | Redis, Spring Data Redis |
| **Inter-service HTTP** | Spring Cloud OpenFeign |
| **Realtime** | Spring WebSocket, STOMP |
| **AI Service** | Python 3.x, FastAPI, Uvicorn |
| **ML Libraries** | NumPy, Pandas, Scikit-learn |
| **Payment** | VNPay; COD handled by the application |
| **Email** | SMTP service |
| **Image Storage** | Cloudinary |
| **API Documentation** | Swagger / OpenAPI |
| **Database Migration** | Flyway |
| **Backend Testing** | JUnit 5, Mockito |
| **Containerization** | Docker, Docker Compose |
| **CI/CD** | GitHub Actions |
| **Reverse Proxy / Web Server** | Nginx |
| **Hosting Direction** | Ubuntu Linux, Oracle Cloud VPS, Cloudflare Pages |
| **Version Control** | Git, GitHub |

> **Frontend state-management note:** Redux Toolkit is intended for shared client-side state. TanStack Query is intended for server state, API fetching, caching, and synchronization. The detailed state boundaries will be documented during frontend design.

## 2.4 Constraints

- The business model is single-vendor.
- The system has two actor classes: Customer and Admin. Unauthenticated visitors are Customers who have not signed in.
- No Staff role is included.
- The main application follows a modular-monolith direction.
- The AI recommendation service is separate from the main backend.
- MySQL is the primary relational database.
- The application exposes REST APIs for frontend communication.
- VNPay is the online payment gateway in scope.
- COD is also supported.
- Shipping fees are calculated by custom application logic; the system is not initially dependent on a third-party shipping-rate API.
- Product inventory is tracked at product-variant level.
- Product reviews include a star rating and written comment.
- Realtime chat is between Customer and Admin.
- Image-based product search is not part of the initial release.

## 2.5 Assumptions and Dependencies

- Users have a supported browser and internet access.
- The store provides accurate product, price, variant, and inventory information.
- VNPay integration credentials and documentation are available for the relevant environment.
- Google OAuth credentials are available if Google sign-in is enabled.
- An SMTP-compatible email service is available.
- Cloudinary credentials and storage are available.
- The AI service can be deployed and reached by the main backend.
- The Admin is responsible for operating the single-vendor store.
- Shipping-fee rules and shipping methods will be configured by the project owner and may be adjusted after the shipping policy is defined.

---

# 3. FUNCTIONAL REQUIREMENTS

## 3.1 Requirement Priority

| Priority | Meaning |
| :--- | :--- |
| **Must Have** | Required for the agreed initial product release. |
| **Should Have** | Important, but may be scheduled after the core purchase flow is stable. |
| **Could Have** | Optional enhancement. |
| **Future** | Explicitly excluded from the initial release and reserved for a later version. |

The phase plan in Section 8 describes implementation order. A feature can be in the initial product scope while being implemented in a later development phase.

## 3.2 Authentication and Account Management

### FR-001 -- Customer Registration
- **Priority:** `Must Have`  
- **Description:** The system shall allow a visitor who has not signed in to create a Customer account by submitting required registration information. The system shall validate the input, enforce email uniqueness, and securely store credentials.

### FR-002 -- Login
- **Priority:** `Must Have`  
- **Description:** The system shall authenticate a Customer or an Admin using valid credentials and establish an authenticated session/token context. Invalid credentials shall be rejected. The Admin signs in to the administrative area; Admin account provisioning is **TBD**.

### FR-003 -- Google Sign-in
- **Priority:** `Should Have`  
- **Description:** The system shall support authentication through Google OAuth2. The system shall correctly associate or create a local customer account according to approved account-linking rules.

### FR-004 -- Password Recovery
- **Priority:** `Must Have`  
- **Description:** The system shall allow a Customer to request account recovery through email verification, a recovery link, or a one-time code. The Customer shall be able to set a new password after successful verification.

### FR-005 -- Customer Profile Management
- **Priority:** `Must Have`  
- **Description:** The system shall allow an authenticated Customer to view and update permitted personal information.

### FR-006 -- Delivery Address Management
- **Priority:** `Must Have`  
- **Description:** The system shall allow a Customer to create, view, update, and delete delivery addresses and identify a default address.

### FR-007 -- Token Lifecycle Management
- **Priority:** `Must Have`  
- **Description:** The system shall manage authentication token validity, expiration, and refresh behavior. Token revocation and refresh-token rotation policies shall be specified in the security design. The system shall allow a Customer or an Admin to sign out.

## 3.3 Product Catalog and Discovery

### FR-008 -- Product Listing
- **Priority:** `Must Have`  
- **Description:** The system shall display active products available for customer browsing. Product cards shall show relevant information such as name, image, price, brand, and availability.

### FR-009 -- Product Details
- **Priority:** `Must Have`  
- **Description:** The system shall display detailed information for a selected product, including description, images, brand, category, price, available variants, and stock availability.

### FR-010 -- Product Search
- **Priority:** `Must Have`  
- **Description:** The system shall allow users to search the product catalog using text keywords.

### FR-011 -- Product Filtering
- **Priority:** `Must Have`  
- **Description:** The system shall support filtering by applicable attributes, including category, brand, price range, size, and availability.

### FR-012 -- Product Sorting
- **Priority:** `Must Have`  
- **Description:** The system shall support sorting by defined criteria such as price ascending, price descending, newest, and product name where applicable.

### FR-013 -- Product Pagination
- **Priority:** `Must Have`  
- **Description:** The system shall provide paginated product results to avoid retrieving the entire catalog in one request.

### FR-014 -- Product and Variant Administration
- **Priority:** `Must Have`  
- **Description:** The Admin shall be able to create, view, update, and deactivate products and manage their variants, including shoe sizes and variant-specific information.

### FR-015 -- Category Management
- **Priority:** `Must Have`  
- **Description:** The Admin shall be able to create, view, update, and delete or deactivate product categories, subject to referential-integrity rules.

### FR-016 -- Brand Management
- **Priority:** `Must Have`  
- **Description:** The Admin shall be able to create, view, update, and delete or deactivate product brands, subject to referential-integrity rules.

### FR-017 -- Product Image Management
- **Priority:** `Must Have`  
- **Description:** The Admin shall be able to associate product images with products. The system shall validate uploaded file type and size according to configured limits and store image assets through the configured storage service.

## 3.4 Inventory Management

### FR-018 -- Variant-Level Inventory
- **Priority:** `Must Have`  
- **Description:** The system shall maintain inventory quantities for each sellable product variant, such as a specific product and shoe size combination.

### FR-019 -- Inventory Update
- **Priority:** `Must Have`  
- **Description:** The Admin shall be able to view and update (adjust) inventory quantities. Inventory changes should be traceable through an appropriate stock-adjustment record or audit mechanism.

### FR-020 -- Stock Availability Validation
- **Priority:** `Must Have`  
- **Description:** The system shall validate available stock when a customer adds an item to the cart and again during checkout/order placement.

### FR-021 -- Inventory Reservation and Deduction
- **Priority:** `Must Have`  
- **Description:** The system shall apply a consistent inventory policy during order placement and payment. The exact reservation, deduction, release, and COD confirmation rules shall be defined in the detailed order and inventory business rules.

### FR-022 -- Overselling Prevention
- **Priority:** `Must Have`  
- **Description:** The system shall prevent inventory from becoming negative and shall handle concurrent purchase attempts without selling more units than are available.

### FR-081 -- Stock Import
- **Priority:** `Should Have`  
- **Description:** The Admin shall be able to import (add) stock for product variants, for example when new goods are received. Each import shall be traceable through a stock record. The import method (manual entry, file upload, or both) and the data format are **TBD**.

## 3.5 Shopping Cart

### FR-023 -- Add Cart Item
- **Priority:** `Must Have`  
- **Description:** The system shall allow an authenticated Customer to add a product variant and quantity to the shopping cart.

### FR-024 -- View Cart
- **Priority:** `Must Have`  
- **Description:** The system shall display cart items, selected variants, quantities, current unit prices, line subtotals, and the cart subtotal.

### FR-025 -- Update Cart Item
- **Priority:** `Must Have`  
- **Description:** The system shall allow a Customer to update the quantity or selected variant of a cart item, subject to product and stock validation.

### FR-026 -- Remove Cart Item
- **Priority:** `Must Have`  
- **Description:** The system shall allow a Customer to remove an item from the cart.

### FR-027 -- Cart Revalidation
- **Priority:** `Must Have`  
- **Description:** The system shall revalidate product status, variant availability, price, and stock before checkout. The client-submitted price shall not be trusted as the authoritative order price.

## 3.6 Checkout and Shipping

### FR-028 -- Checkout Initiation
- **Priority:** `Must Have`  
- **Description:** The system shall allow an authenticated Customer to initiate checkout for valid cart items.

### FR-029 -- Delivery Information
- **Priority:** `Must Have`  
- **Description:** The system shall require a valid delivery address and contact information before an order can be placed.

### FR-030 -- Shipping Fee Calculation
- **Priority:** `Must Have`  
- **Description:** The system shall calculate the shipping fee using custom business logic maintained by the application. The calculation shall use approved inputs and configurable rules.  
  Potential inputs include delivery area, order value, package or delivery category, selected shipping method, and promotion conditions. The exact formula, geographic zones, thresholds, and configuration method are **TBD**.

### FR-031 -- Shipping Fee Display
- **Priority:** `Must Have`  
- **Description:** The system shall display the calculated shipping fee and include it in the checkout total before the Customer confirms the order.

### FR-032 -- Checkout Total Calculation
- **Priority:** `Must Have`  
- **Description:** The system shall calculate and display the order subtotal, eligible discount (when a voucher is applied), shipping fee, and final amount payable. The backend shall perform the authoritative calculation.

### FR-080 -- Shipping Method Selection
- **Priority:** `Should Have`  
- **Description:** The system shall allow the Customer to select a shipping method during checkout when more than one method is offered. The available shipping methods, how each method affects the shipping fee, and the delivery-time information are **TBD**. The shipping fee is still calculated by the application's own logic (FR-030).

## 3.7 Voucher and Promotion Management

### FR-033 -- Voucher Administration
- **Priority:** `Must Have`  
- **Description:** The Admin shall be able to create, view, update, activate, deactivate, and manage vouchers.

### FR-034 -- Voucher Conditions
- **Priority:** `Must Have`  
- **Description:** The system shall support voucher conditions such as validity period, discount type, discount value, minimum order value, maximum discount, usage limit, and applicable products/categories where configured.

### FR-035 -- Apply Voucher
- **Priority:** `Must Have`  
- **Description:** The Customer shall be able to enter or select a voucher during checkout. The system shall validate the voucher and calculate the eligible discount.

### FR-036 -- Voucher Rejection and Explanation
- **Priority:** `Must Have`  
- **Description:** If a voucher is invalid or its conditions are not met, the system shall reject it and provide an understandable reason where safe and appropriate.

### FR-037 -- Voucher Usage Control
- **Priority:** `Must Have`  
- **Description:** The system shall enforce voucher validity and usage limits, including concurrent usage control where necessary. A failed or abandoned order shall not incorrectly consume a voucher redemption.  
  The exact policy for per-customer limits, stacking, and whether discounts apply to shipping fees is **TBD**.

## 3.8 Order Management

### FR-038 -- Place Order
- **Priority:** `Must Have`  
- **Description:** The system shall create an order from validated checkout information. The order shall preserve the purchased product, variant, quantity, unit-price snapshot, discount, shipping fee, shipping method (if any), payment method, delivery information, and calculated total.

### FR-039 -- Order Confirmation
- **Priority:** `Must Have`  
- **Description:** The system shall return an order confirmation after successfully creating an order and shall provide the Customer with an order identifier and current status.

### FR-040 -- Customer Order History
- **Priority:** `Must Have`  
- **Description:** The system shall allow a Customer to view their own order history.

### FR-041 -- Order Details
- **Priority:** `Must Have`  
- **Description:** The system shall allow a Customer to view details of an order belonging to that Customer.

### FR-042 -- Order Tracking
- **Priority:** `Must Have`  
- **Description:** The system shall display the current order status and relevant status history to the Customer.

### FR-043 -- Admin Order Management
- **Priority:** `Must Have`  
- **Description:** The Admin shall be able to search, filter, view (list and details), and manage all customer orders.

### FR-044 -- Order Status Update
- **Priority:** `Must Have`  
- **Description:** The Admin shall be able to update order statuses according to permitted transitions. Invalid status transitions shall be rejected.

### FR-045 -- Order Cancellation
- **Priority:** `Should Have`  
- **Description:** The system should support order cancellation according to defined eligibility, payment, and fulfillment rules. The Admin shall be able to cancel an order as part of order-status management (FR-044). Whether a Customer may also request cancellation of their own order is **TBD** (it is not shown in the Use Case Diagram). Cancellation and refund rules are **TBD**.

## 3.9 Payment

### FR-046 -- VNPay Payment
- **Priority:** `Must Have`  
- **Description:** The system shall support online payment through VNPay. It shall create a payment request, direct the Customer to the VNPay payment flow, receive the payment result, and update payment/order records only after server-side verification.

### FR-047 -- Cash on Delivery
- **Priority:** `Must Have`  
- **Description:** The system shall support Cash on Delivery (COD). A Customer shall be able to select COD at checkout when the order and delivery conditions permit it.

### FR-048 -- Payment Method Selection
- **Priority:** `Must Have`  
- **Description:** The system shall present the payment methods available for the order and record the selected method.

### FR-049 -- Payment Status
- **Priority:** `Must Have`  
- **Description:** The system shall track payment status, including applicable states such as pending, successful, failed, refunded, or COD awaiting collection. The final state model shall be documented in the order/payment design.

### FR-050 -- Payment Callback Verification
- **Priority:** `Must Have`  
- **Description:** The system shall verify VNPay callback/return data according to VNPay's security requirements. A browser redirect alone shall not be considered sufficient proof of payment.

### FR-051 -- Duplicate Payment Protection
- **Priority:** `Must Have`  
- **Description:** The system shall process payment callbacks idempotently so that duplicate callbacks or repeated requests do not create duplicate successful payment effects.

### FR-052 -- COD Collection Status
- **Priority:** `Must Have`  
- **Description:** The system shall allow the Admin to record or update COD collection status as part of order fulfillment. The exact status transitions are **TBD**.

## 3.10 Product Review and Rating

### FR-053 -- Submit Product Review
- **Priority:** `Must Have`  
- **Description:** The system shall allow an eligible Customer to submit a product review containing a star rating and written comment.

### FR-054 -- Review Eligibility
- **Priority:** `Must Have`  
- **Description:** The system shall enforce the approved eligibility rule before accepting a review. The proposed rule is that only a Customer who has purchased the product through a qualifying order may review it. The exact qualifying order status and review frequency are **TBD**.

### FR-055 -- View Product Reviews
- **Priority:** `Must Have`  
- **Description:** The system shall display product reviews, including rating, comment, and relevant reviewer/date information subject to privacy rules.

### FR-056 -- Rating Summary
- **Priority:** `Must Have`  
- **Description:** The system shall calculate and display an aggregate rating and rating distribution for a product.

### FR-057 -- Review Management and Moderation
- **Priority:** `Must Have`  
- **Description:** The Admin shall be able to view reviews and hide or delete reviews that violate the store's review policy (for example, spam). The moderation policy, whether deletion is permanent or a soft delete, and audit requirements are **TBD**.

### FR-058 -- Review Validation
- **Priority:** `Must Have`  
- **Description:** The system shall validate that a submitted rating is within the allowed range of 1 to 5 stars and that the comment satisfies configured validation rules.

## 3.11 AI Product Recommendation

### FR-059 -- Retrieve Product Recommendations
- **Priority:** `Must Have`  
- **Description:** The system shall provide product recommendations using the separate AI recommendation service.

### FR-060 -- Recommendation Display
- **Priority:** `Must Have`  
- **Description:** The frontend shall display recommended products returned by the backend, subject to product availability and visibility rules.

### FR-061 -- Recommendation Fallback
- **Priority:** `Should Have`  
- **Description:** If the AI service is unavailable or returns no usable recommendations, the system should provide a fallback experience, such as popular or newest products, rather than failing the entire storefront.

### FR-062 -- Recommendation Data Exchange
- **Priority:** `Must Have`  
- **Description:** The main backend shall communicate with the AI service through a defined API contract. Timeout, error handling, and service availability behavior shall be specified during technical design.  
  The initial recommendation algorithm, input data, training/update process, and evaluation criteria are **TBD**.

## 3.12 Realtime Customer-Admin Chat

### FR-063 -- Start Chat Conversation
- **Priority:** `Must Have`  
- **Description:** An authenticated Customer shall be able to start a chat conversation with the store Admin.

### FR-064 -- Send and Receive Messages
- **Priority:** `Must Have`  
- **Description:** The system shall support sending and receiving chat messages in real time while participants are connected.

### FR-065 -- Persist Chat History
- **Priority:** `Must Have`  
- **Description:** The system shall persist chat conversations and messages so participants can retrieve previous messages after reconnecting.

### FR-066 -- Conversation Access Control
- **Priority:** `Must Have`  
- **Description:** A Customer shall only be able to access their own conversations. The Admin shall be able to access customer conversations for store support.

### FR-067 -- Admin Conversation Management
- **Priority:** `Must Have`  
- **Description:** The Admin shall be able to view customer conversations and respond to messages.

### FR-068 -- Message Delivery and Connection State
- **Priority:** `Should Have`  
- **Description:** The system should communicate relevant connection or message states, such as sending, delivered, or unread, where supported by the final design.

### FR-069 -- Chat Notifications
- **Priority:** `Should Have`  
- **Description:** The system should notify a participant of new messages when the participant is not actively viewing the conversation.

## 3.13 Notifications

### FR-070 -- Account Email
- **Priority:** `Should Have`  
- **Description:** The system should send relevant account emails, including verification (if required) and password recovery messages.

### FR-071 -- Order and Payment Email
- **Priority:** `Should Have`  
- **Description:** The system should send order confirmation, payment result, and relevant order-status emails.

### FR-072 -- Realtime Order Notification
- **Priority:** `Should Have`  
- **Description:** The system should deliver relevant order-status notifications to the Customer and/or Admin in real time where appropriate.

### FR-073 -- View Notifications
- **Priority:** `Should Have`  
- **Description:** The system shall allow a Customer to view their notifications and the Admin to view system notifications (for example new orders and new chat messages; the exact events are **TBD**). The system may keep an in-app notification history; retention and read/unread behavior are **TBD**.

## 3.14 Admin Dashboard

### FR-074 -- Dashboard Overview
- **Priority:** `Should Have`  
- **Description:** The system shall provide an Admin dashboard showing key operational information such as order counts, sales summaries, customer counts, product counts, and order-status summaries.

### FR-075 -- Sales and Order Statistics
- **Priority:** `Should Have`  
- **Description:** The system should provide basic date-range and status-based summaries (sales statistics and order statistics). Detailed analytics are reserved for future enhancement.

## 3.15 Admin Customer / User Management

### FR-077 -- View Customer List
- **Priority:** `Should Have`  
- **Description:** The Admin shall be able to view and search the list of registered customers and view basic customer information. The displayed fields, search criteria, and privacy limits are **TBD**.

### FR-078 -- Activate / Deactivate Customer Account
- **Priority:** `Should Have`  
- **Description:** The Admin shall be able to deactivate and reactivate a Customer account. A deactivated account shall not be able to sign in. The effect on active sessions, existing orders, chat, and reviews, and whether a reason must be recorded are **TBD**.

### FR-079 -- Manage User Permissions
- **Priority:** `Could Have`  
- **Description:** The Admin shall be able to manage the permissions of user accounts within the existing **two-role model** (Customer, Admin). No additional roles and no Staff-specific permission model are introduced (see Section 1.2, Out of Scope). The exact set of manageable permissions, and whether the Admin can create other Admin accounts, are **TBD** and must be confirmed because they overlap with the Staff-role exclusion.

## 3.16 Future Product Image Search

### FR-076 -- Search Products by Image
- **Priority:** `Future`  
- **Description:** The system may support product search using an uploaded image in a future version. The feature may use image feature extraction/embeddings and similarity search. It is not required for the initial release.

---

# 4. NON-FUNCTIONAL REQUIREMENTS

## 4.1 Performance

### NFR-001 -- API Responsiveness
The system should provide responsive API interactions under normal expected load. Preliminary targets are:
- Simple read operations: target within 2 seconds.
- Standard write operations: target within 3 seconds.
- Complex operations and external integrations: target to be defined and measured separately.

These are initial targets, not guaranteed service-level commitments.

### NFR-002 -- Database Efficiency
The system shall use appropriate query design, pagination, and indexing to support efficient data retrieval. Query plans and slow queries should be reviewed during testing.

### NFR-003 -- Concurrent Access
The system shall support concurrent users and protect critical operations such as inventory deduction, voucher redemption, and payment processing against race conditions.

### NFR-004 -- Realtime Responsiveness
Chat messages and realtime notifications should be delivered with low latency under normal network and server conditions. A measurable target is **TBD**.

## 4.2 Security

### NFR-005 -- Authentication
Protected resources shall require valid authentication.

### NFR-006 -- Password Storage
Passwords shall be stored using a secure, salted password-hashing algorithm. Plain-text passwords shall never be stored.

### NFR-007 -- Authorization
The system shall enforce role-based authorization between Customer and Admin, and shall allow unauthenticated access only to public functions. Customers shall not access administrative operations or other customers' private data.

### NFR-008 -- Input Validation
The system shall validate and sanitize inputs on the server side. Client-side validation shall not replace server-side validation.

### NFR-009 -- Common Web Vulnerabilities
The system shall apply appropriate protections against SQL injection, XSS, CSRF where applicable, broken access control, insecure file upload, and abuse of authentication endpoints.

### NFR-010 -- Transport Security
Production traffic carrying credentials, personal information, or payment-related data shall use HTTPS.

### NFR-011 -- Secret Management
Secrets such as database credentials, JWT signing keys, VNPay secrets, OAuth credentials, and Cloudinary credentials shall not be committed to source control or exposed to the frontend.

### NFR-012 -- Payment Security
Payment requests and callbacks shall be verified according to the payment provider's integration requirements. Sensitive payment secrets shall remain server-side.

### NFR-013 -- Chat Privacy
Chat conversations shall be protected by authorization checks. A Customer shall not be able to read or modify another Customer's conversations.

## 4.3 Reliability and Data Integrity

### NFR-014 -- Transaction Consistency
Critical multi-step operations shall preserve data consistency, particularly order creation, inventory changes, voucher redemption, and payment updates.

### NFR-015 -- Idempotent Payment Processing
Repeated payment callbacks or retry requests shall not duplicate payment effects.

### NFR-016 -- Error Handling
The backend shall return standardized error responses and shall not expose stack traces, secrets, or sensitive implementation details to end users.

### NFR-017 -- External Service Resilience
Calls to VNPay, email, Cloudinary, and the AI service should use suitable timeout and error-handling policies. Failure of a non-critical integration should not unnecessarily make unrelated core features unavailable.

### NFR-018 -- Backup and Recovery
The project shall define and test database backup and recovery procedures before production release.

## 4.4 Maintainability and Extensibility

### NFR-019 -- Modular Organization
The main application shall be organized into clear business modules and layers to support maintainability.

### NFR-020 -- Readability and Consistency
The codebase shall follow agreed naming, formatting, error-handling, and API conventions.

### NFR-021 -- Extensibility
The design should allow future capabilities, such as image search and more advanced recommendation, to be added without unnecessary changes to unrelated modules.

## 4.5 Usability and Compatibility

### NFR-022 -- Consistent User Experience
The application shall provide consistent navigation, feedback, form validation, and error messages.

### NFR-023 -- Browser Support
The frontend should support current versions of major browsers, including Chrome, Edge, and Firefox.

### NFR-024 -- Responsive Layout
The application should support desktop, tablet, and mobile screen sizes.

### NFR-025 -- Accessibility Basics
The interface should provide readable contrast, labels for form controls, keyboard-accessible interactions, and meaningful feedback for validation errors.

## 4.6 Logging, Monitoring, and Deployment

### NFR-026 -- Application Logging
The backend shall log important application events and errors without unnecessarily logging passwords, tokens, or sensitive personal/payment data.

### NFR-027 -- Health Checks
The application should expose health-check capabilities for deployment and monitoring.

### NFR-028 -- Containerization
Application components shall support containerized deployment using Docker and Docker Compose.

### NFR-029 -- CI/CD
GitHub Actions shall automate agreed build, test, and deployment steps.

### NFR-030 -- Environment Separation
Development and production environments shall use separate configuration and credentials.

---

# 5. EXTERNAL INTERFACE REQUIREMENTS

## 5.1 User Interfaces

The planned customer-facing pages include:

- Home page.
- Product listing and search results.
- Product detail.
- Registration, login, and password recovery.
- Customer profile and address management.
- Shopping cart.
- Checkout, shipping-method, and payment selection.
- Order history and order details.
- Product reviews.
- AI recommendation sections.
- Customer chat.
- Notifications.

The planned Admin pages include:

- Admin dashboard (sales and order statistics).
- Product management.
- Category management.
- Brand management.
- Product variant, image, and inventory (adjust/import stock) management.
- Order management.
- Voucher management.
- Review moderation.
- Customer management (customer list, account activation, user permissions).
- Customer chat inbox.
- System notifications.

Detailed page layouts, navigation, and responsive behavior will be specified in UI/UX design.

## 5.2 Software Interfaces

| Source | Destination | Interface / Protocol | Purpose |
| :--- | :--- | :--- | :--- |
| **React frontend** | **Spring Boot backend** | REST API over HTTPS | Main business operations |
| **React frontend** | **Spring Boot backend** | WebSocket / STOMP | Realtime chat and notifications |
| **Spring Boot** | **MySQL** | Spring Data JPA / Hibernate | Persistent business data |
| **Spring Boot** | **Redis** | Spring Data Redis | Cache, OTP, rate limiting, temporary data |
| **Spring Boot** | **Python FastAPI** | REST / OpenFeign | AI recommendations |
| **Spring Boot** | **VNPay** | Payment request and verified return/IPN flow | Online payment |
| **Spring Boot** | **SMTP service** | SMTP | Account and transaction emails |
| **Spring Boot** | **Cloudinary** | Cloudinary API | Product image/media storage |
| **Spring Boot** | **Google** | OAuth2 | Google sign-in |

## 5.3 Communication Requirements

- REST APIs shall use JSON as the primary request/response format.
- Production HTTP communication shall use HTTPS.
- WebSocket/STOMP shall support realtime chat and relevant notifications.
- External service calls shall define suitable timeouts and error handling.
- API contracts shall be documented using OpenAPI/Swagger.

---

# 6. DATA REQUIREMENTS

## 6.1 Preliminary Conceptual Entities

The following entities are candidates for the conceptual data model. This is not the final ERD.

| Entity | Purpose |
| :--- | :--- |
| **User** | Customer and Admin account information, including account status (active/deactivated) |
| **Role / Permission** | Authorization model (Customer, Admin), if separated from user |
| **Address** | Customer delivery addresses |
| **Product** | Main footwear product information |
| **Category** | Product classification |
| **Brand** | Product brand |
| **Product Variant** | Sellable variant such as a shoe size |
| **Inventory / Stock Movement** | Available stock and inventory changes (adjustments and imports) |
| **Product Image** | Product image references and metadata |
| **Cart** | Customer shopping cart |
| **Cart Item** | Items and quantities in a cart |
| **Shipping Method / Shipping Rule** | Shipping methods and configurable fee rules, if retained |
| **Order** | Customer order and delivery/payment summary |
| **Order Item** | Purchased product/variant and price snapshot |
| **Payment** | VNPay and COD payment/collection records |
| **Voucher** | Voucher definition and conditions |
| **Voucher Redemption** | Voucher usage against an order/customer |
| **Review** | Customer star rating and written comment |
| **Chat Conversation** | Customer-Admin conversation |
| **Chat Message** | Persisted messages in a conversation |
| **Notification** | In-app/realtime notification records, if retained |
| **Refresh Token / Session** | Authentication lifecycle records, if required |

## 6.2 Data Integrity

The system shall enforce data integrity through:

- Primary and foreign keys.
- Unique constraints where required.
- Not-null and check constraints where supported and appropriate.
- Valid data types and length limits.
- Application-level validation.
- Database transactions for critical business operations.
- Referential-integrity rules for deactivation/deletion of referenced records.

## 6.3 Data Retention and Privacy

Retention periods for account data, order/payment records, chat messages, reviews, and logs are **TBD**. The final policy should consider operational needs and applicable legal requirements.

---

# 7. BUSINESS RULES

The following rules establish the current business direction. Detailed formulas, status transitions, and exception cases will be refined in Business Rules and Use Case Specifications.

| ID | Business Rule | Current Definition |
| :--- | :--- | :--- |
| **BR-001** | Single-vendor model | The platform is operated by one store; no independent seller accounts are included. |
| **BR-002** | User roles | The current roles are Customer and Admin. Unauthenticated visitors are Customers who have not signed in and can use public functions only. No Staff role is included. |
| **BR-003** | Unique account email | Each registered account must have a unique email address. |
| **BR-004** | Protected customer operations | Customer-specific operations require authentication. |
| **BR-005** | Variant selection | A purchasable shoe must have a valid selected variant, such as size. |
| **BR-006** | Variant-level stock | Inventory is tracked for each sellable product variant. |
| **BR-007** | Stock cannot be negative | The system must prevent negative stock and overselling. |
| **BR-008** | Server-authoritative price | Product prices and checkout totals must be calculated/verified by the backend. |
| **BR-009** | Order price snapshot | An order item preserves the unit price used when the order is placed. |
| **BR-010** | Shipping fee | Shipping fee is calculated by the application's own configurable business logic. The exact formula is TBD. |
| **BR-011** | Voucher validity | A voucher must satisfy validity, usage, and eligibility conditions before application. |
| **BR-012** | Voucher usage limits | Global and/or per-customer redemption limits must be enforced. Exact policy is TBD. |
| **BR-013** | Discount calculation | The backend is authoritative for discount and final payable amount calculations. |
| **BR-014** | Payment methods | The system supports VNPay and COD. |
| **BR-015** | VNPay verification | A VNPay payment is considered successful only after the server verifies the provider response. |
| **BR-016** | Payment idempotency | Duplicate callbacks must not duplicate successful payment effects. |
| **BR-017** | COD collection | COD orders must track the collection/payment state separately from online payment confirmation. |
| **BR-018** | Review rating range | A review rating must be between 1 and 5 stars. |
| **BR-019** | Review eligibility | The proposed policy is to allow reviews only for qualifying purchases; qualifying order status and review frequency are TBD. |
| **BR-020** | Review moderation | Admin may hide or delete reviews according to a defined policy. |
| **BR-021** | Chat ownership | Customers may access only their own chat conversations; Admin may access conversations for support. |
| **BR-022** | Recommendation visibility | Recommended products must still satisfy product visibility and availability rules. |
| **BR-023** | Order status transitions | Order status changes must follow permitted transitions. The full state machine is TBD. |
| **BR-024** | Cancellation and stock release | Cancellation, refund, and inventory-release behavior must follow the approved order/payment policy. Details are TBD. |
| **BR-025** | Account status | A Customer account is either active or deactivated. A deactivated account cannot sign in. Effects on existing data and sessions are TBD. |

---

# 8. DEVELOPMENT PHASES AND DELIVERY PRIORITY

## 8.1 Phase Strategy

The project will be delivered incrementally. The phases below define a recommended implementation sequence based on dependencies and risk. They do not remove features from the agreed initial product scope.

Some work can proceed in parallel after its dependencies and API contracts are stable.

## 8.2 Phase 1 -- Core E-Commerce Foundation

**Goal:** Deliver a complete and reliable purchase flow from product discovery to order placement and payment.

### Modules and Features

1. **Authentication and account management:**
   - Registration and login (Customer and Admin), and sign-out.
   - JWT-based authentication.
   - Google sign-in, if included in the first implementation milestone.
   - Password recovery, including the password-recovery email.
   - Customer profile and delivery addresses.
2. **Product catalog:**
   - Product, category, and brand management.
   - Product images.
   - Product variants and shoe sizes.
   - Product listing and detail pages.
   - Search, filter, sort, and pagination.
3. **Inventory:**
   - Variant-level stock management.
   - Admin stock adjustment and stock import.
   - Stock validation.
   - Concurrency-safe stock update and overselling prevention.
4. **Shopping cart:**
   - Add, view, update, and remove items.
   - Cart revalidation before checkout.
5. **Checkout and shipping:**
   - Delivery address selection.
   - Shipping-method selection (if more than one method is offered).
   - Custom shipping-fee calculation.
   - Server-side subtotal and total calculation.
6. **Order management:**
   - Order creation.
   - Order item price snapshots.
   - Customer order history and details.
   - Admin order listing, details, status management, and cancellation.
7. **Payment:**
   - VNPay integration and server-side verification.
   - COD selection and collection status tracking.
   - Payment idempotency.

### Phase 1 Exit Criteria

- A visitor can browse products and register/sign in.
- A Customer can select a product variant and add it to the cart.
- The system validates stock before order placement.
- Shipping fees and checkout totals are calculated by the backend.
- A Customer can place an order using VNPay or COD.
- The system records and displays order/payment states correctly.
- The Admin can manage catalog data, inventory, and orders.
- Critical purchase-flow tests pass, including concurrent stock and repeated payment callback scenarios.

## 8.3 Phase 2 -- Commerce Enhancements and Customer Experience

**Goal:** Add the business features that improve conversion, customer trust, and product discovery.

### Modules and Features

1. **Voucher management:**
   - Admin voucher CRUD and activation.
   - Voucher validity period and usage limits.
   - Minimum order value and discount rules.
   - Customer voucher validation and application.
   - Safe concurrent redemption handling.
2. **Product reviews:**
   - Star rating from 1 to 5.
   - Written comment.
   - Purchase eligibility validation.
   - Product rating summary and display of reviews on the product page.
   - Admin review moderation (hide/delete).
3. **AI product recommendation:**
   - Separate Python FastAPI recommendation service.
   - Backend-to-AI API integration.
   - Recommendation display on the storefront.
   - Fallback behavior when the AI service is unavailable.
4. **Email notifications:**
   - Account verification (if required).
   - Order confirmation.
   - Payment result.
   - Relevant order status updates.
5. **Admin dashboard:**
   - Basic order and sales summaries and statistics.
   - Customer and product counts.
   - Order status statistics.
6. **Admin customer management** (phase to be confirmed):
   - Customer list.
   - Activate/deactivate customer accounts.
   - User permissions (Could Have, scope TBD).

### Phase 2 Exit Criteria

- Voucher rules are enforced consistently by the backend.
- Voucher usage cannot exceed configured limits under concurrent requests.
- Eligible Customers can submit reviews and see product rating summaries.
- AI recommendations are returned and displayed, with a fallback path.
- Relevant transactional emails are sent.
- Admin dashboard figures are consistent with stored order data.
- The Admin can view customers and activate/deactivate customer accounts.

## 8.4 Phase 3 -- Realtime Features

**Goal:** Improve customer support and operational awareness through realtime communication.

### Modules and Features

1. **Customer-Admin chat:**
   - Start a conversation.
   - Send and receive messages through WebSocket/STOMP.
   - Persist messages in the database.
   - Retrieve chat history after reconnecting.
   - Enforce conversation access control.
   - Admin conversation inbox and reply interface.
2. **Realtime notifications:**
   - New-message notification.
   - Relevant order-status notification.
   - Customer notifications and Admin system notifications, with unread indicators where appropriate.
3. **Connection and delivery experience:**
   - Handle reconnects.
   - Avoid losing persisted messages when a user temporarily disconnects.
   - Display appropriate sending/unread states if included in the final design.

### Phase 3 Exit Criteria

- Customer and Admin can exchange messages in real time.
- Messages remain available after reconnecting or refreshing.
- Customers cannot access other customers' conversations.
- Admin can manage and respond to customer conversations.
- Realtime notifications work under expected operating conditions.

## 8.5 Phase 4 -- Advanced and Future Enhancements

**Goal:** Extend product discovery and system capabilities after the core product is stable.

Potential features:

- Product search by uploaded image using image embeddings and similarity search.
- Elasticsearch for advanced full-text and fuzzy text search.
- More advanced personalized recommendation models.
- Advanced sales and customer analytics.
- More sophisticated promotion campaigns.
- Advanced realtime dashboard capabilities.

**Image Search is explicitly a future feature** and is not a dependency for the initial release.

## 8.6 Cross-Phase Technical Work

The following work should not be postponed to the end because it supports every phase:

- Git workflow and code review conventions.
- Database migration management.
- API documentation.
- Unit and integration testing.
- Logging and standardized exception handling.
- Docker and environment configuration.
- CI/CD pipeline setup.
- Security review.
- Backup and recovery planning.
- Deployment and production-readiness checks.

---

# 9. SYSTEM CONSTRAINTS AND ASSUMPTIONS

## 9.1 Confirmed Product Decisions

| Topic | Decision |
| :--- | :--- |
| **Business model** | Single-vendor |
| **Actors** | Customer, Admin (unauthenticated visitors are Customers who have not signed in) |
| **Staff role** | Excluded |
| **Payment** | VNPay and COD |
| **Shipping** | Custom shipping-fee calculation logic; shipping-method selection |
| **Inventory** | Included from initial release; tracked by variant; stock adjustment and import |
| **Product review** | Included from initial release; star rating and written comment |
| **Voucher** | Included from initial release |
| **AI recommendation** | Included from initial release |
| **Realtime chat** | Included from initial release; Customer ↔ Admin |
| **Customer management by Admin** | Included (customer list, activate/deactivate, user permissions within two roles) |
| **Wishlist** | Excluded |
| **Image search** | Future enhancement |
| **Frontend global state** | Redux Toolkit |
| **Frontend server state** | TanStack Query |

## 9.2 Decisions Still Requiring Detailed Definition

The following are not unresolved product-scope decisions; they are detailed business or technical rules that must be agreed before the relevant implementation:

1. Shipping-fee formula, delivery zones, thresholds, and configuration interface.
2. Voucher stacking policy, per-customer limits, discount basis, and shipping-fee eligibility.
3. Inventory reservation/deduction timing for VNPay and COD orders.
4. Order status state machine and allowed transitions.
5. Cancellation, refund, and inventory-restoration rules; whether a Customer may cancel their own order.
6. COD collection confirmation process.
7. Review eligibility status, review frequency, moderation policy, and whether review deletion is permanent.
8. Initial AI recommendation algorithm, inputs, and evaluation.
9. Chat conversation lifecycle, Admin assignment (if any), and message retention.
10. Email provider and notification preferences; which events create Admin system notifications.
11. Performance targets and expected concurrent-user load.
12. Data retention and backup objectives.
13. Available shipping methods and their effect on fee and delivery time.
14. Effects of deactivating a customer account; scope of "manage user permissions" within the two-role model; Admin account provisioning.
15. Stock import method and data format.

---

# 10. REQUIREMENTS TRACEABILITY AND ACCEPTANCE

## 10.1 Requirement Identifiers

Requirements use the following prefixes:

- `FR`: Functional Requirement.
- `NFR`: Non-functional Requirement.
- `BR`: Business Rule.
- `FE`: Future Enhancement (where used in supporting planning documents).

Identifiers should remain stable when requirements are revised. If a requirement is removed, its identifier should not be silently reused. New requirements added in v0.3 (FR-077 – FR-081, BR-025) continue the numbering without renumbering existing items; FR-076 stays in the Future section.

## 10.2 Acceptance

A requirement may be considered complete when:

1. Its approved behavior has been implemented.
2. Relevant acceptance criteria and test cases pass.
3. Authorization and validation behavior have been verified where applicable.
4. No unresolved critical defect prevents the requirement from working.
5. The implementation is consistent with the approved SRS and related design documents.

## 10.3 Change Management

Changes to scope, requirements, business rules, or priorities should be recorded and reviewed. Approved changes should update this SRS and any affected Use Case, ERD, API, and Test Case documents.

## 10.4 Document Approval

| Role | Responsibility | Status |
| :--- | :--- | :--- |
| **Project Owner** | Review and approve product requirements | Pending |
| **Developer** | Review technical feasibility and completeness | Pending |
| **Tester** | Review requirement clarity and testability | Pending |

---

# APPENDIX A -- REQUIREMENT PRIORITY SUMMARY

| Capability | Product Scope | Recommended Phase |
| :--- | :--- | :--- |
| Authentication and account management | Initial release | Phase 1 |
| Product catalog and discovery | Initial release | Phase 1 |
| Product/variant administration | Initial release | Phase 1 |
| Inventory management (adjust and import) | Initial release | Phase 1 |
| Shopping cart | Initial release | Phase 1 |
| Checkout, custom shipping, and shipping method | Initial release | Phase 1 |
| Order management (including Admin cancellation) | Initial release | Phase 1 |
| VNPay and COD | Initial release | Phase 1 |
| Voucher | Initial release | Phase 2 |
| Product review and rating | Initial release | Phase 2 |
| AI recommendation | Initial release | Phase 2 |
| Email notifications | Initial release | Phase 2 |
| Admin dashboard | Initial release | Phase 2 |
| Admin customer management | Initial release | Phase 2 (to be confirmed) |
| Realtime Customer-Admin chat | Initial release | Phase 3 |
| Realtime notifications and notification view | Initial release | Phase 3 |
| Image-based product search | Future | Phase 4 |
| Wishlist | Excluded | Not planned |
| Staff role | Excluded | Not planned |
| Multi-vendor marketplace | Excluded | Not planned |

---

# APPENDIX B -- PROJECT DOCUMENTATION ROADMAP

The SRS is the output of the first major requirements-analysis stage. The wider project roadmap is:

1. **Requirement Analysis:** Define product scope, actors, functional and non-functional requirements, and business rules.
2. **Use Case Analysis & Modeling:** Identify actors, build Use Case Diagrams, and write Main, Alternative, and Exception Flows.
3. **System Design:** Define high-level architecture, component diagram, ERD, REST API design, and authorization model.
4. **Technical Design:** Decide module boundaries, design patterns, database indexing, caching, concurrency control, and transaction strategy.
5. **Implementation:** Develop backend and frontend, integrate services, and write unit/integration tests.
6. **Deployment & DevOps:** Containerize with Docker, configure hosting, CI/CD, logging, and monitoring.
7. **Testing & Production Readiness:** Perform functional, performance, and security testing; verify backup/recovery; prepare release.

---

**END OF DOCUMENT**

**Version:** 0.3 -- Aligned with Use Case Diagram\
**Project:** Shoe E-Commerce System
