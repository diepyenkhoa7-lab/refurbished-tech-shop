"""Tests for the shipping fee rule."""
import pytest
from backend.app.rules.shipping import calculate_shipping, FREE_THRESHOLD, FLAT_FEE


def test_free_shipping_at_threshold():
    assert calculate_shipping(FREE_THRESHOLD) == 0


def test_free_shipping_above_threshold():
    assert calculate_shipping(FREE_THRESHOLD + 1) == 0
    assert calculate_shipping(1_000_000) == 0


def test_flat_fee_below_threshold():
    assert calculate_shipping(FREE_THRESHOLD - 1) == FLAT_FEE
    assert calculate_shipping(0) == FLAT_FEE
    assert calculate_shipping(100_000) == FLAT_FEE


def test_flat_fee_value():
    assert FLAT_FEE == 30_000


def test_free_threshold_value():
    assert FREE_THRESHOLD == 500_000
