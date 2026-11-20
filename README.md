# 📚 Bookstore Management System - Full-Stack REST API & Web Application

![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge)
![React](https://img.shields.io/badge/Frontend-React_18_%2B_Vite-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Backend-Node.js_%2B_Express-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/Database-MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT_%2B_bcrypt-000000?style=for-the-badge&logo=jsonwebtokens)
![Tests](https://img.shields.io/badge/Tests-Jest_%2B_Supertest_100%25_Passing-green?style=for-the-badge&logo=jest)

A comprehensive, production-grade **Bookstore Management System** developed according to the Month-2 Full-Stack specifications. It empowers bookstore owners and customers with intuitive book browsing, full-text search & filtering, real-time inventory management, secure shopping cart and checkout, order fulfillment tracking, and an administrative control portal.

---

## 🌟 Key Features

### 🛒 Customer Experience
- **Interactive Homepage**: Dynamic hero banner, value proposition badges, top genres carousel, and real-time featured books.
- **Book Catalog & Exploration**: Full-text search (title, author, ISBN, synopsis), genre filtering, price sliders, stock availability, and sorting (Price, Rating, Newest).
- **Book Details View**: High-resolution cover preview, detailed synopsis, ISBN specifications, stock counter, quantity selector, and rating reviews.
- **Cart & Checkout**: Persistent cart with quantity counters, subtotal and dynamic shipping calculations (Free shipping over $50), multi-method payment selector (Card, UPI, COD), and instant order placement.
- **Customer Order Tracking**: Real-time status badges (`Pending`, `Processing`, `Shipped`, `Delivered`, `Cancelled`), items list, and delivery timestamps.

### 🛡️ Admin & Inventory Management
- **Executive Analytics Dashboard**: Real-time KPI metric cards (Total Revenue, Total Catalog Books, Total Orders, Registered Users, Low-Stock Alerts).
- **Book Management (CRUD)**:
  - Add new books with comprehensive validations (title, author, genre, price, stock, ISBN, description, image).
  - Live edit existing books in the catalog.
  - Delete books with confirmation dialogs.
- **Order Management & Fulfillment**:
  - Filter orders by status.
  - Update order fulfillment status on the fly with automatic toast notification feedback.

### 🔒 Security & Architecture
- **JWT Authentication**: Token-based authentication with Bearer token transmission.
- **Role-Based Access Control (RBAC)**: Strict separation between `customer` and `admin` routes and actions.
- **Password Security**: Strong hashing using `bcryptjs` with salt rounds.
- **Centralized Error Handling**: Unified error response formatting with standard HTTP status codes.
- **Interactive Swagger Documentation**: Built-in Swagger UI at `/api/docs`.
- **Postman Collection**: Pre-configured JSON collection ready to import for manual and automated API testing.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, React Router DOM v6, Lucide Icons, Context API |
| **Backend** | Node.js, Express.js, CORS, Morgan |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **Authentication** | JSON Web Tokens (JWT), Bcrypt.js |
| **API Docs** | Swagger UI Express, OpenAPI 3.0, Postman Collection |
| **Testing** | Jest, Supertest |

---

## 📊 Database Design & Collections

### 1. `Users` Collection
```json
{
  "_id": "ObjectId",
  "name": "Ambuj Yadav",
  "email": "admin@bookstore.com",
  "password": "hashed_password_with_bcrypt",
  "role": "admin", // 'customer' | 'admin'
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2. `Books` Collection
```json
{
  "_id": "ObjectId",
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "price": 34.99,
  "genre": "Technology",
  "stock": 25,
  "ISBN": "978-0132350884",
  "description": "Comprehensive guide to clean, maintainable code...",
  "image": "https://images.unsplash.com/...",
  "rating": 4.9,
  "numReviews": 128,
  "featured": true,
  "createdAt": "Timestamp"
}
```

### 3. `Orders` Collection
```json
{
  "_id": "ObjectId",
  "user": "ObjectId (ref User)",
  "customerDetails": {
    "name": "Jane Customer",
    "email": "customer@bookstore.com",
    "phone": "+91 9876543210",
    "address": {
      "street": "42 MG Road",
      "city": "Bengaluru",
      "state": "Karnataka",
      "zipCode": "560001",
      "country": "India"
    }
  },
  "items": [
    {
      "book": "ObjectId (ref Book)",
      "title": "Clean Code",
      "price": 34.99,
      "quantity": 1
    }
  ],
  "totalPrice": 34.99,
  "status": "Delivered", // 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'
  "paymentStatus": "Completed",
  "paymentMethod": "Credit Card",
  "createdAt": "Timestamp"
}
```

---

## 🚀 API Endpoints Overview

### Authentication
- `POST /api/register` - Register a new customer or admin
- `POST /api/login` - Authenticate user & receive JWT token
- `GET /api/auth/me` - Get current user profile (Private)

### Books Catalog
- `GET /api/books` - List books with search, filters (`genre`, `inStock`), sort, and pagination
- `GET /api/books/featured` - Get featured books for homepage
- `GET /api/books/genres` - Get unique genres and book counts
- `GET /api/books/:id` - Get single book details
- `POST /api/books` - Create new book *(Admin only)*
- `PUT /api/books/:id` - Update book *(Admin only)*
- `DELETE /api/books/:id` - Delete book *(Admin only)*

### Orders
- `POST /api/orders` - Place new order & deduct book stock *(Customer)*
- `GET /api/orders/my-orders` - List logged-in user's orders *(Customer)*
- `GET /api/orders/:id` - Get order details *(Owner or Admin)*
- `GET /api/orders` - List all orders with pagination & status filter *(Admin only)*
- `PUT /api/orders/:id/status` - Update order fulfillment & payment status *(Admin only)*

### Analytics & System
- `GET /api/admin/stats` - Dashboard analytics (Revenue, Orders, Books, Low Stock) *(Admin only)*
- `GET /api/health` - API server health check
- `GET /api/docs` - Interactive Swagger API Documentation
- `GET /api/postman-collection` - Download Postman test collection JSON

---

## ⚡ Quick Start & Installation

### Prerequisites
- Node.js (v18+)
- npm or yarn

### 1. Clone & Install
```bash
# Navigate to project directory
cd project2

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to root
cd ..
```

### 2. Configure Environment Variables
Create or verify `.env` in `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://ambujyadav19:Aryan12345@cluster0.iw3ghyp.mongodb.net/bookstore_db?retryWrites=true&w=majority
JWT_SECRET=bookstore_super_secret_jwt_key_2026_skybrisk
NODE_ENV=development
```

### 3. Seed Database
Populates MongoDB Atlas with 15 rich bestselling books, admin user, customer user, and initial orders:
```bash
npm run seed
```

### 4. Run the Application
Run both backend and frontend servers:
```bash
# Start backend server (http://localhost:5000)
npm run server

# In another terminal, start frontend client (http://localhost:3000)
npm run client
```

---

## 🔑 Demo Login Credentials

| Role | Email | Password | Access Privileges |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@bookstore.com` | `adminPassword123` | Full access: Add/Edit/Delete Books, Order Status, KPIs |
| **Customer** | `customer@bookstore.com` | `customerPassword123` | Browse catalog, Shopping cart, Place orders, Track orders |

*Note: The login screen contains one-click demo login buttons to instantly fill and sign in with either role!*

---

## 🧪 Automated Testing

Run the automated backend test suite (Jest + Supertest):
```bash
npm run test
```
All 10 test suites cover authentication, book catalog CRUD with RBAC restrictions, and order processing with stock deduction.

---

## 📄 License & Attribution
Developed by **Ambuj Yadav** as part of the HCL Skybrisk Internship Full-Stack Development Assignment.
Released under the MIT License.
