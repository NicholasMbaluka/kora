# Kora Noir Backend

This backend is designed for luxury e-commerce MVP. It supports:
- Product management
- Order management
- Admin authentication
- Inventory tracking

## Structure
backend/
├── api/                # REST API endpoints
│   ├── products.js     # CRUD for products
│   ├── orders.js       # CRUD for orders
│   ├── admin.js        # Admin login, auth
├── db/                 # Database models, migrations
│   ├── schema.sql      # Postgres schema
│   ├── models.js       # ORM models
├── auth/               # Auth logic (JWT, sessions)
├── config/             # Environment, secrets
├── scripts/            # Utility scripts
├── tests/              # API tests

## Quick Start
- Use Supabase or Node.js/Express/Postgres for rapid setup
- API endpoints: /api/products, /api/orders, /api/admin
- Admin dashboard connects via secure auth

## Next Steps
- Add your database credentials in config/
- Implement endpoints in api/
- Connect frontend forms to /api/orders and /api/products

---
Let me know if you want a full Supabase setup, Node.js/Express boilerplate, or another stack.