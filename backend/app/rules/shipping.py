"""Shipping fee rule.

Free shipping when subtotal >= 500_000 VND, otherwise 30_000 VND.
"""

FREE_THRESHOLD = 500_000
FLAT_FEE = 30_000


def calculate_shipping(subtotal: int) -> int:
    """Return the shipping fee in VND for the given subtotal."""
    return 0 if subtotal >= FREE_THRESHOLD else FLAT_FEE
