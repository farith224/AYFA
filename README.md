# AYFA Commerce

AYFA is a premium clothing ecommerce storefront for kidswear essentials. This phase delivers the React storefront, generated product imagery based on the supplied references, shared product data, cart and wishlist interactions, and starter backend/deployment scaffolding.

## Run The Storefront

```bash
npm install
npm run dev
```

The app will run at `http://127.0.0.1:5173`.

## Admin Panel

Open `http://127.0.0.1:5173/admin` to add products and upload their photos. The panel requires a server-managed password: set `ADMIN_PASSWORD` and secure `JWT_ACCESS_SECRET` in the backend `.env` before starting the API. Published items appear in the storefront immediately on that browser. Catalog entries are currently stored in browser local storage (with a 2 MB image limit), so product storage should still be moved to the authenticated NestJS/Prisma catalog and object storage for production.

## Included

- React 19 + Vite + TypeScript
- Tailwind setup with custom AYFA palette
- Framer Motion page and card animations
- Zustand cart and wishlist store
- Product filtering, sorting, quick view, and cart drawer
- SEO metadata with React Helmet
- Generated product visual saved at `public/products/ayfa-kidswear-catalog.png`
- Prisma schema covering users, roles, catalog, orders, payments, wishlist, inventory, audit logs, sessions, and reviews
- NestJS bootstrap with Helmet, CORS, throttling, cookie parsing, and DTO validation pipe
- Docker Compose starter for PostgreSQL, Redis, and Nginx

## Next Secure Backend Phases

1. Implement Prisma service, repositories, and seed data.
2. Add auth module with Argon2 passwords, email verification, JWT access tokens, refresh token rotation, HttpOnly cookies, CSRF tokens, and role guards.
3. Add product, category, cart, checkout, and order modules with DTO validation and authorization.
4. Add Razorpay order creation and backend signature verification before marking payments successful.
5. Add admin modules for inventory, orders, banners, coupons, roles, and audit logs.
6. Add unit, integration, E2E, and payment verification tests.

## Security Notes

- Do not hardcode secrets. Use `.env` from `.env.example`.
- Razorpay status must be verified on the backend using the provider order ID, payment ID, amount, signature, duplicate checks, and replay protection.
- User-generated content should be sanitized before persistence and escaped at render time.
- File uploads should validate MIME type, extension, size, filename, and Cloudinary target folder.
