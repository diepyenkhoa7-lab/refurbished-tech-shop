"""Product CRUD routes."""
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.engine import Connection
from backend.app.db import get_conn, products

router = APIRouter(prefix="/products", tags=["products"])


class ProductIn(BaseModel):
    name: str
    category: str
    grade: str
    battery: Optional[int] = None
    price: int
    stock: int
    description: Optional[str] = None
    image: Optional[str] = None


def row_to_dict(row) -> dict:
    return dict(row._mapping)


@router.get("")
def list_products(conn: Connection = Depends(get_conn)):
    rows = conn.execute(select(products)).fetchall()
    return [row_to_dict(r) for r in rows]


@router.get("/{product_id}")
def get_product(product_id: str, conn: Connection = Depends(get_conn)):
    row = conn.execute(
        select(products).where(products.c.id == product_id)
    ).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Product not found")
    return row_to_dict(row)


@router.post("", status_code=201)
def create_product(body: ProductIn, conn: Connection = Depends(get_conn)):
    import uuid
    new_id = "p" + uuid.uuid4().hex[:8]
    conn.execute(products.insert().values(id=new_id, **body.model_dump()))
    conn.commit()
    row = conn.execute(
        select(products).where(products.c.id == new_id)
    ).fetchone()
    return row_to_dict(row)


@router.put("/{product_id}")
def update_product(
    product_id: str, body: ProductIn, conn: Connection = Depends(get_conn)
):
    result = conn.execute(
        products.update()
        .where(products.c.id == product_id)
        .values(**body.model_dump())
    )
    conn.commit()
    if result.rowcount == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    row = conn.execute(
        select(products).where(products.c.id == product_id)
    ).fetchone()
    return row_to_dict(row)
