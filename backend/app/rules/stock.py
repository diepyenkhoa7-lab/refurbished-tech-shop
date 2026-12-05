"""Stock validation rule."""


def validate_stock(available: int, requested: int) -> None:
    """Raise ValueError when the requested quantity exceeds available stock."""
    if available <= 0:
        raise ValueError("Product is sold out.")
    if requested > available:
        raise ValueError(
            f"Only {available} unit(s) in stock, but {requested} requested."
        )
    if requested < 1:
        raise ValueError("Quantity must be at least 1.")
