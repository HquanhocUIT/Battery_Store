const orderStatuses: Record<string, string> = {
  pending: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  packing: "Đang chuẩn bị",
  shipping: "Đang giao",
  completed: "Hoàn tất",
  cancelled: "Đã hủy",
};

const paymentStatuses: Record<string, string> = {
  pending: "Chờ thanh toán",
  paid: "Đã thanh toán",
  failed: "Thanh toán thất bại",
  refunded: "Đã hoàn tiền",
};

const paymentMethods: Record<string, string> = {
  momo: "MoMo",
  bank_transfer: "Chuyển khoản",
  cod: "Thanh toán khi nhận hàng",
};

export function orderStatusLabel(value: string) {
  return orderStatuses[value] ?? "Đang cập nhật";
}

export function paymentStatusLabel(value: string) {
  return paymentStatuses[value] ?? "Đang cập nhật";
}

export function paymentMethodLabel(value: string) {
  return paymentMethods[value] ?? "Đang cập nhật";
}
