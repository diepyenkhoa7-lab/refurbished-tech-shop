"""Order routes."""
import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.engine import Connection
from backend.app.db import get_conn, orders, order_lines, products
from backend.app.rules.shipping import calculate_shipping
from backend.app.rules.stock import validate_stock

router = APIRouter(prefix="/orders", tags=["orders"])


class OrderLineIn(BaseModel):
    product_id: str
    quantity: int


class OrderIn(BaseModel):
    customer_name: str
    customer_phone: str
    customer_email: str
    customer_address: str
    lines: List[OrderLineIn]


def row_to_dict(row) -> dict:
    return dict(row._mapping)


@router.get("")
def list_orders(conn: Connection = Depends(get_conn)):
    order_rows = conn.execute(
        select(orders).order_by(orders.c.created_at.desc())
    ).fetchall()
    result = []
    for o in order_rows:
        d = row_to_dict(o)
        line_rows = conn.execute(
            select(order_lines).where(order_lines.c.order_id == o.id)
        ).fetchall()
        d["lines"] = [row_to_dict(l) for l in line_rows]
        result.append(d)
    return result


@router.post("", status_code=201)
def create_order(body: OrderIn, conn: Connection = Depends(get_conn)):
    # Validate & compute
    subtotal = 0
    resolved_lines = []
    for line in body.lines:
        prod_row = conn.execute(
            select(products).where(products.c.id == line.product_id)
        ).fetchone()
        if not prod_row:
            raise HTTPException(status_code=404, detail=f"Product {line.product_id} not found")
        prod = row_to_dict(prod_row)
        try:
            validate_stock(prod["stock"], line.quantity)
        except ValueError as e:
            raise HTTPException(status_code=400, detail=str(e))
        subtotal += prod["price"] * line.quantity
        resolved_lines.append({
            "product_id": line.product_id,
            "product_name": prod["name"],
            "unit_price": prod["price"],
            "quantity": line.quantity,
            "stock": prod["stock"],
        })

    shipping_fee = calculate_shipping(subtotal)
    total = subtotal + shipping_fee
    order_id = "ORD-" + uuid.uuid4().hex[:8].upper()

    conn.execute(orders.insert().values(
        id=order_id,
        customer_name=body.customer_name,
        customer_phone=body.customer_phone,
        customer_email=body.customer_email,
        customer_address=body.customer_address,
        subtotal=subtotal,
        shipping_fee=shipping_fee,
        total=total,
        status="New",
    ))

    for rl in resolved_lines:
        conn.execute(order_lines.insert().values(
            order_id=order_id,
            product_id=rl["product_id"],
            product_name=rl["product_name"],
            unit_price=rl["unit_price"],
            quantity=rl["quantity"],
        ))
        conn.execute(
            products.update()
            .where(products.c.id == rl["product_id"])
            .values(stock=rl["stock"] - rl["quantity"])
        )

    conn.commit()
    return {"order_id": order_id, "total": total, "shipping_fee": shipping_fee, "subtotal": subtotal}
