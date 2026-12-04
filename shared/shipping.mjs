export const DEFAULT_SHIPPING_THRESHOLD = 1000;
export const DEFAULT_SHIPPING_FEE = 80;

export function shippingCharge(subtotal, settings = {}) {
  const threshold = Number(settings.threshold);
  const fee = Number(settings.fee);
  const safeThreshold = Number.isFinite(threshold) && threshold >= 0 ? threshold : DEFAULT_SHIPPING_THRESHOLD;
  const safeFee = Number.isFinite(fee) && fee >= 0 ? fee : DEFAULT_SHIPPING_FEE;
  return subtotal > 0 && subtotal <= safeThreshold ? safeFee : 0;
}
