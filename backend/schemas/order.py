"""Checkout contracts shared by the frontend and the API layer."""

from typing import Literal

from pydantic import BaseModel, Field


PaymentMethod = Literal["momo", "bank_transfer", "cod"]


class OrderItemInput(BaseModel):
    """A product reference and quantity selected in the browser cart."""

    product_id: str = Field(min_length=1, max_length=100)
    quantity: int = Field(ge=1, le=99)


class ShippingAddressInput(BaseModel):
    """Customer delivery details collected during checkout."""

    full_name: str = Field(min_length=2, max_length=120)
    phone: str = Field(pattern=r"^0\d{9,10}$")
    email: str | None = Field(default=None, max_length=254)
    address_line: str = Field(min_length=5, max_length=300)
    ward: str = Field(min_length=2, max_length=120)
    district: str = Field(min_length=2, max_length=120)
    province: str = Field(min_length=2, max_length=120)


class CreateOrderRequest(BaseModel):
    """Validated order payload sent to the transactional checkout function."""

    items: list[OrderItemInput] = Field(min_length=1, max_length=100)
    shipping_address: ShippingAddressInput
    payment_method: PaymentMethod
    note: str | None = Field(default=None, max_length=1000)


class OrderValidationResponse(BaseModel):
    """Result returned by the lightweight pre-submit review endpoint."""

    valid: bool
    item_count: int
    payment_method: PaymentMethod
    persistence: Literal["review_only"]
    message: str
