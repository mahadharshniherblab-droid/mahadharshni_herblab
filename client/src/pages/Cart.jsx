import { productNote } from '../lib/product-notes.js';
import { getShippingSettings } from '../lib/content.js';
import SafeImage from '../components/SafeImage.jsx';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { PRODUCT_CONTENT, productImages, imageFor } from '../data/products.js';
import { fetchQuote } from '../api.js';
import CheckoutSteps from '../components/CheckoutSteps.jsx';
import { cartLinePrice } from '../lib/cart-quote.js';

export default function Cart() {
  const { t, lang } = useLang();
  const { state: checkoutState } = useLocation();
  const { cart, setQty, removeFromCart } = useStore();
  const [quote, setQuote] = useState(null);
  const [quoteError, setQuoteError] = useState(false);
  const [quoteAttempt, setQuoteAttempt] = useState(0);

  useEffect(() => {
    if (!cart.length) { setQuote(null); return; }
    let cancelled = false;
    setQuote(null);
    setQuoteError(false);
    fetchQuote(cart)
      .then((q) => { if (!cancelled) setQuote(q); })
      .catch((error) => { if (!cancelled) setQuoteError(error.message); });
    return () => { cancelled = true; };
  }, [cart, quoteAttempt]);

  if (!cart.length) {
    return (
      <section className="section container center cart-empty">
        <div className="cart-empty__icon" aria-hidden="true">🛒</div>
        <h1 className="checkout-page-title">{t('cart.title')}</h1>
        <p>{t('cart.empty')}</p>
        <Link className="btn btn--primary" to="/shop">{t('cart.continue')}</Link>
      </section>
    );
  }

  const lineFor = (id) => quote?.lines.find((l) => l.productId === id);

  return (
    <section className="section">
      <CheckoutSteps current="bag" />
      <div className="container cart">
        <div className="cart__items">
          <h1 className="checkout-page-title">{t('cart.title')}</h1>
          {cart.map((item) => {
            const p = PRODUCT_CONTENT[item.productId];
            if (!p) return <div className="cart-row" key={item.productId}>
              <p>{t('product.notFound')}</p>
              <button className="link-btn" onClick={() => removeFromCart(item.productId)}>{t('cart.remove')}</button>
            </div>;
            const c = p[lang] ?? p.en;
            const line = lineFor(item.productId);
            const itemPrice = cartLinePrice(p, item.qty, line);
            return (
              <div className="cart-row" key={item.productId} data-reveal="left">
                <SafeImage src={p.cardImage || imageFor(item.productId, lang)} fallbacks={productImages(item.productId, lang)} alt={c.name} />
                <div className="cart-row__info">
                  <Link to={`/product/${p.slug}`}><strong>{c.name}</strong> {c.type}</Link>
                  <small className="muted">{productNote(p, 'size', lang)}</small>
                  <div className="qty qty--small">
                    <button onClick={() => setQty(item.productId, item.qty - 1)} aria-label="-">−</button>
                    <span key={item.qty} className="qty__num">{item.qty}</span>
                    <button onClick={() => setQty(item.productId, item.qty + 1)} aria-label="+">+</button>
                  </div>
                </div>
                <div className="cart-row__price">
                  {itemPrice !== null ? (
                    <strong>₹{itemPrice}</strong>
                  ) : <span className="muted">{t(p.inStock === false ? 'product.outOfStock' : quoteError || quote?.invalid ? 'cart.unavailable' : 'cart.loading')}</span>}
                  <button className="link-btn" onClick={() => removeFromCart(item.productId)}>{t('cart.remove')}</button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="cart__summary" data-reveal="right">
          {quote && !quote.invalid ? (
            <>
              <div className="sum-row"><span>{t('cart.mrpTotal')}</span><span>₹{quote.mrpTotal}</span></div>
              {quote.discount > 0 && <div className="sum-row sum-row--save"><span>{t(quote.discountType === 'seasonal' ? 'cart.seasonalDiscount' : 'cart.discount')}{quote.percent > 0 && ` (${quote.percent}%)`}</span><span>− ₹{quote.discount}</span></div>}
              <div className="sum-row"><span>{t('cart.shipping')}</span><span>{quote.shipping ? `₹${quote.shipping}` : t('cart.free')}</span></div>
              <p className="shipping-note">{t('shippingPolicy', { threshold: getShippingSettings().threshold.toLocaleString('en-IN'), fee: getShippingSettings().fee })}</p>
               {quote.firstOrderEstimate && <p className="muted small">{t('cart.firstOrderEstimate')}</p>}
              <div className="sum-row sum-row--total"><span>{t('cart.total')}</span><span>₹{quote.total}</span></div>
            </>
          ) : <p className="muted" role="status">{t(quote?.invalid ? 'cart.invalidItems' : quoteError ? 'cart.priceRetryHint' : 'cart.loading')}</p>}
          {quoteError && <button className="btn btn--primary" onClick={() => setQuoteAttempt(n => n + 1)}>↻ {({en:'Retry prices',ta:'மீண்டும் முயற்சி',te:'మళ్లీ ప్రయత్నించండి',hi:'फिर कोशिश करें'})[lang]}</button>}
          <Link className="btn btn--gold btn--lg btn--block btn--shine" to="/checkout/address" state={{ ...checkoutState, fromCart: true }} aria-disabled={!quote || quote.invalid} onClick={event => { if (!quote || quote.invalid) event.preventDefault(); }}>
            {t('cart.checkout')}
          </Link>
          <Link className="link-btn" to="/shop">{t('cart.continue')}</Link>
        </aside>
      </div>
    </section>
  );
}
