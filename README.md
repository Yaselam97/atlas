# Atlas — full-stack e-commerce

A complete online store with a customer storefront, order tracking and an admin back office.
**ASP.NET Core 10 (C#) + PostgreSQL** on the backend, **React + Three.js** on the frontend.

Atlas sells beauty, home and fashion products picked in Europe and shipped in scheduled
"cycles" (a departure every two weeks). The storefront is available in 5 languages
(French, Italian, English, Spanish, Arabic with right-to-left layout).

<p align="center">
  <img src="docs/screenshots/hero.png" width="100%" alt="Storefront with animated 3D landscape"/>
</p>

| Shop | Checkout |
|---|---|
| <img src="docs/screenshots/shop.png" alt="Product grid with cart and next shipping cycles"/> | <img src="docs/screenshots/checkout.png" alt="Checkout with shipping cycle and payment method"/> |
| **Order confirmed** | **Admin · orders** |
| <img src="docs/screenshots/success.png" alt="Order confirmation"/> | <img src="docs/screenshots/admin-orders.png" alt="Admin order list"/> |

<p align="center">
  <img src="docs/screenshots/admin-products.png" width="100%" alt="Admin product catalogue"/>
</p>

## Features

**Storefront**
- Animated 3D hero (react-three-fiber) and smooth scrolling
- Product catalogue with categories, stock indicators and a cart drawer
- Checkout with shipping-cycle selection and payment method
- Order confirmation and public order tracking page
- 5 languages, including Arabic (RTL)

**Admin back office** (`/admin`)
- JWT login, role-based access (`admin`)
- Order management: filter by status, update status, add notes, contact the customer on WhatsApp
- Product management: create, edit, delete, image upload

**Backend**
- REST API with ASP.NET Core controllers and Entity Framework Core migrations
- Prices and totals are computed **on the server** from the database, never trusted from the client
- Stock is checked and decremented on each order; the price is snapshotted on every order line
- Passwords hashed with BCrypt; no secret is stored in the repository

## Architecture

```
atlas-web/   React 18 + Vite · Zustand stores · React Router · Three.js
   │  fetch (JSON, Bearer JWT)
   ▼
atlas-api/   ASP.NET Core 10 Web API · EF Core · JWT auth · BCrypt
   │
   ▼
PostgreSQL
```

### API

| Method | Route | Access |
|---|---|---|
| `POST` | `/api/auth/login` | public |
| `GET` | `/api/products`, `/api/products/{id}` | public |
| `POST` `PATCH` `DELETE` | `/api/products`, `/api/products/{id}` | admin |
| `POST` | `/api/products/upload` | admin |
| `POST` | `/api/orders` | public |
| `GET` | `/api/orders/{id}` | public (tracking) |
| `GET` | `/api/admin/orders` | admin |
| `PATCH` | `/api/admin/orders/{id}/status`, `/api/admin/orders/{id}/note` | admin |
| `DELETE` | `/api/admin/orders/{id}` | admin |

In development the OpenAPI document is served at `/openapi/v1.json`.

## Run it locally

**Requirements:** .NET 10 SDK, Node.js 18+, PostgreSQL.

### 1. API

```bash
cd atlas-api/Atlas.Api

# Secrets live outside the repository (dotnet user-secrets)
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5432;Database=atlas;Username=postgres;Password=<your-password>"
dotnet user-secrets set "Jwt:Key" "<random string, at least 32 characters>"
dotnet user-secrets set "AdminSeed:Email" "admin@example.com"
dotnet user-secrets set "AdminSeed:Password" "<admin password>"

dotnet run --launch-profile http   # http://localhost:5114
```

On first start the database is migrated, the admin account is created and demo products are seeded.
The same settings can be given as environment variables (`Jwt__Key`, `AdminSeed__Password`, …).

### 2. Web

```bash
cd atlas-web
npm install
VITE_API_URL=http://localhost:5114 npm run dev   # http://localhost:3000
```

The admin back office is at `http://localhost:3000/admin`.

## Tech stack

`C#` · `ASP.NET Core 10` · `Entity Framework Core` · `PostgreSQL` · `JWT` · `BCrypt` ·
`React 18` · `Vite` · `Zustand` · `React Router` · `Three.js / react-three-fiber`

## Author

**Yassine El Amrati** — [GitHub](https://github.com/Yaselam97) · [LinkedIn](https://www.linkedin.com/in/yassine-el-amrati/)
