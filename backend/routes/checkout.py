"""Checkout validation endpoints for the storefront."""

from fastapi import APIRouter

from backend.schemas.order import CreateOrderRequest, OrderValidationResponse


router = APIRouter(prefix="/api", tags=["checkout"])

PAYMENT_METHODS = [
    {
        "code": "momo",
        "label": "MoMo",
        "description": "Thanh toán online qua ví MoMo.",
        "status": "pending_configuration",
    },
    {
        "code": "bank_transfer",
        "label": "Chuyển khoản ngân hàng",
        "description": "Admin xác nhận thủ công sau khi nhận được chuyển khoản.",
        "status": "manual_confirmation",
    },
    {
        "code": "cod",
        "label": "Thanh toán khi nhận hàng",
        "description": "Thanh toán trực tiếp cho đơn vị giao hàng.",
        "status": "manual_confirmation",
    },
]


@router.get("/payment-methods")
def payment_methods() -> list[dict[str, str]]:
    """List Phase 1 payment methods and their current integration status."""

    return PAYMENT_METHODS


@router.post("/orders/validate", response_model=OrderValidationResponse)
def validate_order(payload: CreateOrderRequest) -> OrderValidationResponse:
    """Validate checkout shape before the transactional order write."""

    return OrderValidationResponse(
        valid=True,
        item_count=len(payload.items),
        payment_method=payload.payment_method,
        persistence="review_only",
        message="Thông tin checkout hợp lệ. Có thể gửi đơn để cửa hàng kiểm tra lần cuối.",
    )
