# Requirements: Take Ownership Web Shop

## Intent Check

- **User Request**: Build the Take Ownership refurbished-device web shop
- **Request Type**: New Project (greenfield)
- **Scope Estimate**: System-wide — backend API, frontend SPA, database, seed, tests
- **Complexity Estimate**: Moderate — standard CRUD with business rules (shipping, stock, grade/battery)
- **Detail Level**: Lean (user-specified)

---

## Functional Requirements

### FR-01 — Home page
- Grid of all products: photo, name, price, condition grade badge, battery percentage as a number
- Search by name (case-insensitive)
- Filter by category (Laptop, Phone, Tablet, Accessory)
- Filter by grade (A, B, C, Parts)
- Sold-out products show "Sold out"

### FR-02 — Product page
- Photo, description, price, condition grade with label, battery bar, stock count
- Quantity picker (capped at stock, disabled when sold out)
- "Add to cart" button

### FR-03 — Cart (header + cart page)
- Cart item count in header (sum of all quantities), always visible
- List of cart lines: product name, quantity controls, unit price, line total
- Remove line
- Subtotal, shipping fee, grand total
- Shipping: free ≥ 500 000 ₫ subtotal, else 30 000 ₫

### FR-04 — Checkout
- Form: name, phone, email, address — all required
- Validation: empty field shows error, order not created
- POST order to backend: backend computes total, deducts stock
- Confirmation page: order code, total

### FR-05 — Admin: Products
- Table of all products with grade and battery
- Add product form
- Edit product form
- Photo: none, or choose from existing seed/images/

### FR-06 — Admin: Orders
- Table of orders, newest first
- Columns: order code, customer name, total, status

### FR-07 — Seed & data persistence
- On first run, load seed/seed-products.json (10 products)
- `npm run seed` resets to seed data and clears orders
- Data survives restart (SQLite file)

---

## Non-Functional Requirements

### NFR-01 — Stack (fixed)
- Frontend: Node.js 22.12+, TypeScript, React, Vite — in `frontend/`
- Backend: Python 3.12, uv, FastAPI — in `backend/`
- Database: single SQLite file via SQLAlchemy Core (no raw SQL)
- Backend serves images from `seed/images/`

### NFR-02 — Commands (must stay working)
| Command | Effect |
|---|---|
| `npm install` | installs both sides; postinstall runs `uv sync` |
| `npm run dev` | starts backend + frontend together |
| `npm run seed` | resets DB to seed data, deletes orders |
| `npm test` | runs Vitest + pytest + Playwright; fails if any test fails |

### NFR-03 — Tests (must all pass)
- Frontend unit tests: Vitest
- Backend unit tests: pytest, including shipping and stock rules
- E2E: single Playwright test — place an order end-to-end

### NFR-04 — Money
- Integer VND throughout the system
- Formatted only in the frontend: `190.000 ₫`

### NFR-05 — Brand
- Fonts: Instrument Sans (headings/body), Instrument Serif (accent), JetBrains Mono (code/numbers)
- Colors: Sea Green #06D6A0, Marigold #FFC145, Coral #F78C6B, Cerulean #118AB2, Raspberry #EF476F, Midnight #073B4C, Sea Mist #CDD8DB
- Background: #F0F4F5, panels white, rounded, no outlines
- No borders on one panel edge; no gradient overuse

---

## Business Rules

| Rule | Detail |
|---|---|
| Grades | A = Like new, B = Light wear, C = Visible wear, Parts = For parts |
| Battery | Integer 0–100; required for Laptop/Phone/Tablet; null for Accessory |
| Shipping | 0 ₫ if subtotal ≥ 500 000 ₫; 30 000 ₫ otherwise |
| Stock check | Cannot add to cart or place order above available stock |
| Stock update | Placing an order deducts stock atomically in the backend |
| Order start | Every new order status = "New" |

---

## Out of Scope (Extras — not in this build)
- Sort by price or battery
- Cart persistence across refresh
- Phone/email validation beyond required-field check
- Delete product
- Change order status
- Order lookup by phone
- Admin overview dashboard
- Custom extra feature

---

## Success Criteria (from docs/requirements.md)
1. `npm install` + `npm run dev` → home page shows 10 devices with photo, price, grade, battery
2. Search and filters work correctly
3. End-to-end purchase: add to cart → checkout → order code; stock decreases; order in admin
4. Shipping/total follow the rules; sold-out and over-stock blocked
5. Add/edit products in admin; store reflects change immediately
6. Data survives restart; `npm run seed` restores sample data
7. `npm test` passes with shipping and stock tests; no browser console errors
8. UI follows brand (docs/BRAND.md)
