"""Integration tests for order creation via the FastAPI app."""
import pytest
from sqlalchemy import create_engine
from fastapi.testclient import TestClient

import backend.app.db as db_module

# In-memory engine for all order tests
_test_engine = create_engine("sqlite:///:memory:", connect_args={"check_same_thread": False})

# Create tables in the test engine BEFORE importing/creating the app,
# so the startup event (create_tables) finds an already-bootstrapped DB.
db_module.metadata.create_all(_test_engine)

# Patch the module-level engine so startup's create_tables() and auto-seed
# both operate on the in-memory DB instead of the real file.
db_module.engine = _test_engine


def _get_test_conn():
    with _test_engine.connect() as conn:
        yield conn


from backend.app.main import app  # noqa: E402  (import after engine patch)

app.dependency_overrides[db_module.get_conn] = _get_test_conn

client = TestClient(app, raise_server_exceptions=True)


@pytest.fixture(autouse=True)
def reset_db():
    """Wipe and re-seed the in-memory DB before every test."""
    with _test_engine.begin() as c:
        c.execute(db_module.order_lines.delete())
        c.execute(db_module.orders.delete())
        c.execute(db_module.products.delete())
        c.execute(db_module.products.insert().values(
            id="p-test-1", name="Test Laptop", category="laptop",
            grade="A", battery=90, price=600_000, stock=5,
            description="Test", image=None,
        ))
        c.execute(db_module.products.insert().values(
            id="p-test-2", name="Test Phone", category="dien-thoai",
            grade="B", battery=80, price=200_000, stock=2,
            description="Test", image=None,
        ))
    yield


ORDER_BODY = {
    "customer_name": "Nguyen Van A",
    "customer_phone": "0901234567",
    "customer_email": "a@test.com",
    "customer_address": "123 Nguyen Trai",
    "lines": [{"product_id": "p-test-1", "quantity": 1}],
}


def test_create_order_returns_order_id():
    r = client.post("/orders", json=ORDER_BODY)
    assert r.status_code == 201
    data = r.json()
    assert "order_id" in data
    assert data["order_id"].startswith("ORD-")


def test_order_total_with_free_shipping():
    # subtotal 600_000 >= 500_000 → shipping free
    r = client.post("/orders", json=ORDER_BODY)
    data = r.json()
    assert data["shipping_fee"] == 0
    assert data["total"] == 600_000


def test_order_total_with_flat_shipping():
    # subtotal 200_000 < 500_000 → 30_000 flat fee
    body = {**ORDER_BODY, "lines": [{"product_id": "p-test-2", "quantity": 1}]}
    r = client.post("/orders", json=body)
    data = r.json()
    assert data["shipping_fee"] == 30_000
    assert data["total"] == 230_000


def test_stock_decreases_after_order():
    client.post("/orders", json=ORDER_BODY)
    r = client.get("/products/p-test-1")
    assert r.json()["stock"] == 4


def test_order_over_stock_rejected():
    body = {**ORDER_BODY, "lines": [{"product_id": "p-test-2", "quantity": 10}]}
    r = client.post("/orders", json=body)
    assert r.status_code == 400


def test_order_sold_out_rejected():
    # exhaust stock (2 units)
    client.post("/orders", json={**ORDER_BODY, "lines": [{"product_id": "p-test-2", "quantity": 2}]})
    r = client.post("/orders", json={**ORDER_BODY, "lines": [{"product_id": "p-test-2", "quantity": 1}]})
    assert r.status_code == 400
