# Execution Plan

## Detailed Analysis Summary

### Change Impact Assessment
- **User-facing changes**: Yes — full customer-facing store and owner admin built from scratch
- **Structural changes**: Yes — new monorepo with backend + frontend
- **Data model changes**: Yes — Product and Order schemas defined from seed data
- **API changes**: Yes — new REST JSON API
- **NFR impact**: Low — stack fully pre-defined; no cloud infra; runs locally only

### Risk Assessment
- **Risk Level**: Low — greenfield, well-specified requirements, fixed stack
- **Rollback Complexity**: Easy — no existing code to break
- **Testing Complexity**: Simple — Vitest + pytest + one Playwright E2E

---

## Workflow Visualization

```mermaid
flowchart TD
    Start(["User Request"])

    subgraph DEFINE["DEFINE PHASE"]
        WS["Workspace Scan\n✅ COMPLETED"]
        RA["Requirements Analysis\n✅ COMPLETED"]
        DP["Delivery Planning\n✅ COMPLETED"]
        CA["Codebase Analysis\n⬛ SKIPPED"]
        US["User Stories\n⬛ SKIPPED"]
        SD["Solution Design\n⬛ SKIPPED"]
        WB["Work Breakdown\n⬛ SKIPPED"]
    end

    subgraph DELIVER["DELIVER PHASE"]
        IMPL["Implementation\n(Planning + Generation)\n🟠 EXECUTE"]
        BV["Build and Verify\n🟠 EXECUTE"]
        FD["Functional Design\n⬛ SKIPPED"]
        NFR["Non-Functional Req\n⬛ SKIPPED"]
        NFRD["NFR Design\n⬛ SKIPPED"]
        ID["Infrastructure Design\n⬛ SKIPPED"]
    end

    subgraph OPERATE["OPERATE PHASE"]
        OPR["Operate\n⬜ PLACEHOLDER"]
    end

    Start --> WS
    WS --> RA
    RA --> DP
    DP --> IMPL
    IMPL --> BV
    BV --> End(["Complete"])

    style WS fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style RA fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style DP fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style IMPL fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray:5 5,color:#000
    style BV fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray:5 5,color:#000
    style CA fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style US fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style SD fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style WB fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style FD fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style NFR fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style NFRD fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style ID fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style OPR fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style Start fill:#CE93D8,stroke:#6A1B9A,stroke-width:3px,color:#000
    style End fill:#CE93D8,stroke:#6A1B9A,stroke-width:3px,color:#000
    style DEFINE fill:#BBDEFB,stroke:#1565C0,stroke-width:3px,color:#000
    style DELIVER fill:#C8E6C9,stroke:#2E7D32,stroke-width:3px,color:#000
    style OPERATE fill:#FFF59D,stroke:#F57F17,stroke-width:3px,color:#000

    linkStyle default stroke:#333,stroke-width:2px
```

### Text Alternative

```
DEFINE PHASE
  ✅ Workspace Scan       — COMPLETED
  ⬛ Codebase Analysis    — SKIPPED (greenfield)
  ✅ Requirements Analysis — COMPLETED
  ⬛ User Stories         — SKIPPED (user instruction, lean mode)
  ✅ Delivery Planning    — COMPLETED
  ⬛ Solution Design      — SKIPPED (no new components to design)
  ⬛ Work Breakdown       — SKIPPED (single unit)

DELIVER PHASE
  ⬛ Functional Design          — SKIPPED (rules fully in requirements)
  ⬛ Non-Functional Req         — SKIPPED (stack pre-defined)
  ⬛ NFR Design                 — SKIPPED
  ⬛ Infrastructure Design      — SKIPPED (local only)
  🟠 Implementation             — EXECUTE
  🟠 Build and Verify           — EXECUTE

OPERATE PHASE
  ⬜ Operate                    — PLACEHOLDER
```

---

## Phases to Execute

### DEFINE PHASE
- [x] Workspace Scan — COMPLETED
- [x] ~~Codebase Analysis~~ — SKIPPED (greenfield, no existing code)
- [x] Requirements Analysis — COMPLETED
- [x] ~~User Stories~~ — SKIPPED (user instruction: lean mode, 90-min budget)
- [x] Delivery Planning — COMPLETED (this document)
- [x] ~~Solution Design~~ — SKIPPED (no new components; all structure follows fixed stack)
- [x] ~~Work Breakdown~~ — SKIPPED (single unit of work: full web shop)

### DELIVER PHASE
- [ ] ~~Functional Design~~ — SKIPPED
  - **Rationale**: Business rules (shipping, stock, grades, battery) are fully specified in requirements.md
- [ ] ~~Non-Functional Requirements~~ — SKIPPED
  - **Rationale**: Stack fixed (Node 22 + React + Vite + Python 3.12 + FastAPI + SQLite). No gaps.
- [ ] ~~Non-Functional Requirements Design~~ — SKIPPED
  - **Rationale**: Follows from NFR skip
- [ ] ~~Infrastructure Design~~ — SKIPPED
  - **Rationale**: Runs locally only; no cloud infra
- [ ] Implementation — EXECUTE (always)
  - **Rationale**: Build the full Take Ownership web shop as a single unit
- [ ] Build and Verify — EXECUTE (always)
  - **Rationale**: `npm test` must pass: Vitest + pytest (shipping + stock) + Playwright E2E

### OPERATE PHASE
- [ ] Operate — PLACEHOLDER

---

## Single Unit of Work: Take Ownership Web Shop

Everything is built as one unit covering:

| Area | Files |
|---|---|
| Backend models & DB | `backend/app/db.py`, `backend/app/models.py` |
| Backend routes | `backend/app/routes/products.py`, `orders.py`, `cart.py` |
| Backend rules | `backend/app/rules/shipping.py`, `stock.py` |
| Backend main | `backend/app/main.py` |
| Backend seed | `backend/seed.py` |
| Backend tests | `backend/tests/test_shipping.py`, `test_stock.py`, `test_orders.py` |
| Frontend API client | `frontend/src/api.ts` |
| Frontend pages | `Home`, `Product`, `Cart`, `Checkout`, `Confirmation`, `AdminProducts`, `AdminOrders` |
| Frontend components | `Header`, `GradeBadge`, `BatteryBar`, `MoneyDisplay` |
| Frontend tests | `frontend/tests/` (Vitest) |
| E2E test | `e2e/order.spec.ts` (Playwright) |
| Root config | `package.json`, `pyproject.toml`, `uv.lock` |

---

## Estimated Timeline
- **Total Stages**: 2 (Implementation + Build and Verify)
- **Estimated Duration**: ~75 minutes implementation + 15 minutes verify = 90 minutes

## Success Criteria
- **Primary Goal**: Working web shop passing `npm test`
- **Key Deliverables**: Backend API, React SPA, SQLite persistence, seed data loaded, all tests green
- **Quality Gates**: `npm test` passes; no browser console errors; brand applied
