// Item rows show the saved catalogue price while the server verifies the final total.
export function cartLinePrice(product, quantity, quotedLine) {
  if (Number.isFinite(quotedLine?.lineTotal) && quotedLine.lineTotal >= 0) return quotedLine.lineTotal;
  const price = Number(product?.price);
  const qty = Number(quantity);
  if (product?.price == null || !Number.isFinite(price) || price <= 0 || !Number.isInteger(qty) || qty < 1 || qty > 20) return null;
  return Math.round(price) * qty;
}

export async function requestCartQuote(send, pause = () => new Promise(resolve => setTimeout(resolve, 500))) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try { return await send(); }
    catch (error) {
      // A removed/out-of-stock item should not hide the other items' valid prices.
      if (error.status === 400 && Array.isArray(error.data?.lines) && Array.isArray(error.data?.errors)) {
        return { ...error.data, invalid: true };
      }
      if (attempt || (error.status && error.status < 500)) throw error;
      await pause();
    }
  }
}
