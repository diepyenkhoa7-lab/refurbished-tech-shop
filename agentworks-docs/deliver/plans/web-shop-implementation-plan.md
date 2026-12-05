# Implementation Plan: Take Ownership Web Shop (single unit)

## Unit Context
- **Unit**: web-shop (full application, single unit)
- **Stories**: All required features from requirements.md
- **Dependencies**: None (greenfield)
- **Stack**: Node 22 + React + Vite + TypeScript (frontend), Python 3.12 + FastAPI + SQLAlchemy Core + SQLite (backend)
- **Workspace Root**: C:\Users\Lucius\take-ownership

---

## Steps

- [x] Step 1 — Root project scaffolding (`package.json`, `pyproject.toml`, root `vite` workspace config)
- [x] Step 2 — Backend: `backend/app/db.py` — SQLAlchemy engine, table definitions (products, orders, order_lines), seed-on-startup logic
- [x] Step 3 — Backend: `backend/seed.py` — load `seed/seed-products.json` into a fresh DB
- [x] Step 4 — Backend: `backend/app/rules/shipping.py` — shipping fee rule
- [x] Step 5 — Backend: `backend/app/rules/stock.py` — stock validation rule
- [x] Step 6 — Backend: `backend/app/routes/products.py` — GET /products, GET /products/{id}, POST /products, PUT /products/{id}; image served via static mount
- [x] Step 7 — Backend: `backend/app/routes/orders.py` — POST /orders (create + deduct stock), GET /orders (admin list)
- [x] Step 8 — Backend: `backend/app/main.py` — FastAPI app wiring, CORS, static files, seed call
- [x] Step 9 — Backend tests: `backend/tests/test_shipping.py`, `test_stock.py`, `test_orders.py`
- [x] Step 10 — Frontend scaffold: `frontend/` Vite+React+TS project, `index.html`, `vite.config.ts`, `tsconfig.json`, `frontend/package.json`
- [x] Step 11 — Frontend: `frontend/src/api.ts` — typed fetch wrappers for all backend endpoints
- [x] Step 12 — Frontend components: `Header`, `GradeBadge`, `BatteryBar`, `MoneyDisplay`
- [x] Step 13 — Frontend pages: `Home` (grid + search + filters)
- [x] Step 14 — Frontend pages: `Product` (detail + add-to-cart)
- [x] Step 15 — Frontend pages: `Cart` (line items + shipping + total)
- [x] Step 16 — Frontend pages: `Checkout` + `Confirmation`
- [x] Step 17 — Frontend pages: `AdminProducts` (table + add/edit form)
- [x] Step 18 — Frontend pages: `AdminOrders` (table)
- [x] Step 19 — Frontend routing (`App.tsx`, React Router)
- [x] Step 20 — Frontend styles: brand CSS (fonts, colors, layout)
- [x] Step 21 — Frontend tests: `frontend/tests/` Vitest unit tests (GradeBadge, BatteryBar, MoneyDisplay, shipping display)
- [x] Step 22 — E2E test: `e2e/order.spec.ts` Playwright (place an order end-to-end)
- [x] Step 23 — Root `package.json` scripts: `dev`, `seed`, `test`; `playwright.config.ts`

---

## Approval
**Status**: APPROVED (user: "APPROVE AND PROCEED" 2026-12-05T03:14:00Z)
