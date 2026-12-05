"""Tests for the stock validation rule."""
import pytest
from backend.app.rules.stock import validate_stock


def test_valid_purchase():
    validate_stock(available=5, requested=3)  # should not raise


def test_exact_stock():
    validate_stock(available=3, requested=3)  # should not raise


def test_sold_out_raises():
    with pytest.raises(ValueError, match="sold out"):
        validate_stock(available=0, requested=1)


def test_over_stock_raises():
    with pytest.raises(ValueError, match="Only 2"):
        validate_stock(available=2, requested=5)


def test_zero_quantity_raises():
    with pytest.raises(ValueError, match="at least 1"):
        validate_stock(available=5, requested=0)


def test_negative_quantity_raises():
    with pytest.raises(ValueError, match="at least 1"):
        validate_stock(available=5, requested=-1)
