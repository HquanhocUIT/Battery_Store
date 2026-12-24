// Catalog-only mode while product prices are being updated.
// Re-enabling orders also requires restoring the create_order RPC grants;
// see docs/deployment.md before changing this setting.
export const storefrontConfig = {
  onlineOrderingEnabled: false,
  showPrices: false,
};

export const orderingPausedMessage =
  "Cửa hàng đang cập nhật giá. Vui lòng liên hệ 0914 973 978 để được tư vấn và báo giá.";
