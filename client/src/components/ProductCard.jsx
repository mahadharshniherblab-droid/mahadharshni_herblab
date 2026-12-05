import { productMedia } from '../lib/product-media.js';
import { productNote } from '../lib/product-notes.js';
import SafeImage from './SafeImage.jsx';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { PRODUCT_CONTENT, productImages, imageFor } from '../data/products.js';
import Price from './Price.jsx';
import { flyToCart } from '../lib/effects.js';
import { fetchReviews } from '../api.js';
import { reviewSummary, starString } from '../lib/reviews.js';

export default function ProductCard({ id, index = 0 }) {
  const { t, lang } = useLang();
  const { addToCart, notify } = useStore();
  const navigate = useNavigate();
  const img = useRef(null);
  const [added, setAdded] = useState(false);
  const [slide, setSlide] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const dragging = useRef(false);
  const dragStartX = useRef(0);
  const dragged = useRef(false);
  const [rating, setRating] = useState({ average: 0, count: 0 });
  const p = PRODUCT_CONTENT[id];
  const c = p[lang] ?? p.en;

  // Shared across every visitor (stored on the owner's Google Sheet), so the
  // card always reflects the latest reviews rather than a cached/local figure.
  useEffect(() => {
    let cancelled = false;
    const refreshRating = () => {
      fetchReviews(p.slug)
        .then((data) => { if (!cancelled) setRating(reviewSummary(data.reviews ?? [])); })
        .catch(() => { /* Keep the last known stars if the review service is unavailable. */ });
    };
    const onVisible = () => { if (document.visibilityState === 'visible') refreshRating(); };
    setRating({ average: 0, count: 0 });
    refreshRating();
    window.addEventListener('focus', refreshRating);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', refreshRating);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [p.slug]);
  const slides = productMedia(p, id, lang);
  const cardImage = slides.find(item => item.type === 'image')?.src || imageFor(id, lang);
  const slideCount = slides.length;
  const goTo = (i) => setSlide(Math.max(0, Math.min(slideCount - 1, i)));
  const onDragStart = (e) => {
    // Nothing to swipe to (no video) - leave taps alone so the cover always opens the product.
    if (slideCount <= 1) return;
    dragging.current = true;
    dragged.current = false;
    dragStartX.current = e.clientX;
    // Keep the tap target on the cover link. Capture only after a swipe begins.
  };
  const onDragMove = (e) => {
    if (!dragging.current) return;
    let dx = e.clientX - dragStartX.current;
    // A bit of tolerance so an ordinary tap isn't mistaken for the start of a swipe.
    if (Math.abs(dx) > 12) {
      dragged.current = true;
      try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch { /* pointer already released */ }
    }
    if ((slide === 0 && dx > 0) || (slide === slideCount - 1 && dx < 0)) dx *= 0.35;
    setDragDelta(dx);
  };
  const onDragEnd = () => {
    if (!dragging.current) return;
    dragging.current = false;
    const dx = dragDelta;
    setDragDelta(0);
    if (Math.abs(dx) > 40) goTo(slide + (dx < 0 ? 1 : -1));
  };
  // A swipe that changed slides shouldn't also fire the cover photo's link.
  const onMediaClick = (e) => { if (dragged.current) { e.preventDefault(); dragged.current = false; } };

  const outOfStock = p.inStock === false;
  const add = () => {
    if (outOfStock) return;
    flyToCart(img.current);
    addToCart(id, 1);
    notify(t('fx.added', { name: c.name }), cardImage);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };
  const buyNow = () => { if (outOfStock) return; addToCart(id, 1); navigate('/cart'); };

  return (
    <article className="card" style={{ '--accent': p.accent, '--d': index * 120 + 'ms' }} data-reveal="up">
      <div className="card__slider">
        <div
          className={'card__slides' + (dragging.current ? ' is-dragging' : '')}
          style={{ '--slide': slide, '--drag': dragDelta + 'px' }}
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          onPointerCancel={onDragEnd}
        >
          {slides.map((item, i) => (
            <div className="card__slide" key={`${item.type}-${i}`}>
              {item.type === 'video' ? (
                <Link to={`/product/${p.slug}`} className="card__media" onClick={onMediaClick}>
                  <video src={item.src} autoPlay muted loop playsInline />
                </Link>
              ) : (
                <Link to={`/product/${p.slug}`} className="card__media" onClick={onMediaClick}>
                  <SafeImage ref={i === 0 ? img : undefined} src={item.src} fallbacks={productImages(id, lang)} alt={`${c.name} ${c.type}`} loading="lazy" draggable={false} className={p.cardFit === 'blend' ? 'is-blend' : undefined} />
                </Link>
              )}
            </div>
          ))}
        </div>
        {slideCount > 1 && (
          <>
            {/* A left arrow once there's a previous slide, a right arrow once
                there's a next one - so the first slide only shows "next", the
                last only shows "previous", and no arrow ever wraps around. */}
            {slide > 0 && (
              <button
                className="gallery-arrow gallery-arrow--prev"
                type="button"
                aria-label={t(slides[slide - 1]?.type === 'video' ? 'product.video' : 'product.photo')}
                onClick={() => goTo(slide - 1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            )}
            {slide < slideCount - 1 && (
              <button
                className="gallery-arrow gallery-arrow--next"
                type="button"
                aria-label={t(slides[slide + 1]?.type === 'video' ? 'product.video' : 'product.photo')}
                onClick={() => goTo(slide + 1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            )}
            <div className="card__dots">
              {slides.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  className={slide === i ? 'is-active' : undefined}
                  aria-label={t(item.type === 'video' ? 'product.video' : 'product.photo')}
                  onClick={(e) => { e.preventDefault(); goTo(i); }}
                />
              ))}
            </div>
          </>
        )}
      </div>
      {outOfStock && <p className="card__stock">{t('product.outOfStock')}</p>}
      <div className="card__body">
        <div className="card__heading">
          <h3 className="card__title">
            <Link to={`/product/${p.slug}`}>{c.name}</Link>
          </h3>
          <span className="card__size">{productNote(p, 'size', lang)}</span>
        </div>
        <Link className="card__description" to={`/product/${p.slug}`}>
        <p className="card__type">{c.type}</p>
        <div className="card__price-row">
          <Price regular={p.price} />
          <span className="card__size card__size--mobile">{productNote(p, 'size', lang)}</span>
        </div>
        <span className="card__rating-stars" role="img" aria-label={`${t('product.ratingsReviews')}: ${rating.average.toFixed(1)} / 5`}>
          {starString(rating.average)}
        </span>
        </Link>
        <div className="card__actions">
          <button className={'btn btn--primary' + (added ? ' is-added' : '')} onClick={add} disabled={outOfStock}>{added ? '✓ ' + t('product.added') : t('product.addToCart')}</button>
          <button type="button" className="btn btn--ghost" onClick={buyNow} disabled={outOfStock}>{t('product.buyNow')}</button>
        </div>
      </div>
    </article>
  );
}
