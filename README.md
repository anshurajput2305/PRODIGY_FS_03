# TechZone 🛒 — Full Stack E-Commerce

A full stack e-commerce web app for a local electronics store, built as an internship project.

## 🗂️ Project Structure

```
techzone-fullstack/
├── server/
│   ├── index.js              # Express app entry point
│   ├── seed.js               # DB seeder (products + admin)
│   ├── models/
│   │   ├── User.js           # User schema
│   │   ├── Product.js        # Product schema
│   │   └── Order.js          # Order schema
│   ├── routes/
│   │   ├── auth.js           # Register / Login / Me
│   │   ├── products.js       # Get all / Get by ID
│   │   ├── orders.js         # Place order / My orders / Track
│   │   └── admin.js          # Admin CRUD (protected)
│   └── middleware/
│       └── auth.js           # JWT protect + adminOnly
├── client/
│   ├── index.html            # Main storefront
│   ├── pages/admin.html      # Admin dashboard
│   ├── css/
│   │   ├── style.css
│   │   └── components.css
│   └── js/
│       ├── api.js            # Central fetch helper
│       ├── auth.js           # Login / Register / Logout
│       ├── cart.js           # Cart + Checkout
│       ├── products.js       # Render / Filter / Modal
│       ├── tracker.js        # Order tracking
│       └── app.js            # Init + Tabs + Toast
├── .env.example
├── package.json
└── README.md
```

## ✨ Features

| Feature | Details |
|---------|---------|
| 🔐 Auth | Register, Login, JWT tokens, role-based access |
| 🛍️ Shop | Products from MongoDB, search, filter, sort |
| 🛒 Cart | Add/remove/qty, delivery fee, checkout form |
| 📦 Orders | Saved to DB, view My Orders, live tracking |
| 🔧 Admin | Dashboard stats, product CRUD, order status update, user list |

## 🚀 How to Run

### 1. Install dependencies
```bash
npm install
```

### 2. Setup environment
```bash
cp .env.example .env
# Edit .env and set your MONGO_URI and JWT_SECRET
```

### 3. Seed the database
```bash
node server/seed.js
```

### 4. Start the server
```bash
npm run dev     # development (with nodemon)
npm start       # production
```

### 5. Open in browser
```
http://localhost:5000        → Storefront
http://localhost:5000/admin  → Admin Panel
```

## 🔑 Default Admin Login
```
Email:    admin@techzone.in
Password: admin123
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, Vanilla JS |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Images | Bing / Unsplash CDN |

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register user | - |
| POST | /api/auth/login | Login | - |
| GET | /api/products | Get all products | - |
| GET | /api/products/:id | Get one product | - |
| POST | /api/orders | Place order | User |
| GET | /api/orders/my | My orders | User |
| GET | /api/orders/track/:id | Track order | - |
| GET | /api/admin/stats | Dashboard stats | Admin |
| GET/POST | /api/admin/products | Products CRUD | Admin |
| GET/PUT | /api/admin/orders | Orders + status | Admin |
| GET | /api/admin/users | All users | Admin |

---

👨‍💻 **Anshu** — Full Stack Internship Project 2024
