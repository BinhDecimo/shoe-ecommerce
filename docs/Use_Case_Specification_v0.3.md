# USE CASE SPECIFICATION

| Attribute | Value |
|---|---|
| **Project** | Shoe E-Commerce System |
| **Document** | Use Case Specification |
| **Version** | 0.3 |
| **Status** | Aligned with ERD v0.3 |
| **Language** | English |
| **Based on** | `Shoe_Ecommerce_SRS_v0.3.md`, `ERD_Documentation_v0.3.md`, `Shoe E-commerce Usecase Diagram` |
| **Change from 0.2** | Synchronized with Database Schema v0.3: 2-tier Vietnam administrative addresses (Province & Ward), standardized Color & Size variants with SKU, multiple vouchers per order, and current-state order tracking with 6 finalized statuses. |

---

# 1. INTRODUCTION

## 1.1 Purpose

This document describes the behavior of the Shoe E-Commerce System from the user's point of view. It turns the functional requirements in the SRS into use cases that can be used as input for:

- System Design (component and sequence design).
- Database Design (ERD) and API Specification.
- Implementation, by giving developers a clear flow for each feature.
- Test Case design, because each flow (main / alternative / exception) maps to test scenarios.

## 1.2 Scope

The document covers all in-scope use cases of the initial product release defined in SRS v0.3, for the two actors **Customer** and **Admin**. A visitor who has not signed in is a Customer in the *unauthenticated* state. It does **not** describe implementation details (classes, tables, endpoints, libraries).

Explicitly excluded (per SRS Section 1.2): Wishlist, multi-vendor marketplace / independent sellers, Staff role, third-party shipping-provider integration, and image-based product search in the initial release. The image-search requirement (FR-076) appears only as a *Future* placeholder (UC-F01) and is not specified in detail.

## 1.3 Relationship with the SRS

- The SRS is the source of truth. Every use case lists the related `FR-xxx`, `BR-xxx`, and (where relevant) `NFR-xxx` identifiers.
- Where the SRS marks a decision as **TBD**, this document does the same and uses a **TBD-xx** identifier. All TBDs are collected in Section 9. No business formula, status transition, or policy has been invented.
- Where this document makes a small behavioral assumption that is not stated in the SRS (for example, "a Customer who tries to add to cart is redirected to login"), it is labeled **(Proposed)** and must be confirmed during review.

## 1.4 References

| Ref | Document |
|---|---|
| [1] | `Shoe_Ecommerce_SRS_v0.3.md` – FR, NFR, BR, phases |
| [2] | `ERD_Documentation_v0.3.md` – Database schema & constraints |
| [3] | `Shoe E-commerce Usecase Diagram` – existing diagram (actors Customer and Admin) |
| [4] | IEEE 29148 – Requirements Engineering (reference) |

## 1.5 Notation and Conventions

- **UC-xxx**: in-scope use case. **UC-Fxx**: future (not in initial release).
- **TBD-xx**: unresolved business/technical decision (register in Section 9).
- **System** means the Shoe E-Commerce System as a whole (frontend + backend). Supporting actors (VNPay, Google, Email Service, Cloudinary, AI Recommendation Service) are *external systems*, not human actors.
- To avoid repeating the same text in every use case, the following **Common Flows** apply wherever a use case refers to them:

| ID | Common Flow | Behavior |
|---|---|---|
| **CF-1** | Authentication required | If the user is not authenticated (or the session/token has expired), the System rejects the action and directs the user to log in (UC-002). After a successful login the user is returned to the previous page when possible. *(BR-004, NFR-005)* |
| **CF-2** | Authorization failure | If the user's role or ownership does not permit the action (e.g., Customer accessing another customer's order, or an Admin-only function), the System denies the action and reveals no private data. *(NFR-007, NFR-013)* |
| **CF-3** | Validation failure | If server-side validation fails, the System rejects the request, changes no data, and shows specific, understandable error messages. *(NFR-008, NFR-022)* |
| **CF-4** | System error | If an unexpected error occurs, the System shows a generic error message without technical details, and any partial changes are rolled back. *(NFR-014, NFR-016)* |

---

# 2. ACTORS

## 2.1 Human Actors

| Actor ID | Actor Name | Description | Responsibilities | Main Interactions with the System |
|---|---|---|---|---|
| **ACT-01** | **Customer** | A person who uses the storefront. Before signing in, the Customer is *unauthenticated* and can use public functions only; after signing in, the Customer is *authenticated*. | Browse the catalog; register or sign in; once authenticated, maintain the account; shop; pay; track orders; review purchased products; get support. | Browse/search/filter/sort products, view product details, register, log in/out, recover password, manage profile/addresses, cart, checkout (address, shipping method, vouchers, payment), place orders, pay via VNPay or COD, view/cancel orders, review products, view recommendations, chat with Admin, view notifications. |
| **ACT-02** | **Admin** | The store administrator (single-vendor owner/operator). No Staff role exists. | Operate the store: catalog, inventory, orders, vouchers, reviews, customer accounts, and customer support. | Log in/out of admin area, dashboard and statistics, manage products/variants (size & color)/categories/brands/images, manage inventory (adjust/import stock), view and update/cancel orders, record COD collection, manage vouchers, moderate reviews, manage customer accounts and permissions, reply to customer chat, view system notifications. |

## 2.2 Supporting (External System) Actors

| Actor ID | Name | Role in Use Cases |
|---|---|---|
| **SYS-01** | VNPay | Online payment gateway. Handles customer payment and sends the payment result (UC-020, UC-021). |
| **SYS-02** | Google (OAuth2) | Authenticates the user for Google sign-in (UC-003). |
| **SYS-03** | Email Service (SMTP) | Delivers account, order, and payment emails (UC-005, UC-028). |
| **SYS-04** | Cloudinary | Stores product images (UC-036). |
| **SYS-05** | AI Recommendation Service | Python FastAPI service returning product recommendations (UC-026). |

---

# 3. USE CASE OVERVIEW

## 3.1 Functional Groups

### Customer
| # | Group | Use Cases |
|---|---|---|
| C1 | Authentication and Account Management | UC-001 – UC-007 |
| C2 | Product Browsing and Discovery | UC-008 – UC-011 |
| C3 | Shopping Cart | UC-012 – UC-015 |
| C4 | Checkout and Shipping | UC-016, UC-017, UC-046 |
| C5 | Order and Payment Management | UC-019 – UC-024 |
| C6 | Voucher and Promotion | UC-018 |
| C7 | Product Reviews and Ratings | UC-025 (viewing reviews is part of UC-011) |
| C8 | AI Product Recommendation | UC-026 |
| C9 | Communication and Notifications | UC-027 – UC-029 |

### Admin
| # | Group | Use Cases |
|---|---|---|
| A1 | Authentication | UC-030 (logout shared with UC-004) |
| A2 | Dashboard and Statistics | UC-031 |
| A3 | Product, Brand, and Category Management | UC-032 – UC-036 |
| A4 | Inventory Management | UC-037 (adjust and import stock) |
| A5 | Order Management | UC-038 – UC-040 |
| A6 | Voucher and Promotion Management | UC-041 |
| A7 | Review Management | UC-042 |
| A8 | User Management | UC-044, UC-045 |
| A9 | Communication and Customer Support | UC-043, and notifications (UC-028, UC-029 shared with Customer) |

## 3.2 Use Case Summary

| Use Case ID | Use Case Name | Primary Actor | Brief Description | Related FR IDs | Priority | Phase |
|---|---|---|---|---|---|---|
| UC-001 | Register Customer Account | Customer | Create a Customer account with email uniqueness and secure credentials. | FR-001 | Must Have | 1 |
| UC-002 | Log In | Customer | Authenticate with email/password and receive an authenticated session. | FR-002, FR-007 | Must Have | 1 |
| UC-003 | Log In with Google | Customer | Authenticate using Google OAuth2. | FR-003 | Should Have | 1 (TBD) |
| UC-004 | Log Out | Customer, Admin | End the authenticated session. | FR-007 | Must Have | 1 |
| UC-005 | Recover Password | Customer | Reset a forgotten password via email verification. | FR-004, FR-070 | Must Have | 1 |
| UC-006 | Manage Profile | Customer | View and update personal information. | FR-005 | Must Have | 1 |
| UC-007 | Manage Delivery Addresses | Customer | Create, view, update, delete 2-tier addresses (Province & Ward); set default. | FR-006 | Must Have | 1 |
| UC-008 | Browse Products | Customer | View paginated list of active products, by category/brand. | FR-008, FR-013 | Must Have | 1 |
| UC-009 | Search Products | Customer | Search products by keyword. | FR-010, FR-013 | Must Have | 1 |
| UC-010 | Filter and Sort Products | Customer | Filter (category, brand, price, size, color, availability) and sort product listings. | FR-011, FR-012 | Must Have | 1 |
| UC-011 | View Product Details | Customer | View product information, variants (size & color), stock, rating summary, and reviews. | FR-009, FR-055, FR-056 | Must Have | 1 (reviews: 2) |
| UC-012 | Add Item to Cart | Customer | Add a product variant (size & color) and quantity to the cart. | FR-023, FR-020 | Must Have | 1 |
| UC-013 | View Cart | Customer | View cart items, prices, and subtotal. | FR-024 | Must Have | 1 |
| UC-014 | Update or Remove Cart Item | Customer | Change quantity/variant or remove an item. | FR-025, FR-026 | Must Have | 1 |
| UC-015 | Validate Cart Items *(included)* | System (for Customer) | Revalidate product status, variant, price, and stock. | FR-020, FR-027 | Must Have | 1 |
| UC-016 | Checkout | Customer | Review cart, choose address and shipping method, see totals, select payment method. | FR-028, FR-029, FR-031, FR-032, FR-048 | Must Have | 1 |
| UC-017 | Calculate Shipping Fee *(included)* | System (for Customer) | Compute shipping fee using configurable business logic. | FR-030, FR-031 | Must Have | 1 |
| UC-018 | Apply Voucher | Customer | Enter/select one or more eligible vouchers at checkout and get the combined discount. | FR-035, FR-036, FR-037 | Must Have | 2 |
| UC-019 | Place Order | Customer | Confirm checkout and create an order (VNPay or COD). | FR-021, FR-022, FR-038, FR-039, FR-047, FR-049 | Must Have | 1 |
| UC-020 | Pay Order via VNPay | Customer | Pay an order online through VNPay. | FR-046, FR-049 | Must Have | 1 |
| UC-021 | Verify VNPay Callback *(included)* | VNPay | Verify and process the payment result idempotently. | FR-049, FR-050, FR-051 | Must Have | 1 |
| UC-022 | View Order History | Customer | List own orders. | FR-040 | Must Have | 1 |
| UC-023 | View Order Details and Track Status | Customer | View order details, payment state, current status, and milestone timestamps. | FR-041, FR-042 | Must Have | 1 |
| UC-024 | Cancel Order | Customer | Request cancellation of an eligible order (Customer cancellation is TBD in SRS FR-045). | FR-045, FR-021 | Should Have | TBD |
| UC-025 | Submit Product Review | Customer | Submit star rating and comment for a purchased product. | FR-053, FR-054, FR-058 | Must Have | 2 |
| UC-026 | View Product Recommendations | Customer | See AI recommendations, with fallback. | FR-059, FR-060, FR-061, FR-062 | Must Have (fallback: Should) | 2 |
| UC-027 | Chat with Admin | Customer | Real-time conversation with the Admin. | FR-063 – FR-066, FR-068, FR-069 | Must Have | 3 |
| UC-028 | Receive Notifications | Customer, Admin | Receive email and real-time notifications. | FR-070, FR-071, FR-072, FR-069 | Should Have | 2 (email) / 3 (realtime) |
| UC-029 | View Notifications | Customer, Admin | View notifications (Customer) and system notifications (Admin). | FR-073 | Should Have | 3 |
| UC-030 | Admin Log In | Admin | Sign in to the administrative area. | FR-002, FR-007, NFR-005, NFR-007 | Must Have | 1 |
| UC-031 | View Dashboard and Statistics | Admin | View operational summaries. | FR-074, FR-075 | Should Have | 2 |
| UC-032 | Manage Products | Admin | Create, view, update, deactivate products. | FR-014 | Must Have | 1 |
| UC-033 | Manage Product Variants | Admin | Manage variants (shoe sizes, colors, SKU, price overrides). | FR-014 | Must Have | 1 |
| UC-034 | Manage Categories | Admin | Create, view, update, delete/deactivate categories. | FR-015 | Must Have | 1 |
| UC-035 | Manage Brands | Admin | Create, view, update, delete/deactivate brands. | FR-016 | Must Have | 1 |
| UC-036 | Upload Product Images | Admin | Upload and associate product images via Cloudinary. | FR-017 | Must Have | 1 |
| UC-037 | Manage Inventory | Admin | View stock; adjust or import variant stock with traceability. | FR-018, FR-019, FR-022, FR-081 | Must Have | 1 |
| UC-038 | View and Search Orders | Admin | Search, filter and view all orders. | FR-043 | Must Have | 1 |
| UC-039 | Update Order Status | Admin | Change order status within permitted transitions; cancel an order. | FR-044, FR-045 | Must Have | 1 |
| UC-040 | Record COD Collection Status | Admin | Record/update COD collection state. | FR-047, FR-049, FR-052 | Must Have | 1 |
| UC-041 | Manage Vouchers | Admin | Create, update, activate/deactivate vouchers. | FR-033, FR-034, FR-037 | Must Have | 2 |
| UC-042 | Moderate Reviews | Admin | View reviews; hide or delete spam reviews. | FR-057 | Must Have | 2 |
| UC-043 | Respond to Customer Chat | Admin | View conversations and reply in real time. | FR-064 – FR-067, FR-068, FR-069 | Must Have | 3 |
| UC-044 | Manage Customer Accounts | Admin | View the customer list; activate/lock customer accounts. | FR-077, FR-078 | Should Have | 2 (to be confirmed) |
| UC-045 | Manage User Permissions | Admin | Manage user permissions within the Customer/Admin role model. | FR-079 | Could Have | 2 (to be confirmed) |
| UC-046 | Select Shipping Method *(included)* | Customer | Choose a shipping method at checkout when several are offered. | FR-080 | Should Have | 1 |
| UC-F01 | Search Products by Image *(Future)* | Customer | Search products by uploaded image. | FR-076 | Future | 4 |

---

# 4. USE CASE SPECIFICATIONS

> Reading guide: "Alternative Flows" use the notation `<step>a`, e.g., *3a* means a variation at main-flow step 3. "Exception Flows" use `E<step>a` similarly. Common Flows CF-1 to CF-4 (Section 1.5) are referenced, not repeated.

---

## 4.1 Authentication and Account Management

### UC-001: Register Customer Account

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-001 |
| Use Case Name | Register Customer Account |
| Primary Actor | Customer (not logged in) |
| Supporting Actors | Email Service (for email verification) |
| Description | A Customer creates a Customer account by submitting registration information. |
| Priority | Must Have |
| Related Requirements | FR-001, FR-070, NFR-006, NFR-008 |
| Trigger | Customer selects "Register". |

**Preconditions**
- Customer is not authenticated.

**Main Success Scenario**
1. Customer opens the registration page.
2. System displays the registration form.
3. Customer enters the required registration information and submits.
4. System validates the input (CF-3).
5. System checks that the email is not already registered.
6. System securely stores the credentials (password hashed) and creates the Customer account with `email_verified_at` initially unset (`NULL`).
7. System sends a verification email and informs the Customer to verify their email before or upon login (TBD-01).

**Alternative Flows**
- *3a. Customer chooses Google sign-in instead:* the flow continues in UC-003.

**Exception Flows**
- *E4a. Invalid input* (missing field, bad email format, weak password): follow CF-3.
- *E5a. Email already registered:* System rejects the registration, states that the email is already in use, and offers links to Log In (UC-002) and Recover Password (UC-005).
- *E6a. System error:* follow CF-4; no account is created.

**Postconditions**
- Success: A Customer account exists with a unique email and pending email verification (`email_verified_at = NULL`).
- Failure: No account is created.

**Business Rules:** BR-002, BR-003

**Notes / TBD**
- TBD-01: Required registration fields, verification link/OTP expiry, and whether unverified users can log in with restricted access.

---

### UC-002: Log In

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-002 |
| Use Case Name | Log In |
| Primary Actor | Customer (not logged in) |
| Supporting Actors | – |
| Description | A registered user authenticates with email and password and obtains an authenticated session. |
| Priority | Must Have |
| Related Requirements | FR-002, FR-007, NFR-005, NFR-009 |
| Trigger | Customer selects "Log In" or is redirected here by CF-1. |

**Preconditions**
- User has a registered account with status `ACTIVE`.

**Main Success Scenario**
1. Customer opens the login page.
2. Customer enters email and password and submits.
3. System validates the input (CF-3).
4. System verifies the credentials and ensures the account status is not `LOCKED`.
5. System establishes the authenticated session/token context.
6. System redirects the user to the page they came from, or to the home page.

**Alternative Flows**
- *2a. Customer chooses Google sign-in:* continue in UC-003.
- *2b. Customer chooses "Forgot password":* continue in UC-005.
- *6a. Session renewal:* while the user stays active and the access token expires, the System renews it using the refresh mechanism without asking for credentials again (rotation/revocation policy – TBD-02).

**Exception Flows**
- *E4a. Invalid credentials:* System rejects the login with a generic message that does not reveal which field was wrong.
- *E4b. Account is `LOCKED`:* System rejects login and informs the user that their account has been locked (BR-025).
- *E4c. Too many failed attempts:* System temporarily blocks further attempts (limits are TBD-02; abuse protection required by NFR-009).
- *E5a. Refresh token expired or revoked:* System ends the session and requires login again.

**Postconditions**
- Success: The user is authenticated with a valid token context.
- Failure: The user remains unauthenticated.

**Business Rules:** BR-002, BR-004, BR-025

**Notes / TBD**
- TBD-02: Token lifetimes, refresh-token rotation, revocation, failed-login limits (FR-007 defers to the security design).

---

### UC-003: Log In with Google

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-003 |
| Use Case Name | Log In with Google |
| Primary Actor | Customer (not logged in) |
| Supporting Actors | Google (OAuth2) |
| Description | A Customer signs in or registers using a Google account. |
| Priority | Should Have |
| Related Requirements | FR-003 |
| Trigger | Customer selects "Sign in with Google". |

**Preconditions**
- Google sign-in is enabled and configured.

**Main Success Scenario**
1. Customer selects "Sign in with Google".
2. System redirects the Customer to Google.
3. Customer authenticates with Google and grants consent.
4. Google returns the Customer's verified identity to the System.
5. System finds the matching Customer account via `auth_providers`, or creates/links one according to the account-linking rules (setting `email_verified_at` automatically from Google's verified email).
6. System establishes the authenticated session (as in UC-002 step 5).
7. System redirects the user back to the application.

**Alternative Flows**
- *5a. First-time Google user:* System creates a new Customer account using Google profile data and records the Google provider link.
- *5b. Email already belongs to an email/password account:* System links or rejects according to the account-linking rule (TBD-03).

**Exception Flows**
- *E3a. Customer cancels or denies consent:* System returns to the login page with an informational message; no account change.
- *E4a. Google unavailable or returns an error:* System shows a message and suggests email/password login.
- *E5c. Account cannot be linked/created or is `LOCKED`:* System shows an error; nothing is created (CF-4).

**Postconditions**
- Success: User is authenticated; a Customer account exists and is linked to Google.
- Failure: User remains unauthenticated.

**Business Rules:** BR-002, BR-003

**Notes / TBD**
- TBD-03: Account-linking rules.

---

### UC-004: Log Out

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-004 |
| Use Case Name | Log Out |
| Primary Actor | Customer, Admin |
| Supporting Actors | – |
| Description | An authenticated user ends their session. |
| Priority | Must Have |
| Related Requirements | FR-007 |
| Trigger | User selects "Log Out". |

**Preconditions**
- User is authenticated.

**Main Success Scenario**
1. User selects "Log Out".
2. System ends the session and invalidates the token context (revocation policy – TBD-02).
3. System clears client-side session data and redirects to the home page (Customer) or admin login page (Admin).

**Alternative Flows**
- *1a. Session already expired:* System simply clears local data and redirects.

**Exception Flows**
- *E2a. System cannot reach the server to revoke the token:* the client still clears local data; the token expires naturally. System informs the user only if needed.

**Postconditions**
- Success: The user is no longer authenticated.

**Business Rules:** BR-004

**Notes / TBD:** TBD-02.

---

### UC-005: Recover Password

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-005 |
| Use Case Name | Recover Password |
| Primary Actor | Customer (not logged in) |
| Supporting Actors | Email Service |
| Description | A user who forgot their password verifies their identity by email and sets a new password. |
| Priority | Must Have |
| Related Requirements | FR-004, FR-070, NFR-006, NFR-009 |
| Trigger | Customer selects "Forgot password". |

**Preconditions**
- None (user is not authenticated).

**Main Success Scenario**
1. Customer selects "Forgot password" and enters their email.
2. System validates the email format (CF-3).
3. System generates a verification (recovery link or one-time code – TBD-04) and sends it by email.
4. System tells the Customer to check their email.
5. Customer submits the verification and a new password.
6. System validates the verification (valid, not expired, not used) and the new password.
7. System updates the password (hashed) and invalidates the verification.
8. System confirms success and directs the Customer to log in.

**Alternative Flows**
- *3a. Email is not registered:* **(Proposed)** System shows the same neutral message as step 4 and sends nothing, to avoid revealing which emails exist. Confirm in review.
- *5a. Customer requests a new code/link:* System invalidates the old one and repeats from step 3.

**Exception Flows**
- *E3a. Email service unavailable:* System informs the Customer that the email could not be sent and to retry later (NFR-017).
- *E3b. Too many requests:* System limits the requests (abuse protection, NFR-009; limits TBD-04).
- *E6a. Verification invalid or expired:* System rejects and offers to request a new one.
- *E6b. New password violates rules:* CF-3.

**Postconditions**
- Success: Password changed; old verification can no longer be used. Whether existing sessions are revoked is TBD-04.
- Failure: Password unchanged.

**Business Rules:** BR-003

**Notes / TBD**
- TBD-04: Link vs OTP mechanism, expiry time, request limits, session revocation after reset.

---

### UC-006: Manage Profile

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-006 |
| Use Case Name | Manage Profile |
| Primary Actor | Customer |
| Description | A Customer views and updates permitted personal information. |
| Priority | Must Have |
| Related Requirements | FR-005 |
| Trigger | Customer opens the profile page. |

**Preconditions**
- Customer is authenticated (CF-1).

**Main Success Scenario**
1. Customer opens the profile page.
2. System displays current profile information (`full_name`, `phone`, `avatar_url`, `email`, verification status).
3. Customer edits permitted fields and saves.
4. System validates the input (CF-3).
5. System saves the changes and shows a success message with updated data.

**Alternative Flows**
- *3a. Customer cancels editing:* System discards changes.

**Exception Flows**
- *E4a. Validation failure:* CF-3.
- *E5a. System error:* CF-4; profile unchanged.

**Postconditions**
- Success: Profile data updated.

**Business Rules:** BR-003 (if email change is allowed)

**Notes / TBD**
- TBD-05: Which fields are editable and whether email change resets `email_verified_at` requiring re-verification.

---

### UC-007: Manage Delivery Addresses

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-007 |
| Use Case Name | Manage Delivery Addresses |
| Primary Actor | Customer |
| Description | A Customer creates, views, updates, and deletes delivery addresses following Vietnam's 2-tier administrative division (Province/City and Ward/Commune) and chooses a default. |
| Priority | Must Have |
| Related Requirements | FR-006, FR-029 |
| Trigger | Customer opens "My Addresses" (or chooses "Add address" during checkout). |

**Preconditions**
- Customer is authenticated.

**Main Success Scenario** *(add a new address)*
1. Customer opens the address list.
2. System displays the saved addresses and marks the default one.
3. Customer selects "Add address" and enters recipient name, phone number, **Province/City**, **Ward/Commune**, and detailed street/house address (`address_line`).
4. System validates the input (CF-3), ensuring valid Province and Ward selections.
5. System saves the address (recording both administrative codes and display names) and shows the updated list.

**Alternative Flows**
- *3a. Update address:* Customer selects an address, edits, and saves; System validates and saves.
- *3b. Delete address:* Customer selects delete and confirms; System removes it from the list. Past orders are unaffected because an order keeps its own delivery information snapshot (FR-038).
- *3c. Set default:* Customer marks an address as default; System makes it the only default (`is_default = true`).
- *3d. Called from Checkout (UC-016):* after saving, the Customer returns to checkout with the new address selected.

**Exception Flows**
- *E4a. Validation failure:* CF-3.
- *E5a. Another customer's address ID is requested:* CF-2.

**Postconditions**
- Success: Address data updated; at most one default address.

**Business Rules:** BR-004

**Notes / TBD**
- TBD-06: Maximum number of addresses per user, what happens when the default address is deleted, and whether the first address becomes default automatically.

---

## 4.2 Product Browsing and Discovery

### UC-008: Browse Products

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-008 |
| Use Case Name | Browse Products |
| Primary Actor | Customer |
| Description | A user browses the paginated list of active products, optionally by category or brand. |
| Priority | Must Have |
| Related Requirements | FR-008, FR-013 |
| Trigger | User opens the home page, a category page, or a brand page. |

**Preconditions**
- None.

**Main Success Scenario**
1. User opens the product listing (all products, a category, or a brand).
2. System retrieves the first page of active products (`status = 'ACTIVE'`, `deleted_at IS NULL`).
3. System displays product cards (name, primary image, base price, brand, availability) and pagination controls.
4. User moves to another page.
5. System displays the requested page.

**Alternative Flows**
- *1a. User picks a category or brand:* System shows only matching active products.
- *3a. No products available:* System shows a "no products found" message.
- *3b.* User applies filters/sorting → UC-010 *(extends)*.

**Exception Flows**
- *E2a. Invalid page number/size:* System falls back to a default page (or returns an empty page) without error details.
- *E2b. System error:* CF-4.

**Postconditions**
- Success: No data change.

**Business Rules:** BR-001 (single catalog), BR-022 (visibility applies to listings)

---

### UC-009: Search Products

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-009 |
| Use Case Name | Search Products |
| Primary Actor | Customer |
| Description | A user searches the catalog with a text keyword. |
| Priority | Must Have |
| Related Requirements | FR-010, FR-013 |
| Trigger | User submits a keyword in the search box. |

**Preconditions**
- None.

**Main Success Scenario**
1. User enters a keyword and submits.
2. System searches active products for matches.
3. System displays the matching products, paginated.

**Alternative Flows**
- *3a. No match:* System shows "no results" and suggests browsing categories or brands.
- *3b.* User refines results with filters/sorting → UC-010 *(extends)*.

**Exception Flows**
- *E1a. Empty or whitespace keyword:* System shows the normal product list or asks for a keyword.
- *E2a. System error:* CF-4.

**Postconditions**
- Success: No data change.

**Business Rules:** BR-022

**Notes / TBD**
- TBD-07: Which fields are searched (name, brand, category, description) and matching behavior (exact, partial). Advanced full-text/fuzzy search (Elasticsearch) belongs to Phase 4.

---

### UC-010: Filter and Sort Products

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-010 |
| Use Case Name | Filter and Sort Products |
| Primary Actor | Customer |
| Description | A user narrows and orders the product list or search results. |
| Priority | Must Have |
| Related Requirements | FR-011, FR-012, FR-013 |
| Trigger | User selects a filter or sort option while viewing UC-008 or UC-009 results. |

**Preconditions**
- User is viewing a product listing or search result.

**Main Success Scenario**
1. User selects one or more filters (category, brand, price range, **shoe size**, **color**, availability).
2. User selects a sort option (price ascending, price descending, newest, product name).
3. System applies the filters and sorting to the current listing/search.
4. System displays the first page of the result with the selected criteria shown.

**Alternative Flows**
- *1a. User clears filters:* System restores the unfiltered result.
- *3a. No product matches:* System shows "no results" and keeps filters visible so the user can adjust.

**Exception Flows**
- *E1a. Invalid price range (min > max or non-numeric):* CF-3, the filter is not applied.

**Postconditions**
- Success: No data change.

**Business Rules:** BR-006 (size/color availability depends on active variant stock)

**Notes / TBD:** Relationship: **«extend»** of UC-008 and UC-009 (optional behavior).

---

### UC-011: View Product Details

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-011 |
| Use Case Name | View Product Details |
| Primary Actor | Customer |
| Description | A user views the details of a product, including variants (size and color), stock availability, rating summary, and reviews. |
| Priority | Must Have |
| Related Requirements | FR-009, FR-055, FR-056 |
| Trigger | User selects a product from a list or accesses its URL via `slug`. |

**Preconditions**
- The product exists and is active (`status = 'ACTIVE'`).

**Main Success Scenario**
1. User selects a product.
2. System retrieves the product details.
3. System displays description, ordered images, brand, category, base/variant prices, available variants (**sizes** ordered by `display_order` and **colors** with swatches), and available stock (`quantity_on_hand - quantity_reserved`).
4. System displays the product's rating summary (average and distribution) and its visible reviews, paginated.
5. User may select a variant (size & color) and continue to UC-012 (Add Item to Cart).

**Alternative Flows**
- *3a. A variant is out of stock:* System shows it as unavailable and prevents selecting it for purchase.
- *4a. Product has no reviews:* System shows "no reviews yet".
- *4b. Reviews hidden by Admin:* hidden reviews (`status = 'HIDDEN'`) are not shown (UC-042).
- *5a.* Customer-only recommendation sections may appear (UC-026).

**Exception Flows**
- *E2a. Product not found, inactive, or soft-deleted:* System shows a "product not available" page.
- *E2b. System error:* CF-4.

**Postconditions**
- Success: No data change.

**Business Rules:** BR-005, BR-006, BR-018, BR-022

**Notes / TBD**
- Reviewer name display format subject to privacy rules (FR-055) – TBD-18.

---

## 4.3 Shopping Cart

### UC-012: Add Item to Cart

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-012 |
| Use Case Name | Add Item to Cart |
| Primary Actor | Customer |
| Description | A Customer adds a product variant (shoe size & color) and quantity to the shopping cart. |
| Priority | Must Have |
| Related Requirements | FR-023, FR-020 |
| Trigger | Customer clicks "Add to Cart" on the product detail page. |

**Preconditions**
- Customer is authenticated (FR-023).
- Product and selected variant are active.

**Main Success Scenario**
1. Customer opens the product detail page (UC-011).
2. System displays product information and available variants.
3. Customer selects a shoe size and color (if applicable).
4. Customer selects a quantity.
5. Customer clicks "Add to Cart".
6. System validates the selected variant, product status, and available stock (*«include»* UC-015).
7. System adds the item to the Customer's cart.
8. System displays a success message and the updated cart information.

**Alternative Flows**
- *5a. A Customer who is not logged in clicks "Add to Cart":* **(Proposed)** System follows CF-1 and, after login, returns the user to the product page. A cart for non-logged-in customers is not defined in the SRS (TBD-08).
- *7a. Same variant already in cart:* System increases the existing line's quantity (subject to stock validation) instead of creating a duplicate line (TBD-08).

**Exception Flows**
- *E3a. No size (or required variant attribute) selected:* System asks the Customer to select a valid variant (BR-005).
- *E6a. Variant out of stock:* System rejects the action and informs the Customer.
- *E6b. Requested quantity exceeds available stock:* System rejects, shows the available quantity, and the cart is unchanged.
- *E6c. Product or variant became inactive:* System rejects and refreshes the page.

**Postconditions**
- Success: Cart contains the item. **Stock is not reserved by adding to the cart** (reservation happens only at order placement per FR-021; timing TBD-13).
- Failure: Cart unchanged.

**Business Rules:** BR-004, BR-005, BR-006, BR-007

**Notes / TBD**
- TBD-08: Maximum quantity per item/cart, merge behavior, guest cart.

---

### UC-013: View Cart

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-013 |
| Use Case Name | View Cart |
| Primary Actor | Customer |
| Description | A Customer views the cart contents and subtotal. |
| Priority | Must Have |
| Related Requirements | FR-024 |
| Trigger | Customer opens the cart. |

**Preconditions**
- Customer is authenticated.

**Main Success Scenario**
1. Customer opens the cart.
2. System retrieves the cart items with current server-side prices (`price_override` if set, otherwise `base_price`).
3. System displays each item (product, size, color, SKU, quantity, unit price, line subtotal) and the cart subtotal.
4. Customer may update/remove items (UC-014) or proceed to checkout (UC-016).

**Alternative Flows**
- *3a. Cart is empty:* System shows an empty-cart message with a link to continue shopping.
- *3b. An item changed since it was added (price changed, variant out of stock/inactive):* System flags the item and shows current data; checkout is blocked for invalid items until the Customer fixes them.

**Exception Flows**
- *E2a.* CF-1 / CF-4.

**Postconditions**
- Success: No data change.

**Business Rules:** BR-008

---

### UC-014: Update or Remove Cart Item

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-014 |
| Use Case Name | Update or Remove Cart Item |
| Primary Actor | Customer |
| Description | A Customer changes the quantity or variant of a cart item, or removes it. |
| Priority | Must Have |
| Related Requirements | FR-025, FR-026 |
| Trigger | Customer edits or removes an item in the cart. |

**Preconditions**
- Customer is authenticated; the item is in the Customer's cart.

**Main Success Scenario**
1. Customer opens the cart (UC-013).
2. Customer changes the quantity (or selects another variant) of an item.
3. System validates the product status and stock for the new selection (*«include»* UC-015).
4. System updates the item and recalculates the line subtotal and cart subtotal.
5. System displays the updated cart.

**Alternative Flows**
- *2a. Remove item:* Customer selects "Remove"; System removes the item and recalculates the subtotal.
- *2b. Changing the variant to one already in the cart:* System merges the lines (TBD-08).

**Exception Flows**
- *E3a. Requested quantity exceeds stock / variant unavailable:* System rejects the change and keeps the old value, showing available stock.
- *E3b. Invalid quantity (zero/negative/non-numeric):* CF-3 (treating quantity 0 as remove is TBD-08).
- *E3c. Item no longer exists in the cart:* System refreshes the cart.

**Postconditions**
- Success: Cart updated.

**Business Rules:** BR-005, BR-006, BR-007, BR-008

**Notes / TBD:** TBD-08.

---

### UC-015: Validate Cart Items *(included use case)*

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-015 |
| Use Case Name | Validate Cart Items |
| Primary Actor | System (on behalf of Customer) |
| Description | Server-side check that cart items are still purchasable at current price and available stock. |
| Priority | Must Have |
| Related Requirements | FR-020, FR-027, FR-022 |
| Trigger | Included by UC-012, UC-014, UC-016, UC-019. |

**Preconditions**
- A list of cart items (or a single item) is provided.

**Main Success Scenario**
1. System checks that each product is active (`status = 'ACTIVE'`) and each selected variant exists and is active (`is_active = true`).
2. System checks that the requested quantity does not exceed available stock (`quantity_on_hand - quantity_reserved`).
3. System retrieves the current authoritative price from the server; any price sent by the client is ignored.
4. System returns the validated items with current prices.

**Alternative Flows**
- *4a. Some items invalid:* System returns the list of problems per item (inactive, out of stock, insufficient stock, price changed). The calling use case decides how to present them.

**Exception Flows**
- *E1a. System error:* CF-4; calling use case stops.

**Postconditions**
- No data change.

**Business Rules:** BR-005, BR-006, BR-007, BR-008

**Notes / TBD:** A validation result is only a snapshot; UC-019 repeats it atomically with the stock update to prevent overselling.

---

## 4.4 Checkout and Shipping

### UC-016: Checkout

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-016 |
| Use Case Name | Checkout |
| Primary Actor | Customer |
| Description | A Customer reviews the cart, selects delivery information (Province & Ward), sees the shipping fee and totals, and selects a payment method before confirming an order. |
| Priority | Must Have |
| Related Requirements | FR-028, FR-029, FR-031, FR-032, FR-048 (shipping: FR-030 via UC-017; shipping method: FR-080 via UC-046) |
| Trigger | Customer selects "Checkout" from the cart. |

**Preconditions**
- Customer is authenticated.
- Cart contains at least one item.

**Main Success Scenario**
1. Customer selects "Checkout".
2. System validates the cart items (*«include»* UC-015).
3. System displays the order items and the Customer's saved 2-tier addresses (default preselected).
4. Customer selects or confirms the delivery address and contact information.
5. Customer selects a shipping method (*«include»* UC-046; skipped when only one method is offered).
6. System calculates the shipping fee (*«include»* UC-017).
7. System calculates and displays subtotal, eligible discounts (if any), shipping fee, and final payable amount. The backend is the authority for all amounts.
8. Customer selects a payment method (VNPay or COD).
9. System displays the final summary and the "Place Order" action (UC-019).

**Alternative Flows**
- *3a. Customer has no saved address:* System asks the Customer to add one (UC-007) and then continues at step 4.
- *4a. Customer changes the address or the shipping method:* System recalculates the shipping fee and totals (back to step 5 or 6).
- *7a. Customer applies one or more vouchers:* **«extend»** UC-018 at step 7; System recalculates totals.
- *8a. COD not available for this order:* only conditions defined by the business apply (TBD-10); the System shows only the available methods.

**Exception Flows**
- *E2a. One or more items invalid:* System lists the problems, blocks checkout, and directs the Customer back to the cart (UC-013).
- *E6a. Shipping fee cannot be calculated (no applicable rule for the address or method):* System informs the Customer and blocks placing the order (behavior TBD-09).
- *E4a. Missing/invalid delivery info:* CF-3.

**Postconditions**
- Success: Checkout summary prepared; **no order or stock change yet**.

**Business Rules:** BR-004, BR-008, BR-010, BR-013, BR-014

**Notes / TBD:** TBD-09 (shipping), TBD-10 (COD conditions), TBD-31 (shipping methods).

---

### UC-017: Calculate Shipping Fee *(included use case)*

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-017 |
| Use Case Name | Calculate Shipping Fee |
| Primary Actor | System (on behalf of Customer) |
| Description | System computes the shipping fee using the application's own configurable rules (no third-party shipping provider). |
| Priority | Must Have |
| Related Requirements | FR-030, FR-031 |
| Trigger | Included by UC-016 (and by UC-019 when totals are recomputed). |

**Preconditions**
- Delivery address (`province_code`, `ward_code`) and cart items/order value are available.

**Main Success Scenario**
1. System receives the delivery information and order data.
2. System applies the configured shipping rules to the approved inputs (delivery province/ward, order value, selected shipping method, promotion conditions).
3. System returns the shipping fee.

**Alternative Flows**
- *2a. Rules grant a reduced or zero fee (e.g., threshold or promotion):* only if defined by the business (TBD-09).

**Exception Flows**
- *E2a. No rule matches the address/order:* System returns "cannot calculate", and the invoking use case blocks order placement.

**Postconditions**
- No data change.

**Business Rules:** BR-010

**Notes / TBD**
- TBD-09: **Formula, geographic zones, thresholds, configuration method, and whether vouchers can discount shipping are not defined.**

---

## 4.5 Voucher and Promotion (Customer)

### UC-018: Apply Voucher

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-018 |
| Use Case Name | Apply Voucher |
| Primary Actor | Customer |
| Description | A Customer enters or selects one or more eligible vouchers during checkout and receives the combined discount. |
| Priority | Must Have |
| Related Requirements | FR-035, FR-036, FR-037, FR-034 |
| Trigger | Customer enters a voucher code or selects vouchers at checkout. |

**Preconditions**
- Customer is authenticated and in checkout (UC-016).

**Main Success Scenario**
1. Customer enters a voucher code (or selects an available voucher).
2. System validates the voucher: exists, active, within the validity period, minimum order value met, usage limit not exhausted, and compatible with any already-applied vouchers (stacking rules – TBD-11).
3. System calculates the eligible discount for this voucher (respecting `maximum_discount`, if configured).
4. System combines the discounts across all applied vouchers and displays the updated total discount and final payable amount.

**Alternative Flows**
- *1a. Customer removes an applied voucher:* System removes that voucher from the session and recalculates totals.
- *1b. Customer adds another compatible voucher:* System validates and stacks it alongside existing applied vouchers (per TBD-11).
- *1c. Customer picks from a list of available vouchers:* the list display is a UI aid; the same validation applies.

**Exception Flows**
- *E2a. Voucher does not exist / inactive / expired / not yet valid:* System rejects with an understandable reason.
- *E2b. Minimum order value not met:* System rejects and states the requirement.
- *E2c. Usage limit reached or duplicate voucher code:* System rejects (also checked again in UC-019).
- *E2d. Incompatible with already-applied vouchers:* System rejects and explains the stacking restriction (TBD-11).
- *E2e. Reason would reveal sensitive information:* System shows a generic message (FR-036).

**Postconditions**
- Success: The selected vouchers are applied to the checkout session. **They are not consumed** until an order is successfully created; a failed or abandoned order must not consume redemptions (FR-037).
- Failure: No new discount applied.

**Business Rules:** BR-011, BR-012, BR-013

**Notes / TBD:** TBD-11 (voucher stacking rules & conflict policies, per-customer limit, discount calculation order), TBD-12. Relationship: **«extend»** UC-016. Phase 2.

---

## 4.6 Order and Payment Management

### UC-019: Place Order

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-019 |
| Use Case Name | Place Order |
| Primary Actor | Customer |
| Supporting Actors | Email Service (confirmation) |
| Description | A Customer confirms the checkout summary and the System creates the order while protecting stock and voucher limits. |
| Priority | Must Have |
| Related Requirements | FR-021, FR-022, FR-037, FR-038, FR-039, FR-047, FR-048, FR-049 |
| Trigger | Customer clicks "Place Order" in checkout. |

**Preconditions**
- Customer is authenticated; checkout summary is ready (UC-016); delivery address and payment method are selected.

**Main Success Scenario**
1. Customer clicks "Place Order".
2. System revalidates the cart, prices, stock, shipping fee, and applied vouchers, and recalculates the totals on the server (*«include»* UC-015, UC-017).
3. System, as one atomic operation:
   a. reserves inventory (`quantity_reserved` incremented, `stock_reservations` created with `ACTIVE` status) in a way that cannot make available stock negative under concurrent buyers;
   b. checks and records each voucher redemption in `voucher_usages` and increments `used_count` (limits enforced under concurrency);
   c. creates the order (`status = 'PENDING'`) with snapshots of items, variants (SKU, size/color description), unit prices, total discount, shipping fee, shipping method, delivery information (`province_code/name`, `ward_code/name`, `address_line`), and total amount;
   d. creates the payment record with the initial payment status (`PENDING` for VNPay, `PENDING_COLLECTION` for COD).
4. For **COD**: System confirms the order (`status = 'CONFIRMED'`, `confirmed_at` recorded) and shows the confirmation with order code and current status (FR-039).
5. System removes the ordered items from the cart.
6. System triggers the order confirmation notification (UC-028).

**Alternative Flows**
- *4a. VNPay selected:* **«extend»** UC-020 – System keeps the order in `PENDING` status with pending payment and directs the Customer to pay online.
- *2a. Totals changed since the summary (price/shipping/discount):* System shows the new totals and asks the Customer to confirm again; no order is created yet.

**Exception Flows**
- *E2a. Item no longer available or stock insufficient (including concurrent purchase detected in step 3a):* System creates no order, changes nothing, and tells the Customer which items must be adjusted.
- *E3b. One or more vouchers no longer valid or limit reached:* System creates no order, removes the invalid voucher(s), shows the new totals, and asks for confirmation.
- *E3c. Database/transaction failure:* CF-4; everything is rolled back (stock, vouchers, order).
- *E1a. Repeated submission (double click/retry):* System must not create duplicate orders for the same checkout (mechanism TBD-28).
- *E4a. COD not permitted:* System rejects; see TBD-10.

**Postconditions**
- Success: Order exists with snapshots; stock reserved; voucher usages recorded; payment record exists; cart items removed.
- Failure: No order, stock, or voucher change.

**Business Rules:** BR-006, BR-007, BR-008, BR-009, BR-010, BR-011, BR-012, BR-013, BR-014, BR-017, BR-023

**Notes / TBD:** TBD-12, TBD-13, TBD-14, TBD-28.

---

### UC-020: Pay Order via VNPay

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-020 |
| Use Case Name | Pay Order via VNPay |
| Primary Actor | Customer |
| Supporting Actors | VNPay |
| Description | A Customer pays an order online through the VNPay payment flow. |
| Priority | Must Have |
| Related Requirements | FR-046, FR-048, FR-049, FR-050 |
| Trigger | Customer places an order with VNPay (extends UC-019) or retries payment for a pending VNPay order (retry policy TBD-17). |

**Preconditions**
- An order exists with payment method `VNPAY` and payment status `PENDING`.

**Main Success Scenario**
1. System generates a VNPay payment URL using the server-calculated amount and returns it to the client.
2. Customer is redirected to VNPay.
3. Customer completes the payment on VNPay.
4. VNPay redirects the Customer back to the System and sends a server-to-server IPN notification.
5. System verifies the payment result (*«include»* UC-021).
6. System updates the payment status (`SUCCESS`, `paid_at`, `provider_transaction_ref`), updates order state (`CONFIRMED`, `confirmed_at`), and commits the stock reservation (`COMMITTED`).
7. System shows the payment result and order confirmation to the Customer, and triggers notifications (UC-028).

**Alternative Flows**
- *3a. Customer cancels or the payment fails at VNPay:* System marks the payment as `FAILED` (`failed_at`) and tells the Customer; the Customer may retry (TBD-17). Stock and voucher handling for the unpaid order follows TBD-13/TBD-12/TBD-15.
- *4a. Customer is redirected back before the server IPN arrives or closes the browser:* the payment stays `PENDING`; the final state is set only after the server-side verification. The browser return alone is never proof of payment (FR-050).

**Exception Flows**
- *E1a. VNPay unavailable when creating the request:* System reports that online payment is currently unavailable; the order remains unpaid and the Customer may retry later (TBD-17).
- *E5a. Verification fails (invalid signature, amount mismatch):* System does not mark the payment successful, and tells the Customer the payment could not be confirmed (details in UC-021).
- *E3a. Payment never completed (timeout `expires_at`):* stock reservation is released (`RELEASED`) and order is cancelled per policy (TBD-17).

**Postconditions**
- Success: Payment status = `SUCCESS`; order status = `CONFIRMED`; stock committed.
- Failure: Payment not successful; order state follows TBD-14/TBD-15.

**Business Rules:** BR-014, BR-015, BR-016

**Notes / TBD:** TBD-13, TBD-14, TBD-15, TBD-17. Relationships: **«extend»** UC-019; **«include»** UC-021.

---

### UC-021: Verify VNPay Callback *(included use case)*

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-021 |
| Use Case Name | Verify VNPay Callback |
| Primary Actor | VNPay (external system) |
| Description | The System verifies the VNPay payment result and applies it exactly once. |
| Priority | Must Have |
| Related Requirements | FR-049, FR-050, FR-051, NFR-012, NFR-015 |
| Trigger | VNPay sends an IPN callback, or the Customer returns from VNPay. |

**Preconditions**
- A payment record exists for the referenced order.

**Main Success Scenario**
1. System receives the VNPay result data.
2. System verifies the data's authenticity according to VNPay's security requirements (HMAC signature kept server-side).
3. System locates the payment/order and checks that the amount matches.
4. System checks that this result (`provider_transaction_ref` / payment status) has not already been processed.
5. System updates the payment status (`SUCCESS` or `FAILED`), stores `provider_transaction_ref`, updates the order state, and commits/releases stock in one transaction.
6. System acknowledges the callback to VNPay.

**Alternative Flows**
- *4a. Duplicate callback:* System makes no further change and acknowledges VNPay (idempotency, FR-051).
- *5a. VNPay reports failure:* System records the payment as `FAILED`.

**Exception Flows**
- *E2a. Invalid signature:* System rejects the data, logs it for investigation, and does not change any payment.
- *E3a. Unknown order/payment reference or amount mismatch:* System rejects and logs; payment is not marked successful.
- *E3b. Result arrives for an order already cancelled/expired:* handling (e.g., refund) is TBD-15/TBD-17.
- *E5b. System error:* CF-4; the callback is not acknowledged so that VNPay can retry.

**Postconditions**
- Success: Payment state updated at most once.

**Business Rules:** BR-015, BR-016

**Notes / TBD:** TBD-15, TBD-17.

---

### UC-022: View Order History

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-022 |
| Use Case Name | View Order History |
| Primary Actor | Customer |
| Description | A Customer views a list of their own orders. |
| Priority | Must Have |
| Related Requirements | FR-040 |
| Trigger | Customer opens "My Orders". |

**Preconditions**
- Customer is authenticated.

**Main Success Scenario**
1. Customer opens "My Orders".
2. System retrieves the Customer's own orders, newest first, paginated.
3. System displays each order's code (`order_code`), date (`created_at`), total (`total_amount`), status, and payment state.
4. Customer may open an order (UC-023).

**Alternative Flows**
- *3a. No orders yet:* System shows a message and a link to the store.

**Exception Flows**
- *E2a.* CF-1 / CF-4.

**Postconditions**
- No data change.

**Business Rules:** BR-004

---

### UC-023: View Order Details and Track Status

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-023 |
| Use Case Name | View Order Details and Track Status |
| Primary Actor | Customer |
| Description | A Customer views the details of their order, the payment state, and its current status along with key milestone timestamps. |
| Priority | Must Have |
| Related Requirements | FR-041, FR-042 |
| Trigger | Customer selects an order. |

**Preconditions**
- Customer is authenticated and owns the order.

**Main Success Scenario**
1. Customer selects an order from the history (UC-022) or from a notification.
2. System retrieves the order.
3. System displays items with price and variant snapshots, applied discount, shipping fee, shipping method, total, delivery address snapshot, payment method, and payment status.
4. System displays the current order status (`PENDING`, `CONFIRMED`, `PROCESSING`, `SHIPPED`, `DELIVERED`, or `CANCELLED`) and milestone timestamps (`created_at`, `confirmed_at`, `shipped_at`, `delivered_at`, `cancelled_at`).

**Alternative Flows**
- *4a. Navigation to related actions:* if eligible, the Customer can cancel the order (UC-024), review purchased products when `DELIVERED` (UC-025), or pay a pending VNPay order (UC-020).
- *4b. Real-time status change while viewing:* the status is updated via realtime notification (Phase 3, UC-028).

**Exception Flows**
- *E2a. Order not found or belongs to another customer:* CF-2 (the response must not reveal that the order exists).

**Postconditions**
- No data change.

**Business Rules:** BR-004, BR-009, BR-017, BR-023

**Notes / TBD:** Transition rules between the 6 statuses are documented in TBD-14. Note that the system tracks current state and milestone timestamps directly on the order rather than maintaining a separate audit log table.

---

### UC-024: Cancel Order

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-024 |
| Use Case Name | Cancel Order |
| Primary Actor | Customer |
| Supporting Actors | VNPay (if a refund is required – TBD-15) |
| Description | A Customer cancels an eligible order; the System releases/restores inventory per the approved policy. |
| Priority | Should Have |
| Related Requirements | FR-045, FR-021, FR-049 |
| Trigger | Customer selects "Cancel Order" on the order details page. |

**Preconditions**
- Customer is authenticated and owns the order.
- The order is in a cancellable state (e.g., `PENDING` or `CONFIRMED` before `PROCESSING` – TBD-14, TBD-15).

**Main Success Scenario**
1. Customer selects "Cancel Order" (UC-023).
2. System checks eligibility (order status, payment state, fulfillment progress).
3. System asks the Customer to confirm the cancellation and optionally enter a `cancellation_reason`.
4. Customer confirms.
5. System cancels the order in a single transaction: updates `status = 'CANCELLED'`, records `cancelled_at` and `cancellation_reason`, releases/restores inventory (`RELEASED`), and releases voucher usage per policy.
6. System handles the payment according to its state (nothing to refund for unpaid orders; `REFUNDED` status/process for paid VNPay orders – TBD-15).
7. System shows the confirmation and triggers a notification (UC-028).

**Alternative Flows**
- *6a. Unpaid VNPay order:* cancellation closes the pending payment (`FAILED`); a late VNPay result is handled by UC-021 (E3b).
- *6b. Paid VNPay order:* refund per policy (`REFUNDED` status in `payments` – TBD-15).
- *6c. COD order not yet collected:* no money handling.

**Exception Flows**
- *E2a. Order not eligible (e.g., already `SHIPPED` or `DELIVERED`):* System rejects and explains.
- *E2b. Admin changed the status concurrently:* System reloads the order and informs the Customer.
- *E5a. Failure during cancellation:* CF-4; the order remains unchanged.
- *E6a. Refund fails:* behavior TBD-15.

**Postconditions**
- Success: Order `CANCELLED`; inventory restored according to TBD-13/TBD-15.
- Failure: Order unchanged.

**Business Rules:** BR-023, BR-024, BR-007

**Notes / TBD:** TBD-13, TBD-14, TBD-15.

---

## 4.7 Product Reviews and Ratings

### UC-025: Submit Product Review

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-025 |
| Use Case Name | Submit Product Review |
| Primary Actor | Customer |
| Description | An eligible Customer submits a star rating and written comment for a purchased product. |
| Priority | Must Have |
| Related Requirements | FR-053, FR-054, FR-058 |
| Trigger | Customer selects "Write a review" on a delivered order or product page. |

**Preconditions**
- Customer is authenticated.
- Customer purchased the product in an order with `status = 'DELIVERED'` and has not yet reviewed that product.

**Main Success Scenario**
1. Customer selects "Write a review" for a purchased product.
2. System checks the review eligibility (BR-019: delivered `order_item` owned by user, no existing review for `(user_id, product_id)`).
3. System displays the review form.
4. Customer selects a rating from 1 to 5 stars and writes a comment.
5. System validates the rating range (1–5) and the comment rules (CF-3).
6. System saves the review (`status = 'VISIBLE'`) linked to `order_item_id` and updates the product's rating summary.
7. System confirms and displays the review.

**Alternative Flows**
- *2a. Customer already reviewed the product:* System blocks duplicate submission (enforced by unique constraint on `(user_id, product_id)`).

**Exception Flows**
- *E2a. Not eligible (no `DELIVERED` purchase or already reviewed):* System rejects and explains.
- *E5a. Rating outside 1–5 or comment invalid:* CF-3.
- *E6a. System error:* CF-4; review is not saved.

**Postconditions**
- Success: Review stored; the rating summary reflects it.
- Failure: No review stored.

**Business Rules:** BR-018, BR-019, BR-020

**Notes / TBD:** TBD-18 (edit/delete review rules, reviewer name display format). Phase 2.

---

## 4.8 AI Product Recommendation

### UC-026: View Product Recommendations

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-026 |
| Use Case Name | View Product Recommendations |
| Primary Actor | Customer |
| Supporting Actors | AI Recommendation Service |
| Description | A Customer sees AI-based product recommendations on the storefront, with a fallback if the AI service cannot respond. |
| Priority | Must Have (fallback: Should Have) |
| Related Requirements | FR-059, FR-060, FR-061, FR-062 |
| Trigger | Customer opens a page that contains a recommendation section. |

**Preconditions**
- None technically; whether unauthenticated Customers also see them is TBD-19.

**Main Success Scenario**
1. Customer opens a page with a recommendation section.
2. System requests recommendations from the AI service through the defined API contract.
3. AI service returns recommended product IDs.
4. System filters out products that are not `ACTIVE` or soft-deleted (BR-022) and loads the product data.
5. System displays the recommended products.

**Alternative Flows**
- *3a. AI service unavailable, times out, or returns nothing usable:* System displays a fallback list (such as popular or newest active products) instead (FR-061).
- *4a. After filtering too few products remain:* System completes the list with fallback products (TBD-19).

**Exception Flows**
- *E3b. The fallback also fails:* System hides the recommendation section; the rest of the page works (NFR-017).

**Postconditions**
- No data change on the Customer side.

**Business Rules:** BR-022

**Notes / TBD:** TBD-19. Phase 2.

---

## 4.9 Communication and Notifications

### UC-027: Chat with Admin

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-027 |
| Use Case Name | Chat with Admin |
| Primary Actor | Customer |
| Description | A Customer starts or continues a real-time conversation with the store Admin (backed by MySQL persistence and WebSockets). |
| Priority | Must Have |
| Related Requirements | FR-063, FR-064, FR-065, FR-066, FR-068, FR-069 |
| Trigger | Customer opens the chat. |

**Preconditions**
- Customer is authenticated.

**Main Success Scenario**
1. Customer opens the chat.
2. System loads the Customer's existing `OPEN` conversation and message history, or creates a new conversation.
3. System establishes the real-time WebSocket connection.
4. Customer types and sends a message.
5. System validates and persists the message to `messages`, then delivers it to the Admin in real time if connected.
6. Admin replies (UC-043); System delivers the reply to the Customer in real time.
7. Steps 4–6 repeat.

**Alternative Flows**
- *5a. Admin is offline:* The message is stored; the Admin sees it later and the Customer receives the reply when connected (notification, UC-028).
- *3a. Customer reconnects after a disconnection or refresh:* System reloads the persisted history, so no persisted message is lost (FR-065).
- *6a. New message while the Customer is not viewing the conversation:* System shows an unread notification (`is_read = false`, FR-069).

**Exception Flows**
- *E3a. Real-time connection fails:* System shows a "disconnected" state and retries; unsent messages are not shown as sent.
- *E5a. Empty or invalid message (e.g., too long):* CF-3 (limits TBD-20).
- *E2a. Request for another customer's conversation:* CF-2 (BR-021).

**Postconditions**
- Success: Messages persisted in the conversation.

**Business Rules:** BR-021

**Notes / TBD:** TBD-20. Phase 3.

---

### UC-028: Receive Notifications

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-028 |
| Use Case Name | Receive Notifications |
| Primary Actor | Customer, Admin |
| Supporting Actors | Email Service |
| Description | The System delivers email and real-time in-app notifications to users when relevant events occur. |
| Priority | Should Have |
| Related Requirements | FR-070, FR-071, FR-072, FR-069 |
| Trigger | A notifiable event occurs. |

**Preconditions**
- The event concerns the recipient.

**Main Success Scenario**
1. A notifiable event occurs: account email (verification/recovery), order confirmation, payment result, order-status change, new chat message.
2. System determines the recipient and the channel (email and/or in-app notification record in `notifications`).
3. System sends the email asynchronously and/or persists and pushes a real-time notification over WebSocket.
4. Recipient sees the notification (badge/toast) and/or reads the email.

**Alternative Flows**
- *3a. Recipient is offline:* the notification is stored in `notifications` (`is_read = false`) and seen on the next visit (UC-029).
- *3b. Admin notifications:* FR-072 says "Customer and/or Admin"; which events notify the Admin is TBD-21.

**Exception Flows**
- *E3a. Email Service unavailable:* System logs the failure and does **not** block or roll back the original business operation (NFR-017); retry is TBD-21.
- *E3b. Real-time delivery fails:* silently ignored for the core operation; the data remains available in `notifications`.

**Postconditions**
- Success: Notification sent/persisted.

**Business Rules:** BR-001

**Notes / TBD:** TBD-21.

---

### UC-029: View Notifications

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-029 |
| Use Case Name | View Notifications |
| Primary Actor | Customer, Admin |
| Description | A Customer views their notifications; the Admin views system notifications. |
| Priority | Should Have |
| Related Requirements | FR-073 |
| Trigger | User opens the notification list. |

**Preconditions**
- User is authenticated.

**Main Success Scenario**
1. User opens the notification list.
2. System retrieves the user's notifications (`notifications`), newest first, paginated.
3. System displays title, content, read state (`is_read`), and timestamp.
4. User selects a notification; System marks it as read (`is_read = true`, `read_at`) and navigates to the referenced entity (`reference_type` / `reference_id`, e.g., order or conversation).

**Alternative Flows**
- *3a. No notifications:* System shows an empty-state message.
- *4a. Mark all as read:* behavior TBD-21.

**Exception Flows**
- *E2a.* CF-1 / CF-4.

**Postconditions**
- Success: Selected notification marked as read.

**Business Rules:** –

**Notes / TBD:** TBD-21.

---

# 4.10 Admin Use Cases

### UC-030: Admin Log In

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-030 |
| Use Case Name | Admin Log In |
| Primary Actor | Admin |
| Description | The Admin signs in to access the administrative area. |
| Priority | Must Have |
| Related Requirements | FR-002, FR-007, NFR-005, NFR-007 |
| Trigger | Admin opens the admin login page. |

**Preconditions**
- An active Admin account exists (`role = 'ADMIN'`, `status = 'ACTIVE'`).

**Main Success Scenario**
1. Admin opens the administrative login page.
2. Admin enters credentials and submits.
3. System validates the input (CF-3) and verifies the credentials.
4. System verifies that the account has the `ADMIN` role and `ACTIVE` status.
5. System establishes the authenticated session and displays the admin area (dashboard).

**Alternative Flows**
- *5a. Session renewal:* same as UC-002 (6a).

**Exception Flows**
- *E3a. Invalid credentials / too many attempts:* same as UC-002 (E4a, E4c).
- *E4a. Valid account without the Admin role:* System denies access to the admin area (CF-2).

**Postconditions**
- Success: Admin authenticated. Logout: UC-004.

**Business Rules:** BR-001, BR-002

**Notes / TBD:** TBD-22.

---

### UC-031: View Dashboard and Statistics

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-031 |
| Use Case Name | View Dashboard and Statistics |
| Primary Actor | Admin |
| Description | The Admin views key operational information. |
| Priority | Should Have |
| Related Requirements | FR-074, FR-075 |
| Trigger | Admin opens the dashboard. |

**Preconditions**
- Admin is authenticated.

**Main Success Scenario**
1. Admin opens the dashboard.
2. System aggregates order counts, sales summaries, customer counts, product counts, and order-status summaries.
3. System displays the figures.

**Alternative Flows**
- *3a. Admin selects a date range and/or status:* System recalculates and displays the filtered summaries (FR-075).
- *3b. No data in the range:* System displays zero values.

**Exception Flows**
- *E2a. Invalid date range (start after end):* CF-3.
- *E2b. System error:* CF-4.

**Postconditions**
- No data change.

**Business Rules:** BR-023

**Notes / TBD:** TBD-23. Phase 2.

---

### UC-032: Manage Products

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-032 |
| Use Case Name | Manage Products |
| Primary Actor | Admin |
| Description | The Admin creates, views, updates, and deactivates/soft-deletes products. |
| Priority | Must Have |
| Related Requirements | FR-014 |
| Trigger | Admin opens product management. |

**Preconditions**
- Admin is authenticated (CF-1, CF-2).

**Main Success Scenario** *(create a product)*
1. Admin opens the product list (searchable, paginated).
2. Admin selects "Create product".
3. Admin enters product information (`name`, `slug`, `description`, `brand_id`, `category_id`, `base_price`, `status` – default `DRAFT`).
4. System validates the input (CF-3), ensuring `slug` uniqueness and valid brand/category IDs.
5. System saves the product.
6. System displays the product and offers to add variants (UC-033) and images (UC-036).

**Alternative Flows**
- *2a. Update a product:* Admin selects a product, edits, and saves; System validates and saves. Existing orders keep their price snapshots (BR-009).
- *2b. Deactivate / Soft-delete a product:* Admin sets `status = 'INACTIVE'` (or soft-deletes via `deleted_at`) and confirms. System hides it from the storefront and recommendations. Deactivated products in carts are flagged by UC-015.
- *2c. Publish / Reactivate a product:* Admin sets `status = 'ACTIVE'`.
- *6a. Add images:* **«extend»** by UC-036.

**Exception Flows**
- *E4a. Validation failure (e.g., missing name, duplicate slug, negative price, unknown brand/category):* CF-3.
- *E5a. System error:* CF-4.

**Postconditions**
- Success: Product data saved. Products are **deactivated/soft-deleted, not physically deleted** (FR-014).

**Business Rules:** BR-001, BR-008, BR-009

**Notes / TBD:** TBD-24.

---

### UC-033: Manage Product Variants

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-033 |
| Use Case Name | Manage Product Variants |
| Primary Actor | Admin |
| Description | The Admin creates, updates, and deactivates variants (combinations of shoe size, color, SKU, and optional price override) of a product. |
| Priority | Must Have |
| Related Requirements | FR-014, FR-018 |
| Trigger | Admin opens the variants of a product. |

**Preconditions**
- The product exists; Admin is authenticated.

**Main Success Scenario**
1. Admin opens a product's variant list.
2. Admin selects "Add variant" and selects a standardized **shoe size (`size_id`)** and **color (`color_id`)**, enters a unique **SKU (`sku`)**, optional `price_override`, and initial stock quantity.
3. System validates the input (SKU uniqueness, valid size/color IDs, non-negative price/stock).
4. System saves the variant (`is_active = true`) and initializes its `inventories` record.
5. System displays the updated variant list.

**Alternative Flows**
- *2a. Update a variant:* changes variant data (`price_override`, `is_active`, etc.); stock quantity changes must go through UC-037 for audit traceability.
- *2b. Deactivate a variant:* sets `is_active = false`; System hides it from purchase; carts holding it are flagged by UC-015.

**Exception Flows**
- *E3a. Duplicate SKU or duplicate (product, size, color) combination:* System rejects (CF-3).
- *E3b. Validation failure:* CF-3.

**Postconditions**
- Success: Variant and initial inventory saved; sellable only when active and available stock > 0.

**Business Rules:** BR-005, BR-006

**Notes / TBD:** Admin manages master `colors` (name, `hex_code`) and `sizes` (name, `display_order`) as part of catalog configuration (TBD-24).

---

### UC-034: Manage Categories

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-034 |
| Use Case Name | Manage Categories |
| Primary Actor | Admin |
| Description | The Admin creates, views, updates, and deletes/deactivates hierarchical product categories. |
| Priority | Must Have |
| Related Requirements | FR-015 |
| Trigger | Admin opens category management. |

**Preconditions**
- Admin is authenticated.

**Main Success Scenario** *(create)*
1. Admin opens the category list.
2. Admin selects "Create category" and enters `name`, `slug`, optional `parent_id`, and `description`.
3. System validates the input (CF-3, `slug` unique, valid `parent_id`).
4. System saves the category (`is_active = true`) and displays the list.

**Alternative Flows**
- *2a. Update:* Admin edits and saves.
- *2b. Delete a category with no products or subcategories:* System deletes it after confirmation.
- *2c. Delete a category used by products:* System blocks deletion (referential integrity) and offers deactivation (`is_active = false`) instead.

**Exception Flows**
- *E3a. Duplicate slug or validation failure:* CF-3.
- *E4a. System error:* CF-4.

**Postconditions**
- Success: Category data updated.

**Business Rules:** BR-001

**Notes / TBD:** TBD-24.

---

### UC-035: Manage Brands

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-035 |
| Use Case Name | Manage Brands |
| Primary Actor | Admin |
| Description | The Admin creates, views, updates, and deletes product brands. |
| Priority | Must Have |
| Related Requirements | FR-016 |
| Trigger | Admin opens brand management. |

**Preconditions**
- Admin is authenticated.

**Main Success Scenario** *(create)*
1. Admin opens the brand list.
2. Admin selects "Create brand" and enters unique `name` and optional `description`.
3. System validates the input (CF-3, name unique).
4. System saves the brand and displays the list.

**Alternative Flows**
- *2a. Update:* edit and save.
- *2b. Delete a brand not used by any product:* deleted after confirmation.
- *2c. Delete a brand used by products:* blocked due to foreign key constraint.

**Exception Flows**
- *E3a.* CF-3. *E4a.* CF-4.

**Postconditions**
- Success: Brand data updated.

**Business Rules:** BR-001

---

### UC-036: Upload Product Images

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-036 |
| Use Case Name | Upload Product Images |
| Primary Actor | Admin |
| Supporting Actors | Cloudinary |
| Description | The Admin uploads images to Cloudinary and associates their URLs and public IDs with a product. |
| Priority | Must Have |
| Related Requirements | FR-017, NFR-009 |
| Trigger | Admin selects "Add images" while managing a product (extends UC-032). |

**Preconditions**
- The product exists; Admin is authenticated.

**Main Success Scenario**
1. Admin selects one or more image files.
2. System validates file type and size against configured limits.
3. System uploads the files to Cloudinary and receives `image_url` and `public_id`.
4. System stores the image metadata in `product_images` (`image_url`, `public_id`, `is_primary`, `display_order`).
5. System displays the images on the product form.

**Alternative Flows**
- *1a. Remove an image:* System deletes the file from Cloudinary using `public_id` and removes the database record.
- *1b. Reorder / set primary image:* System updates `display_order` and `is_primary`.

**Exception Flows**
- *E2a. Invalid type or file too large:* System rejects the file and states the limits.
- *E3a. Cloudinary unavailable or upload fails:* System reports the failure; no image reference is stored (NFR-017).

**Postconditions**
- Success: Images uploaded to Cloudinary and associated with the product.

**Notes / TBD:** TBD-25. Relationship: **«extend»** UC-032.

---

### UC-037: Manage Inventory

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-037 |
| Use Case Name | Manage Inventory |
| Primary Actor | Admin |
| Description | The Admin views physical, reserved, and available stock per product variant and adjusts or imports stock, with traceable audit records in `inventory_transactions`. |
| Priority | Must Have |
| Related Requirements | FR-018, FR-019, FR-022, FR-081 |
| Trigger | Admin opens inventory management or a variant's stock. |

**Preconditions**
- Admin is authenticated; the variant exists.

**Main Success Scenario**
1. Admin opens the inventory list (by product/variant).
2. System displays `quantity_on_hand` (physical), `quantity_reserved` (held), and `available_quantity` (`on_hand - reserved`) for each variant.
3. Admin selects a variant and enters a stock adjustment (`ADJUSTMENT`) and a `reason`.
4. System validates that `quantity_on_hand >= 0` and `quantity_on_hand >= quantity_reserved` (CF-3).
5. System updates `inventories` safely under concurrent access and inserts an audit log in `inventory_transactions` (`created_by`, `quantity_change`, `reason`).
6. System shows the updated quantities.

**Alternative Flows**
- *1a. Admin searches/filters the list by product name or SKU.*
- *3a. Admin views the `inventory_transactions` history of a variant.*
- *3b. Import stock (FR-081):* Admin selects "Import stock" (`STOCK_IN`) and enters quantities to add for one or more variants with a `reference_code` (method and format TBD-32). System validates positive quantities, increments `quantity_on_hand`, and records `STOCK_IN` transactions.

**Exception Flows**
- *E4a. Resulting physical stock would be negative or less than `quantity_reserved`:* System rejects (BR-007).
- *E4b. Invalid import data:* System rejects invalid rows and reports errors; no partial silent changes.
- *E5a. Concurrent change:* System detects conflict via locking/versioning and asks Admin to review current quantities.
- *E5b. System error:* CF-4.

**Postconditions**
- Success: Stock updated and an `inventory_transactions` audit record exists.

**Business Rules:** BR-006, BR-007

**Notes / TBD:** TBD-26, TBD-32.

---

### UC-038: View and Search Orders

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-038 |
| Use Case Name | View and Search Orders |
| Primary Actor | Admin |
| Description | The Admin searches, filters, and views all customer orders. |
| Priority | Must Have |
| Related Requirements | FR-043 |
| Trigger | Admin opens order management. |

**Preconditions**
- Admin is authenticated.

**Main Success Scenario**
1. Admin opens the order list.
2. System displays the orders, newest first, paginated.
3. Admin enters search/filter criteria (`order_code`, customer, `status`, date).
4. System displays the matching orders.
5. Admin opens an order.
6. System displays the full order (customer, delivery address snapshot, items with price/SKU snapshots, applied vouchers, totals, payment method/state, current status, and milestone timestamps).

**Alternative Flows**
- *4a. No orders match:* System shows "no results".
- *6a.* From the order the Admin proceeds to UC-039 or UC-040.

**Exception Flows**
- *E5a. Order not found:* System shows an error message.

**Postconditions**
- No data change.

**Business Rules:** BR-023

**Notes / TBD:** TBD-27.

---

### UC-039: Update Order Status

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-039 |
| Use Case Name | Update Order Status |
| Primary Actor | Admin |
| Description | The Admin moves an order across the 6 defined statuses (`PENDING`, `CONFIRMED`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`) according to permitted transitions. |
| Priority | Must Have |
| Related Requirements | FR-044, FR-045, FR-021 |
| Trigger | Admin selects "Update status" on an order. |

**Preconditions**
- Admin is authenticated; the order exists.

**Main Success Scenario**
1. Admin opens the order (UC-038).
2. System shows the statuses permitted as next steps from the current status.
3. Admin selects a new status (e.g., `CONFIRMED`, `PROCESSING`, `SHIPPED`, or `DELIVERED`).
4. System validates that the transition is permitted.
5. System updates `orders.status` and sets the corresponding milestone timestamp (`confirmed_at`, `shipped_at`, or `delivered_at`). If COD reaches `DELIVERED`, stock reservations are committed (`COMMITTED`).
6. System triggers the notification to the Customer (UC-028).

**Alternative Flows**
- *3a. Admin cancels the order (`CANCELLED`):* Admin selects `CANCELLED` and enters `cancellation_reason`. System sets `cancelled_at`, releases reserved inventory (`RELEASED`), and handles payment refund/void rules (same as UC-024, TBD-15).

**Exception Flows**
- *E4a. Transition not permitted:* System rejects and shows allowed options (BR-023).
- *E4b. Order changed concurrently:* System reloads and informs the Admin.
- *E4c. Status requires a payment condition (e.g., VNPay not `SUCCESS`):* rule is TBD-14.
- *E5a. System error:* CF-4.

**Postconditions**
- Success: Order status and milestone timestamp updated.

**Business Rules:** BR-023, BR-024

**Notes / TBD:** TBD-14, TBD-15.

---

### UC-040: Record COD Collection Status

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-040 |
| Use Case Name | Record COD Collection Status |
| Primary Actor | Admin |
| Description | The Admin records whether the cash for a COD order has been collected. |
| Priority | Must Have |
| Related Requirements | FR-047, FR-049, FR-052 |
| Trigger | Admin updates the collection state of a COD order. |

**Preconditions**
- Admin is authenticated; the order uses `COD`.

**Main Success Scenario**
1. Admin opens a COD order.
2. System shows its current payment state (`PENDING_COLLECTION` initially).
3. Admin marks the COD payment as `COLLECTED`.
4. System validates that the transition is allowed.
5. System updates `payments.status = 'COLLECTED'` and records `collected_at`.

**Alternative Flows**
- *3a. Delivery failed or goods refused:* marks payment `FAILED` (`failed_at`); order cancellation/restock follows TBD-16.

**Exception Flows**
- *E1a. Order is not a COD order:* System rejects the action.
- *E4a. Transition not allowed:* System rejects.
- *E5a.* CF-4.

**Postconditions**
- Success: COD collection state recorded; kept separate from online payment confirmation.

**Business Rules:** BR-014, BR-017

**Notes / TBD:** TBD-16.

---

### UC-041: Manage Vouchers

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-041 |
| Use Case Name | Manage Vouchers |
| Primary Actor | Admin |
| Description | The Admin creates, views, updates, activates, and deactivates vouchers and their conditions. |
| Priority | Must Have |
| Related Requirements | FR-033, FR-034, FR-037 |
| Trigger | Admin opens voucher management. |

**Preconditions**
- Admin is authenticated.

**Main Success Scenario** *(create)*
1. Admin opens the voucher list.
2. Admin selects "Create voucher".
3. Admin enters voucher details: unique `code`, `description`, `start_at`, `end_at`, `discount_type` (`PERCENTAGE` or `FIXED_AMOUNT`), `discount_value`, `minimum_order_value`, `maximum_discount`, and `usage_limit`.
4. System validates the input (CF-3).
5. System saves the voucher (`is_active = true`, `used_count = 0`) and displays it in the list.

**Alternative Flows**
- *2a. Update a voucher:* restrictions for vouchers already redeemed are TBD-11.
- *2b. Activate/deactivate:* toggles `is_active`; deactivated vouchers can no longer be applied; orders already placed are unaffected.
- *2c. View redemption usage:* Admin sees `used_count` versus `usage_limit` and `voucher_usages` history.

**Exception Flows**
- *E4a. Duplicate code:* CF-3.
- *E4b. Invalid values (end before start, percentage out of range, negative values):* CF-3.
- *E5a.* CF-4.

**Postconditions**
- Success: Voucher saved with its rules.

**Business Rules:** BR-011, BR-012, BR-013

**Notes / TBD:** TBD-11. Phase 2.

---

### UC-042: Moderate Reviews

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-042 |
| Use Case Name | Moderate Reviews |
| Primary Actor | Admin |
| Description | The Admin views reviews and hides or deletes spam or policy-violating reviews. |
| Priority | Must Have |
| Related Requirements | FR-057 |
| Trigger | Admin opens review management. |

**Preconditions**
- Admin is authenticated.

**Main Success Scenario**
1. Admin opens the review list (searchable by product/rating).
2. System displays the reviews with rating, comment, reviewer, product, date, and visibility `status`.
3. Admin selects a review and chooses "Hide" (or "Delete" for spam – see 3c).
4. System marks `reviews.status = 'HIDDEN'` and removes it from public display.
5. System updates the product's rating summary according to policy.

**Alternative Flows**
- *3a. Admin restores a hidden review:* System sets `status = 'VISIBLE'`.
- *3c. Admin deletes a spam review:* after confirmation, System removes the review record and updates the rating summary.

**Exception Flows**
- *E3a. Review no longer exists or was already moderated:* System refreshes the list.
- *E5a.* CF-4.

**Postconditions**
- Success: Visibility changed or spam deleted.

**Business Rules:** BR-020

**Notes / TBD:** TBD-18. Phase 2.

---

### UC-043: Respond to Customer Chat

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-043 |
| Use Case Name | Respond to Customer Chat |
| Primary Actor | Admin |
| Description | The Admin views customer conversations and replies in real time. |
| Priority | Must Have |
| Related Requirements | FR-064, FR-065, FR-066, FR-067, FR-068, FR-069 |
| Trigger | Admin opens the chat inbox or is notified of a new message. |

**Preconditions**
- Admin is authenticated.

**Main Success Scenario**
1. Admin opens the chat inbox.
2. System lists conversations (`OPEN` / `CLOSED`) with unread message counts (`is_read = false`).
3. Admin opens a conversation.
4. System loads the persisted message history from MySQL and marks customer messages as read (`is_read = true`).
5. Admin types and sends a reply.
6. System validates, saves the message to `messages`, and delivers it to the Customer in real time via WebSocket if connected.

**Alternative Flows**
- *6a. Customer is offline:* message is stored and delivered or notified later (UC-028).
- *2a. New message arrives while the inbox is open:* System shows it live and updates the unread indicator.

**Exception Flows**
- *E5a. Connection lost:* System shows a disconnected state and retries; history is reloaded on reconnect.
- *E5b. Invalid/empty message:* CF-3.

**Postconditions**
- Success: Reply persisted in the conversation.

**Business Rules:** BR-021

**Notes / TBD:** TBD-20. Phase 3.

---

### UC-044: Manage Customer Accounts

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-044 |
| Use Case Name | Manage Customer Accounts |
| Primary Actor | Admin |
| Description | The Admin views the list of registered customers and activates (`ACTIVE`) or locks (`LOCKED`) customer accounts. |
| Priority | Should Have |
| Related Requirements | FR-077, FR-078, FR-074 |
| Trigger | Admin opens customer management. |

**Preconditions**
- Admin is authenticated (CF-1, CF-2).

**Main Success Scenario**
1. Admin opens the customer list.
2. System displays registered customers (`role = 'CUSTOMER'`), paginated, with basic information (`email`, `full_name`, `phone`, `status`, `email_verified_at`).
3. Admin searches or filters the list.
4. Admin selects a customer to view their details.
5. Admin selects "Lock account".
6. System asks for confirmation.
7. Admin confirms.
8. System sets `users.status = 'LOCKED'` and shows the new status. From now on the customer cannot sign in (BR-025).

**Alternative Flows**
- *5a. Unlock / Activate:* for a locked account, Admin selects "Activate account"; System sets `users.status = 'ACTIVE'`.
- *3a. No customer matches:* System shows "no results".
- *6a. Admin cancels the confirmation:* no change.

**Exception Flows**
- *E3a. System error:* CF-4.
- *E8a. Account already in the requested state:* System reloads the current status.
- *E8b. Target is an Admin account (including the Admin's own account):* **(Proposed)** System rejects, so the store cannot lock out all administrators. Confirm in TBD-29.

**Postconditions**
- Success: Account status (`ACTIVE` / `LOCKED`) updated.
- Failure: Status unchanged.

**Business Rules:** BR-025, BR-002

**Notes / TBD:** TBD-29.

---

### UC-045: Manage User Permissions

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-045 |
| Use Case Name | Manage User Permissions |
| Primary Actor | Admin |
| Description | The Admin manages the role assignment of user accounts within the existing `CUSTOMER` / `ADMIN` role model. |
| Priority | Could Have |
| Related Requirements | FR-079, NFR-007 |
| Trigger | Admin selects "Manage permissions" for a user. |

**Preconditions**
- Admin is authenticated.

**Main Success Scenario**
1. Admin opens a user's details (UC-044).
2. Admin selects "Manage permissions".
3. System shows the user's current role (`role_id`: `CUSTOMER` or `ADMIN`).
4. Admin updates the role assignment and saves.
5. System validates the change, updates `users.role_id`, and shows the updated role.

**Alternative Flows**
- *4a. Admin cancels:* no change.

**Exception Flows**
- *E5a. Change would remove the last Admin or assign a non-existent role:* System rejects.
- *E5b. Admin lacks permission or target not found:* CF-2.
- *E5c. System error:* CF-4.

**Postconditions**
- Success: Role updated; applies on the user's next authorization check.

**Business Rules:** BR-002

**Notes / TBD:** TBD-29.

---

### UC-046: Select Shipping Method *(included use case)*

**Basic Information**

| Attribute | Description |
|---|---|
| Use Case ID | UC-046 |
| Use Case Name | Select Shipping Method |
| Primary Actor | Customer |
| Description | During checkout the Customer chooses one of the active shipping methods (`STANDARD`, `EXPRESS`, `SAME_DAY`) offered for the order. |
| Priority | Should Have |
| Related Requirements | FR-080, FR-030 |
| Trigger | Included by UC-016 after the delivery address is selected. |

**Preconditions**
- Customer is in checkout (UC-016) with a delivery address.

**Main Success Scenario**
1. System displays the active shipping methods (`shipping_methods.is_active = true`) available for the delivery address and order.
2. Customer selects a shipping method.
3. System records the selection (`shipping_method_id` and snapshot name) and uses it as input to the shipping-fee calculation (UC-017).

**Alternative Flows**
- *1a. Only one method is available:* System preselects it and the step needs no action.
- *2a. Customer changes the method:* System recalculates the fee and totals.

**Exception Flows**
- *E1a. No shipping method is available for the address:* System informs the Customer and blocks placing the order (TBD-31).
- *E2a. Invalid or inactive method submitted:* CF-3; the server ignores the client value and keeps a valid method.

**Postconditions**
- Success: A shipping method is selected for the checkout and snapshotted in `orders` (FR-038).

**Business Rules:** BR-010

**Notes / TBD:** TBD-31.

---

## 4.11 Future (Not Specified in Detail)

### UC-F01: Search Products by Image

| Attribute | Description |
|---|---|
| Use Case ID | UC-F01 |
| Primary Actor | Customer |
| Description | Search products by an uploaded image (image embeddings / similarity search). |
| Priority | **Future** |
| Related Requirements | FR-076 |
| Phase | 4 |

Not part of the initial release. No flows are specified until the feature is approved.

---

# 5. USE CASE RELATIONSHIPS

## 5.1 Relationship Summary

| Base Use Case | Relationship | Related Use Case | Explanation |
|---|---|---|---|
| UC-012 Add Item to Cart | «include» | UC-015 Validate Cart Items | Stock/status validation is always required when adding. |
| UC-014 Update or Remove Cart Item | «include» | UC-015 Validate Cart Items | Updating quantity/variant always requires validation. |
| UC-016 Checkout | «include» | UC-015 Validate Cart Items | The cart must be revalidated before checkout (FR-027). |
| UC-016 Checkout | «include» | UC-017 Calculate Shipping Fee | Shipping fee is always part of the checkout total. |
| UC-019 Place Order | «include» | UC-015 Validate Cart Items | Final revalidation before the order is created. |
| UC-019 Place Order | «include» | UC-017 Calculate Shipping Fee | Totals are recomputed on the server at order time. |
| UC-016 Checkout | «include» | UC-046 Select Shipping Method | The Customer picks the shipping method as part of checkout (skipped when only one method exists). |
| UC-018 Apply Voucher | «extend» | UC-016 Checkout | Vouchers are optional; one or more can be applied if the Customer chooses to. |
| UC-020 Pay Order via VNPay | «extend» | UC-019 Place Order | Only occurs when the Customer chooses VNPay (condition); COD is the default path inside UC-019. |
| UC-020 Pay Order via VNPay | «include» | UC-021 Verify VNPay Callback | Payment is never complete without server-side verification (FR-050). |
| UC-010 Filter and Sort Products | «extend» | UC-008 Browse Products, UC-009 Search Products | Optional refinement of a list or search. |
| UC-036 Upload Product Images | «extend» | UC-032 Manage Products | Optional step while managing a product. |

---

# 6. BUSINESS WORKFLOWS COVERAGE

| # | Workflow | Use Cases | Main Alternative / Exception Scenarios Covered |
|---|---|---|---|
| 1 | Registration and authentication | UC-001 – UC-005, UC-030 | Duplicate email, email verification (`email_verified_at`), locked account (`LOCKED`), Google OAuth |
| 2 | Variant (size & color) selection | UC-011, UC-012, UC-033 | No size/color selected, out-of-stock variant, deactivated variant |
| 3 | Add to cart | UC-012 – UC-015 | Customer not logged in redirected to login, merged lines, quantity exceeds available stock |
| 4 | Stock validation / overselling prevention | UC-015, UC-019, UC-037 | Insufficient stock, concurrent purchase, concurrent admin adjustment, audit trail (`inventory_transactions`) |
| 5 | Checkout and server-side totals | UC-016, UC-019 | Price/stock changed, client price ignored, 2-tier address snapshot, recalculated totals |
| 6 | Shipping fee | UC-017 | No applicable rule; formula **TBD-09** |
| 7 | Multi-voucher validation & redemption | UC-018, UC-041, UC-019 | Expired, minimum not met, stacking conflicts (**TBD-11**), limit reached under concurrency |
| 8 | Order creation and status transitions | UC-019, UC-038, UC-039 | Atomic creation, duplicate submission, 6 finalized statuses with milestone timestamps |
| 9 | VNPay payment and callback verification | UC-020, UC-021 | Customer cancels, VNPay down, invalid signature, amount mismatch, duplicate callback (`provider_transaction_ref`) |
| 10 | COD processing and collection | UC-019, UC-040 | COD not permitted, `PENDING_COLLECTION` $\rightarrow$ `COLLECTED`, delivery refused |
| 11 | Cancellation and inventory restoration | UC-024, UC-039 | Ineligible order, concurrent status change, refund (`REFUNDED`), stock release (`RELEASED`) |
| 12 | Review eligibility | UC-025, UC-042 | Requires `DELIVERED` order item, unique `(user_id, product_id)`, moderation (`VISIBLE`/`HIDDEN`) |
| 13 | AI recommendation and fallback | UC-026 | AI timeout/empty, invisible products filtered, fallback fails |
| 14 | Real-time Customer–Admin chat | UC-027, UC-043 | MySQL persistence + WebSocket delivery, unread state (`is_read`), offline recipient |

---

# 7. REQUIREMENT TRACEABILITY MATRIX

*(All FR-001 through FR-081 traceability mappings remain identical to v0.2 and are fully aligned with ERD v0.3.)*

---

# 8. SCOPE, PHASES, AND GAP ANALYSIS

*(Section 8.1 – 8.3 remain aligned with SRS v0.3 and ERD v0.3.)*

---

# 9. TBD REGISTER

| ID | Open Decision | Affects |
|---|---|---|
| TBD-01 | Registration fields; mandatory email verification before login; verification token expiry | UC-001 |
| TBD-02 | Token lifetimes, refresh rotation, revocation, failed-login limits | UC-002, 004, 030 |
| TBD-03 | Google account-linking rules | UC-003 |
| TBD-04 | Recovery link vs OTP, expiry, request limits, session revocation after reset | UC-005 |
| TBD-05 | Editable profile fields; email change re-verification rules | UC-006 |
| TBD-06 | Maximum addresses per user, default-address deletion fallback, auto-default on first address | UC-007 |
| TBD-07 | Fields and matching behavior for text search | UC-009 |
| TBD-08 | Cart rules: max quantity, merging same variant, guest cart, quantity 0 | UC-012, 014 |
| TBD-09 | **Shipping-fee formula**, province/ward zones, thresholds, configuration, behavior when no rule | UC-016, 017 |
| TBD-10 | Conditions under which COD is allowed | UC-016, 019 |
| TBD-11 | **Multi-voucher stacking rules** (compatible voucher types, discount calculation order), per-customer limits, editing redeemed vouchers | UC-018, 041 |
| TBD-12 | Voucher release behavior when an order is cancelled or payment fails | UC-018, 019, 024 |
| TBD-13 | **Inventory reservation timeout (`expires_at`)** for VNPay orders | UC-019, 020, 024 |
| TBD-14 | **Allowed transition matrix across the 6 order statuses** (`PENDING`, `CONFIRMED`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`) and payment prerequisites | UC-019, 023, 039 |
| TBD-15 | **Cancellation eligibility, refund workflow, and stock restoration rules** | UC-024, 039 |
| TBD-16 | COD collection transitions and failed-delivery handling | UC-040 |
| TBD-17 | VNPay pending timeout, retry policy, behavior when VNPay is unavailable, late callbacks | UC-020, 021 |
| TBD-18 | Review edit/delete policy, moderation audit, reviewer name display format | UC-011, 025, 042 |
| TBD-19 | AI algorithm, inputs, training/update, evaluation, items shown, pages, access before login, fallback type | UC-026 |
| TBD-20 | Chat conversation lifecycle (reopening `CLOSED` vs creating new), message length limits, attachments | UC-027, 043 |
| TBD-21 | Notification events/recipients (esp. Admin), email provider, preferences, retry, mark-all-as-read | UC-028, 029 |
| TBD-22 | Admin account provisioning and login method | UC-030 |
| TBD-23 | Dashboard KPI definitions (which statuses count as sales, time zone) | UC-031 |
| TBD-24 | Product/variant/category/brand business rules, draft-to-active publishing workflow, category deactivation side effects | UC-032 – 035 |
| TBD-25 | Image types, max file size, max number of images per product | UC-036 |
| TBD-26 | Inventory adjustment reason codes, low-stock alert thresholds | UC-037 |
| TBD-27 | Admin order search/filter criteria | UC-038 |
| TBD-28 | Protection against duplicate order submission (idempotency key) | UC-019 |
| TBD-29 | Customer list fields/privacy; effects of locking an account (`LOCKED`) on active sessions/orders; protection of the last Admin | UC-044, 045 |
| TBD-30 | Data retention policy for accounts, orders, chats, reviews, logs | Multiple |
| TBD-31 | Available shipping methods (`STANDARD`, `EXPRESS`, `SAME_DAY`), their effect on fee and delivery time | UC-016, 017, 046 |
| TBD-32 | Stock import method (manual/file) and data format; whole-file vs per-row error handling | UC-037 |

---

**END OF DOCUMENT**