"""Reset the database to seed data."""
import json
import os
from pathlib import Path
from sqlalchemy import text
from backend.app.db import engine, metadata, products, orders, order_lines, create_tables

SEED_FILE = Path(__file__).parent.parent / "seed" / "seed-products.json"


def seed():
    create_tables()
    with engine.begin() as conn:
        conn.execute(text("DELETE FROM order_lines"))
        conn.execute(text("DELETE FROM orders"))
        conn.execute(text("DELETE FROM products"))
        data = json.loads(SEED_FILE.read_text(encoding="utf-8"))
        for p in data["products"]:
            conn.execute(products.insert().values(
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
    print("Seed complete.")


if __name__ == "__main__":
    seed()
