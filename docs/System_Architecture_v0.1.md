# SYSTEM ARCHITECTURE

**Project:** Shoe E-Commerce System  
**Document:** System Architecture  
**Version:** 0.1  
**Date:** November 15, 2026  
**Status:** Draft — For Review  
**Business Model:** Single-vendor E-commerce  
**Architecture Direction:** Modular Monolith with a separate AI Recommendation Service

---

## 1. Purpose

This document describes the high-level software architecture, infrastructure direction, major system components, communication protocols, and deployment topology of the Shoe E-Commerce System.

It is intended to guide the subsequent Component Design, API Specification, Technical Design, implementation, deployment, and testing activities. It describes the proposed structure and interactions rather than low-level class or method implementations.

## 2. Architecture Overview

### 2.1 Architectural Style

The system follows a **Modular Monolith** architecture for its core business application. The main business capabilities are implemented in one Spring Boot backend application and organized into logical modules. This keeps deployment and transaction management relatively straightforward while maintaining separation of responsibilities inside the codebase.

The **AI Recommendation capability** is deployed as a separate Python FastAPI service. The Spring Boot application communicates with it through an internal REST API using Spring Cloud OpenFeign.

The architecture is therefore not a collection of independently deployed microservices. The AI service is the explicitly separated supporting service; the rest of the core business functions remain within the Spring Boot application.

### 2.2 High-Level Components

| Component | Responsibility | Technology / Direction |
|---|---|---|
| Storefront Web Application | Customer-facing browsing, account, cart, checkout, order, review, recommendation, chat, and notification interfaces | React, TypeScript, Vite |
| Admin Web Interface | Administrative dashboard and management interfaces | React, TypeScript, Vite; admin functions within the web application unless a separate deployment is later approved |
| Backend Application | Main business logic, authentication/authorization, REST APIs, transaction management, integrations, and realtime communication | Java 21, Spring Boot, Spring MVC, Spring Security, Spring Data JPA / Hibernate |
| Relational Database | Persistent business and account data | MySQL 8.0 |
| Cache / Temporary Data Store | Cache, OTP storage, and rate-limiting data | Redis |
| AI Recommendation Service | Generates product recommendations | Python 3.x, FastAPI, Uvicorn, NumPy, Pandas, Scikit-learn |
| Payment Gateway | Processes online payments and returns payment results | VNPay |
| Email Service | Delivers account verification/recovery, order, and payment-related emails | SMTP |
| Image / Media Storage | Stores product images and media assets | Cloudinary |
| Identity Provider | Supports Google sign-in | Google OAuth2 |
| Web Hosting / Edge | Hosts the frontend application | Cloudflare Pages |
| Application Hosting | Hosts backend and supporting containers | Oracle Cloud VPS, Ubuntu Linux, Docker, Docker Compose |
| Reverse Proxy / Web Server | Routes incoming HTTPS requests to the backend application | Nginx |
| CI/CD | Automates build, test, and deployment workflows | GitHub Actions |

## 3. Logical Architecture

### 3.1 Logical Component Diagram

```mermaid
flowchart TB
    Customer[Customer Browser]
    Admin[Admin Browser]
    CF[Cloudflare Pages\nReact + TypeScript]
    Nginx[Nginx Reverse Proxy\nHTTPS termination / routing]
    API[Spring Boot Backend\nModular Monolith]
    DB[(MySQL 8.0)]
    Redis[(Redis)]
    AI[Python FastAPI\nRecommendation Service]
    VNPay[VNPay Gateway]
    Google[Google OAuth2]
    SMTP[Email Service\nSMTP]
    Cloudinary[Cloudinary]

    Customer -->|HTTPS| CF
    Admin -->|HTTPS| CF
    Customer -->|REST API / HTTPS| Nginx
    Admin -->|REST API / HTTPS| Nginx
    Customer <-->|WebSocket / STOMP| Nginx
    Admin <-->|WebSocket / STOMP| Nginx
    Nginx -->|HTTP inside deployment network| API
    API -->|JPA / Hibernate| DB
    API -->|Spring Data Redis| Redis
    API -->|OpenFeign / REST| AI
    API <-->|Payment API / IPN callback| VNPay
    API <-->|OAuth2 redirect / callback| Google
    API -->|SMTP| SMTP
    API <-->|Upload / asset URL management| Cloudinary
```

**Diagram notes:**
- The diagram is a logical view, not a final network-security diagram. Exact public/private ports, TLS termination location, and firewall rules must be confirmed during deployment design.
- The browser accesses the frontend hosted on Cloudflare Pages. It also communicates with the backend for REST operations and realtime features.
- Nginx is shown as the reverse proxy in front of the Spring Boot application. WebSocket upgrade forwarding must be enabled for STOMP connections.
- MySQL and Redis are backend infrastructure dependencies and should not be accessed directly by the browser.
- The AI Recommendation Service is called by the backend, not directly by the browser, unless a later API decision explicitly changes this boundary.

### 3.2 Backend Modular Structure

The Spring Boot backend is one deployable application, organized into business modules. The following module boundaries are a proposed logical organization based on the current SRS, Use Case Specification, and ERD; exact Java package names and module dependencies belong to the Technical Design Document.

| Logical Module | Main Responsibilities |
|---|---|
| Identity & Access | Customer/Admin authentication, authorization, roles, JWT/session lifecycle, Google OAuth2, password recovery |
| Customer & Address | Customer profile and delivery-address management |
| Catalog | Products, categories, brands, product variants (size/color), product images, product search/filter/sort |
| Inventory | Variant-level inventory, stock adjustment, stock import, inventory consistency |
| Cart | Customer cart and cart items |
| Checkout & Shipping | Checkout validation, delivery address, shipping-method selection, shipping-fee calculation |
| Order | Order creation, order details, order lifecycle, order history and tracking |
| Payment | VNPay integration, payment-result handling, COD-related payment/collection records |
| Promotion | Voucher management, validation, and application |
| Review | Customer ratings/reviews and Admin moderation |
| Recommendation Integration | Calls the separate FastAPI recommendation service and maps its results to products |
| Communication | Customer–Admin chat, realtime messages, notifications |
| Dashboard & Administration | Admin dashboard, statistics, customer-account management, administrative operations |
| Shared Infrastructure | Configuration, validation, exception handling, logging, security utilities, persistence support |

Modules should communicate through clear application/service interfaces. Avoid allowing unrelated modules to access each other's persistence implementation directly. Cross-module business operations should be coordinated at the application/service layer and use database transactions where required.

## 4. Service Communication and Data Flow

### 4.1 Communication Matrix

| Source | Destination | Protocol / Technology | Purpose |
|---|---|---|---|
| React Frontend | Spring Boot Backend | REST API over HTTPS | Main business data retrieval and operations |
| React Frontend | Spring Boot Backend | WebSocket / STOMP | Realtime chat and relevant notifications/order updates |
| Spring Boot Backend | MySQL | Spring Data JPA / Hibernate | Relational persistence, CRUD, queries, and transactions |
| Spring Boot Backend | Redis | Spring Data Redis | Caching, OTP storage, and API rate-limiting data |
| Spring Boot Backend | Python FastAPI | OpenFeign over REST | AI product recommendation requests |
| Spring Boot Backend | VNPay | Payment API and server-to-server callback/IPN | Online payment initiation and payment-result notification |
| Spring Boot Backend | Email Service | SMTP, potentially asynchronous | Verification, password recovery, order, and payment emails |
| Spring Boot Backend | Cloudinary | Cloudinary API / SDK | Upload and manage product images and media |
| Spring Boot Backend | Google | OAuth2 | Google sign-in |

### 4.2 Typical REST API Request

```mermaid
sequenceDiagram
    actor User as Customer / Admin
    participant FE as React Frontend
    participant Proxy as Nginx
    participant BE as Spring Boot Backend
    participant DB as MySQL

    User->>FE: Perform an action
    FE->>Proxy: HTTPS REST request
    Proxy->>BE: Forward request
    BE->>BE: Authenticate, authorize, validate
    BE->>DB: Read / write business data
    DB-->>BE: Query result / transaction result
    BE-->>Proxy: HTTP response (JSON)
    Proxy-->>FE: HTTP response
    FE-->>User: Update the interface
```

The detailed URL structure, request/response schema, error format, HTTP status codes, and authentication headers are defined in the separate API Specification document.

### 4.3 AI Recommendation Request

```mermaid
sequenceDiagram
    actor Customer
    participant FE as React Frontend
    participant BE as Spring Boot Backend
    participant AI as Python FastAPI
    participant DB as MySQL

    Customer->>FE: Open recommendation section
    FE->>BE: Request recommendations (HTTPS REST)
    BE->>BE: Authenticate and validate request context
    BE->>AI: Internal REST request via OpenFeign
    AI->>AI: Execute recommendation logic
    AI-->>BE: Recommended product identifiers / result
    BE->>DB: Retrieve current product details and availability
    DB-->>BE: Product data
    BE-->>FE: Recommendation response
    FE-->>Customer: Display recommended products
```

The exact recommendation algorithm, input features, response contract, timeout, retry, and fallback behavior must be specified in the AI/API Technical Design. The current architecture establishes the service boundary and communication direction only.

## 5. Data Architecture

### 5.1 Primary Database

MySQL 8.0 is the primary relational database and stores persistent business data, including:

- User identities and roles.
- Customer profiles and delivery addresses.
- Products, categories, brands, variants, and product images metadata.
- Variant-level inventory and inventory transactions.
- Shopping carts and cart items.
- Orders, order items, payment records, and shipping-related data.
- Vouchers and order-voucher associations.
- Product reviews.
- Chat conversations and messages.
- Notifications and other persistent application records defined by ERD v0.3.

The ERD documentation (`ERD_Documentation_v0.3.md`) is the source of truth for table names, columns, data types, keys, constraints, and relationships. This architecture document does not redefine the schema.

### 5.2 Redis

Redis is a supporting in-memory data store, not the primary source of truth for business records. The research document identifies these intended uses:

- Cache frequently accessed data where beneficial.
- Store temporary OTP data.
- Store rate-limiting counters/data to reduce API abuse or spam.

Cache keys, TTL values, invalidation rules, eviction strategy, and whether any additional Redis use cases are needed must be decided in Technical Design. Persistent order, payment, inventory, and account records remain in MySQL.

### 5.3 Image and Media Storage

Cloudinary stores product images and media. The application database stores the corresponding asset references/metadata (for example, image URL and Cloudinary public ID as described by the ERD), rather than storing the binary image content in MySQL.

Upload authorization, file type/size validation, transformations, deletion lifecycle, and backup/retention policy require detailed design.

## 6. Deployment and Infrastructure Direction

### 6.1 Target Deployment Topology

The project research document proposes the following infrastructure direction:

- **Frontend:** Cloudflare Pages.
- **Backend and supporting services:** Oracle Cloud VPS running Ubuntu Linux.
- **Containerization:** Docker and Docker Compose.
- **Reverse proxy:** Nginx.
- **CI/CD:** GitHub Actions.
- **Transport security:** HTTPS.
- **Media storage:** Cloudinary.

The following diagram represents a proposed deployment topology based on those choices. Exact instance sizing, container placement, network exposure, and managed-versus-self-hosted decisions are not yet specified.

```mermaid
flowchart TB
    Browser[Customer / Admin Browser]
    subgraph Edge[Cloud / Edge Layer]
        CF[Cloudflare Pages\nFrontend build]
        DNS[DNS / HTTPS entry point\nExact configuration TBD]
    end
    subgraph VPS[Oracle Cloud VPS - Ubuntu Linux]
        subgraph Docker[Docker Compose Environment]
            NG[Nginx Reverse Proxy]
            APP[Spring Boot Application Container]
            AI[FastAPI Recommendation Container]
            REDIS[(Redis Container)]
            MYSQL[(MySQL Container or External MySQL\nPlacement TBD)]
        end
    end
    VNPay[VNPay]
    Google[Google OAuth2]
    SMTP[SMTP Email Service]
    CDN[Cloudinary]

    Browser -->|HTTPS| CF
    Browser -->|HTTPS API / WSS| DNS
    DNS --> NG
    NG --> APP
    APP --> AI
    APP --> REDIS
    APP --> MYSQL
    APP <--> VNPay
    APP <--> Google
    APP --> SMTP
    APP <--> CDN
```

**Deployment decisions still to confirm:**
1. Whether MySQL and Redis run as containers on the same VPS, or whether either is hosted separately/managed.
2. Whether the AI FastAPI service runs as a private container on the same VPS or on a separate host.
3. Whether Cloudflare proxying/WAF is enabled in front of the API domain, and the exact DNS/domain arrangement.
4. Whether TLS terminates at Cloudflare, Nginx, or both (origin encryption configuration).
5. Firewall/security-group rules, private Docker networks, exposed ports, SSH access restrictions, and secrets management.
6. VPS CPU, RAM, disk, backup capacity, and expected traffic sizing.

## 7. References

1. `Document_Research_Shoe_Ecommerce.docx` — Production Architecture, service communication matrix, project roadmap, and technology stack.
2. `SRS_v0.3.md` — Product scope, actors, functional/non-functional requirements, and architecture direction.
3. `Use_Case_Specification_v0.3.md` — Customer/Admin use cases and external system interactions.
4. `ERD_Documentation_v0.3.md` — Database entities, attributes, constraints, and relationships.
5. `Shoe E-commerce Usecase Diagram` — Actor and use-case overview.

---

**Document status:** Draft v0.1. Review deployment decisions and TBD items before using this document as the final production deployment blueprint.
