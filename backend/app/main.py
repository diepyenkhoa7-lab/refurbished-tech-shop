"""FastAPI application entry point."""
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from backend.app.db import create_tables
from backend.app.routes.products import router as products_router
from backend.app.routes.orders import router as orders_router

SEED_DIR = Path(__file__).parent.parent.parent / "seed"

app = FastAPI(title="Take Ownership API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(products_router)
app.include_router(orders_router)

# Serve seed images
if (SEED_DIR / "images").exists():
    app.mount("/seed/images", StaticFiles(directory=str(SEED_DIR / "images")), name="images")


@app.on_event("startup")
def on_startup():
    create_tables()
    # Auto-seed when DB is empty
    from sqlalchemy import select, func
    from backend.app.db import engine, products
    import json
    seed_file = SEED_DIR / "seed-products.json"
    with engine.connect() as conn:
        count = conn.execute(select(func.count()).select_from(products)).scalar()
        if count == 0 and seed_file.exists():
            data = json.loads(seed_file.read_text(encoding="utf-8"))
            with engine.begin() as wconn:
                for p in data["products"]:
                    wconn.execute(products.insert().values(
                        id=p["id"],
                        name=p["name"],
                        category=p["category"],
                        grade=p["grade"],
                        battery=p.get("battery"),
                        price=p["price"],
                        stock=p["stock"],
                        description=p.get("description"),
                        image=p.get("image"),
                    ))


@app.get("/health")
def health():
    return {"status": "ok"}
