# Enterprise E-Commerce REST API

A production-ready, modular E-Commerce REST API built with **Node.js**, **Express**, and **MongoDB / Mongoose**.

---

## 🏛️ Architecture & Highlights

- **Strict Modular Separation**: Business logic isolated in `Services`, HTTP transport in `Controllers`, request schemas in `Validators`, and database schemas in `Models`.
- **RBAC & Ownership Policies**: Granular role-based access (`ADMIN`, `SELLER`, `CUSTOMER`) and attribute-based access checks (`policy.js`).
- **Atomic Transactions & Inventory Control**: Client sessions and transactions ensure live stock reservation and instant rollback on failure.
- **Single-Roundtrip Landing Aggregation**: High-performance MongoDB `$facet` pipeline returns Hero Banners, Root Categories, Featured Items, Top Selling Products, and New Arrivals in 1 query.
- **Enterprise Security**: Rate limiting, Helmet HTTP headers, NoSQL query sanitization (`express-mongo-sanitize`), HPP pollution protection, and CORS.
- **JWT Auth with Refresh Rotation**: Secure Access Tokens (15m) + Refresh Tokens (7d) hashed with SHA-256 and tracked with automatic token reuse breach detection.
- **Razorpay Payments**: Complete checkout with HMAC SHA-256 webhook and signature verification.
- **OpenAPI / Swagger 3.0**: Built-in interactive documentation available at `/api/docs`.

---

## 📂 Project Structure

```
ecom-backend/
├── src/
│   ├── config/
│   │   ├── env.js                # Type-safe Joi-validated environment config
│   │   ├── db.js                 # MongoDB connection with retry logic & event listeners
│   │   ├── cloudinary.js         # Cloudinary SDK setup
│   │   └── razorpay.js           # Razorpay SDK initialization
│   ├── constants/
│   │   ├── roles.js              # System roles (ADMIN, SELLER, CUSTOMER)
│   │   ├── permissions.js        # Granular permission definitions
│   │   ├── orderStatus.js        # Order state & payment state enums
│   │   ├── returnStatus.js       # Return state enum (REQUESTED, APPROVED, REJECTED, REFUNDED)
│   │   └── tags.js               # Common system tags & status codes
│   ├── models/
│   │   ├── user.model.js         # User schema, auth, addresses, seller details
│   │   ├── category.model.js     # Nested category hierarchy with slugification
│   │   ├── brand.model.js        # Brand metadata
│   │   ├── product.model.js      # SKU, pricing, inventory, variants, specifications, compound indexes
│   │   ├── cart.model.js         # User cart with live price snapshots
│   │   ├── wishlist.model.js     # Saved items
│   │   ├── order.model.js        # Immutable order snapshot, line items, address, payment
│   │   ├── return.model.js       # Order return lifecycle & inventory restock
│   │   ├── banner.model.js       # Marketing banners (placement, scheduling)
│   │   └── refreshToken.model.js # Hashed JWT refresh tokens with TTL expiry index
│   ├── modules/
│   │   ├── auth/                 # Register, Login, Refresh token rotation, Logout, Password reset
│   │   ├── user/                 # Profile, addresses, seller verification, admin user management
│   │   ├── category/             # Category tree hierarchy & CRUD
│   │   ├── brand/                # Brand management & product count aggregation
│   │   ├── banner/               # Marketing banners
│   │   ├── product/              # Catalog management, inventory, faceted filters, reviews
│   │   ├── home/                 # High-performance $facet landing aggregation
│   │   ├── cart/                 # Cart operations, quantity updates, dynamic pricing check
│   │   ├── wishlist/             # Toggle wishlist, move to cart
│   │   ├── order/                # Atomic order placement via transactions & stock decrement
│   │   ├── payment/              # Razorpay order generation & HMAC webhook verification
│   │   ├── return/               # Return lifecycle processing & restock
│   │   └── dashboard/            # Seller analytics & platform admin GMV metrics
│   ├── middlewares/
│   │   ├── authenticate.js       # JWT validation & user hydration
│   │   ├── authorize.js          # Role-based access control (RBAC)
│   │   ├── policy.js             # Attribute-based / ownership checks
│   │   ├── loadResource.js       # Generic param entity loader
│   │   ├── validate.js           # Joi schema validation middleware
│   │   ├── upload.js             # Multer memory storage & filter
│   │   ├── errorHandler.js       # Centralized error handler with standardized JSON envelope
│   │   └── notFound.js           # 404 Route handler
│   ├── utils/
│   │   ├── ApiError.js           # Custom operational error class
│   │   ├── ApiResponse.js        # Standardized envelope: { success, statusCode, message, data }
│   │   ├── asyncHandler.js       # High-order async wrapper
│   │   ├── tokens.js             # JWT token pair generation, hashing & verification
│   │   ├── uploadToCloudinary.js # Cloudinary stream/buffer helper
│   │   ├── buildProductFilter.js # Query parser for price range, rating, category, brand, sort
│   │   └── paginate.js           # Standardized pagination helper
│   ├── docs/
│   │   └── swagger.js            # OpenAPI / Swagger UI setup
│   ├── seed/
│   │   └── seed.js               # Comprehensive database seeder
│   ├── app.js                    # Express app initialization, CORS, Helmet, route mounting
│   └── server.js                 # Server listener, DB connector, graceful shutdown
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or MongoDB Atlas URI)

### 2. Environment Variables
Copy `.env.example` to `.env` and fill in your credentials:
```bash
cp .env.example .env
```

### 3. Installation
```bash
npm install
```

### 4. Database Seeding
Populate your database with sample categories, brands, products, banners, and default admin/seller accounts:
```bash
npm run seed
```

**Default Seed Accounts:**
- 👑 **Admin**: `admin@ecom.com` / `Admin@123456`
- 💼 **Seller**: `seller@ecom.com` / `Seller@123456`
- 🛍️ **Customer**: `customer@ecom.com` / `Customer@123456`

### 5. Running the Application
Development server (with nodemon):
```bash
npm run dev
```

Production server:
```bash
npm start
```

---

## 📖 API Documentation & Endpoints

Interactive Swagger documentation is available at:
**`http://localhost:5000/api/docs`**

### Summary of Core Routes:

| Module | Method | Endpoint | Description | Access |
|---|---|---|---|---|
| **Health** | `GET` | `/api/v1/health` | System health check | Public |
| **Auth** | `POST` | `/api/v1/auth/register` | Register customer / seller | Public |
| **Auth** | `POST` | `/api/v1/auth/login` | Login and obtain JWT tokens | Public |
| **Auth** | `POST` | `/api/v1/auth/refresh-token` | Rotate & refresh tokens | Public |
| **Auth** | `GET` | `/api/v1/auth/me` | Current authenticated user profile | Authenticated |
| **Home** | `GET` | `/api/v1/home` | Single-query landing payload ($facet) | Public |
| **Products**| `GET` | `/api/v1/products` | Paginated catalog search & faceted filters | Public |
| **Products**| `POST` | `/api/v1/products` | Create product with variants & images | Seller / Admin |
| **Categories**| `GET` | `/api/v1/categories/tree` | Nested category hierarchy tree | Public |
| **Cart** | `GET` | `/api/v1/cart` | Cart with live price/stock alerts | Authenticated |
| **Cart** | `POST` | `/api/v1/cart/items` | Add product / variant to cart | Authenticated |
| **Wishlist** | `POST` | `/api/v1/wishlist/toggle/:productId` | Toggle product in wishlist | Authenticated |
| **Orders** | `POST` | `/api/v1/orders` | Place order (Atomic Stock Decrement) | Authenticated |
| **Orders** | `GET` | `/api/v1/orders/my-orders`| User order history | Authenticated |
| **Payment** | `POST` | `/api/v1/payments/create-order` | Generate Razorpay order | Authenticated |
| **Payment** | `POST` | `/api/v1/payments/verify` | Verify Razorpay payment signature | Authenticated |
| **Payment** | `POST` | `/api/v1/payments/webhook` | Webhook receiver for Razorpay events | Public (HMAC) |
| **Returns** | `POST` | `/api/v1/returns` | Submit return request | Authenticated |
| **Dashboard**| `GET` | `/api/v1/dashboard/admin` | Platform analytics & GMV metrics | Admin |
| **Dashboard**| `GET` | `/api/v1/dashboard/seller`| Seller revenue & low stock alerts | Seller |

---

## 🔒 Standardized Response Envelopes

### Success Envelope
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Resource fetched successfully",
  "data": { ... }
}
```

### Error Envelope
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation Error",
  "errors": [
    {
      "field": "email",
      "message": "email must be a valid email"
    }
  ]
}
```
