"""Integration tests for order creation via the FastAPI app."""
import pytest
from sqlalchemy import create_engine
from fastapi.testclient import TestClient
import backend.app.db as db_module

# Patch the engine to use in-memory SQLite before importing the app
_test_engine = create_engine("sqlite:///:memory:", connect_args={"check_same_thread": False})


@pytest.fixture(autouse=True)
def use_test_db(monkeypatch):
    monkeypatch.setattr(db_module, "engine", _test_engine)
    db_module.metadata.create_all(_test_engine)
    with _test_engine.begin() as conn:
        conn.execute(db_module.products.insert().values(
            id="p-test-1", name="Test Laptop", category="laptop",
            grade="A", battery=90, price=600_000, stock=5,
            description="Test", image=None,
        ))
        conn.execute(db_module.products.insert().values(
            id="p-test-2", name="Test Phone", category="dien-thoai",
            grade="B", battery=80, price=200_000, stock=2,
            description="Test", image=None,
        ))
    yield
    db_module.metadata.drop_all(_test_engine)
    db_module.metadata.create_all(_test_engine)


from backend.app.main import app  # noqa: E402

ORDER_BODY = {
    "customer_name": "Nguyen Van A",
    "customer_phone": "0901234567",
    "customer_email": "a@test.com",
    "customer_address": "123 Nguyen Trai",
    "lines": [{"product_id": "p-test-1", "quantity": 1}],
}


def test_create_order_returns_order_id():
    client = TestClient(app, raise_server_exceptions=True)
    r = client.post("/orders", json=ORDER_BODY)
    assert r.status_code == 201
    data = r.json()
    assert "order_id" in data
    assert data["order_id"].startswith("ORD-")


def test_order_total_with_free_shipping():
    client = TestClient(app, raise_server_exceptions=True)
    r = client.post("/orders", json=ORDER_BODY)
    data = r.json()
    assert data["shipping_fee"] == 0
    assert data["total"] == 600_000


def test_order_total_with_flat_shipping():
    client = TestClient(app, raise_server_exceptions=True)
    body = {**ORDER_BODY, "lines": [{"product_id": "p-test-2", "quantity": 1}]}
    r = client.post("/orders", json=body)
    data = r.json()
    assert data["shipping_fee"] == 30_000
    assert data["total"] == 230_000


def test_stock_decreases_after_order():
    client = TestClient(app, raise_server_exceptions=True)
    client.post("/orders", json=ORDER_BODY)
    r = client.get("/products/p-test-1")
    assert r.json()["stock"] == 4


def test_order_over_stock_rejected():
    client = TestClient(app, raise_server_exceptions=True)
    body = {**ORDER_BODY, "lines": [{"product_id": "p-test-2", "quantity": 10}]}
    r = client.post("/orders", json=body)
    assert r.status_code == 400


def test_order_sold_out_rejected():
    client = TestClient(app, raise_server_exceptions=True)
    client.post("/orders", json={**ORDER_BODY, "lines": [{"product_id": "p-test-2", "quantity": 2}]})
    r = client.post("/orders", json={**ORDER_BODY, "lines": [{"product_id": "p-test-2", "quantity": 1}]})
    assert r.status_code == 400
