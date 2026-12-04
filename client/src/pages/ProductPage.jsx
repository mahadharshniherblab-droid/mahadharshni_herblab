import { productMedia } from '../lib/product-media.js';
import { productNote } from '../lib/product-notes.js';
import SafeImage from '../components/SafeImage.jsx';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { PRODUCT_CONTENT, PRODUCT_ORDER, findBySlug, productImages, imageFor } from '../data/products.js';
import Price from '../components/Price.jsx';
import { flyToCart } from '../lib/effects.js';
import { isVideoUrl } from '../lib/media.js';
import { reviewSummary, starString } from '../lib/reviews.js';
import { fetchReviews, submitReview } from '../api.js';

const REVIEW_LOCALES = { en: 'en-IN', ta: 'ta-IN', te: 'te-IN', hi: 'hi-IN' };

function reviewDate(value, lang) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(REVIEW_LOCALES[lang] ?? 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const { addToCart, notify } = useStore();
  const img = useRef(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState('benefits');
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewPosting, setReviewPosting] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewPosted, setReviewPosted] = useState(false);
  const [dragDelta, setDragDelta] = useState(0);
  const dragging = useRef(false);
  const dragStartX = useRef(0);
  // Frame grabbed from each video's own footage, keyed by its src, so the
  // thumbnail shows what's actually in the clip instead of a product photo.
  const [videoFrames, setVideoFrames] = useState({});

  const id = findBySlug(slug);

  // A fresh product (navigating from one product page straight to another)
  // should always start on the photo, not wherever the last product's slider was.
  useEffect(() => {
    setSlide(0);
    setTab('benefits');
    setReviews([]);
    setReviewRating(0);
    setReviewText('');
    setReviewError('');
    setReviewPosted(false);
  }, [id, slug]);

  // Reviews are shared across every visitor (stored on the owner's Google Sheet),
  // so load this product's list from the API rather than the browser's own storage.
  useEffect(() => {
    let cancelled = false;
    fetchReviews(slug)
      .then((data) => { if (!cancelled) setReviews(data.reviews ?? []); })
      .catch(() => { /* leave the list empty - the summary/form still work */ });
    return () => { cancelled = true; };
  }, [slug]);

  if (!id) {
    return (
      <section className="section container center">
        <h1>{t('product.notFound')}</h1>
        <Link className="btn btn--primary" to="/shop">{t('product.backToShop')}</Link>
      </section>
    );
  }

  const p = PRODUCT_CONTENT[id];
  const c = p[lang] ?? p.en;
  const others = PRODUCT_ORDER.filter((o) => o !== id);
  const primaryImage = imageFor(id, lang);
  const slides = productMedia(p, id, lang);
  const videoPoster = slides.find(item => item.type === 'image')?.src || primaryImage;
  const slideCount = slides.length;

  // Grab one real frame from each video so its thumbnail/poster shows actual
  // footage instead of repeating a product photo. Runs once per unique video
  // src; a capture that fails (e.g. a blocked format) just leaves that video
  // showing the product-photo fallback, so nothing breaks either way.
  const videoSrcKey = slides.filter((s) => s.type === 'video').map((s) => s.src).join('|');
  useEffect(() => {
    const srcs = videoSrcKey ? [...new Set(videoSrcKey.split('|'))] : [];
    const pending = srcs.filter((src) => !videoFrames[src]);
    if (!pending.length) return;
    let cancelled = false;
    const cleanups = pending.map((src) => {
      const v = document.createElement('video');
      v.muted = true;
      v.playsInline = true;
      v.preload = 'metadata';
      v.crossOrigin = 'anonymous';
      const capture = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = v.videoWidth || 320;
          canvas.height = v.videoHeight || 320;
          canvas.getContext('2d').drawImage(v, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          if (!cancelled) setVideoFrames((prev) => (prev[src] ? prev : { ...prev, [src]: dataUrl }));
        } catch { /* capture failed - the product photo stays as the thumbnail */ }
      };
      const onLoadedData = () => {
        // A tiny seek avoids an all-black first frame on some encodes.
        try { v.currentTime = Math.min(0.15, (v.duration || 1) / 2); } catch { capture(); }
      };
      v.addEventListener('loadeddata', onLoadedData);
      v.addEventListener('seeked', capture);
      v.src = src;
      v.load();
      return () => {
        v.removeEventListener('loadeddata', onLoadedData);
        v.removeEventListener('seeked', capture);
      };
    });
    return () => { cancelled = true; cleanups.forEach((fn) => fn()); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoSrcKey]);

  const goTo = (i) => setSlide(Math.max(0, Math.min(slideCount - 1, i)));
  const onDragStart = (e) => {
    dragging.current = true;
    dragStartX.current = e.clientX;
    try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch { /* pointer already released */ }
  };
  const onDragMove = (e) => {
    if (!dragging.current) return;
    let dx = e.clientX - dragStartX.current;
    // Resist dragging past the first or last slide instead of letting it slide away freely.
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

  const add = () => {
    if (p.inStock === false) return;
    flyToCart(img.current);
    addToCart(id, qty);
    notify(t('fx.added', { name: (qty > 1 ? qty + ' × ' : '') + c.name }), imageFor(id, lang));
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };
  const buyNow = () => { if (p.inStock === false) return; addToCart(id, qty); navigate('/cart'); };

  const reviewStats = reviewSummary(reviews);
  const postReview = async () => {
    if (!reviewRating) { setReviewError(t('product.pickStars')); return; }
    if (!reviewText.trim()) { setReviewError(t('product.writeSomething')); return; }
    setReviewError('');
    setReviewPosting(true);
    try {
      const { review } = await submitReview(slug, {
        name: reviewName.trim() || t('product.anonymous'),
        rating: reviewRating,
        text: reviewText.trim()
      });
      setReviews((prev) => [review, ...prev]);
      setReviewName('');
      setReviewRating(0);
      setReviewText('');
      setReviewPosted(true);
    } catch (error) {
      setReviewError(error.message || t('product.writeSomething'));
    } finally {
      setReviewPosting(false);
    }
  };
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: c.name, url }); } catch { /* user cancelled */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      notify(t('product.linkCopied'));
    }
  };

  return (
    <>
      <section className="section pdp-crumbs-section">
        <div className="container">
          <nav className="pdp-crumbs" aria-label="Breadcrumb">
            <Link to="/">{t('nav.home')}</Link>
            <span aria-hidden="true">›</span>
            <Link to="/shop">{t('nav.shop')}</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{c.name}</span>
          </nav>
        </div>
      </section>

      <section className="section pdp-tabs-section">
        <div className="container pdp" style={{ '--accent': p.accent }}>
          <div className="pdp__media" data-reveal="left">
            <div className="pdp__slider">
              <div
                className={'pdp__slides' + (dragging.current ? ' is-dragging' : '')}
                style={{ '--slide': slide, '--drag': dragDelta + 'px' }}
                onPointerMove={onDragMove}
                onPointerDown={onDragStart}
                onPointerUp={onDragEnd}
                onPointerCancel={onDragEnd}
              >
                {slides.map((item, i) => (
                  <div className="pdp__slide" key={`${item.type}-${i}`}>
                    {item.type === 'video' ? (
                      <video src={item.src} poster={videoFrames[item.src] || videoPoster} preload="metadata" autoPlay muted loop playsInline controls />
                    ) : (
                      <SafeImage ref={i === 0 ? img : undefined} className={'pdp__photo' + (p.cardFit === 'blend' ? ' is-blend' : '')} src={item.src} fallbacks={productImages(id, lang)} alt={`${c.name} ${c.type}`} draggable={false} />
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
                </>
              )}
            </div>

            {slideCount > 1 && (
              <div className="pdp__thumbs">
                {slides.map((item, i) => (
                  <button
                    key={`${item.type}-${i}`}
                    type="button"
                    className={'pdp__thumb' + (slide === i ? ' is-active' : '')}
                    aria-label={t(item.type === 'video' ? 'product.video' : 'product.photo')}
                    onClick={() => goTo(i)}
                  >
                    {item.type === 'video' ? (
                      <>
                        <SafeImage src={videoFrames[item.src] || videoPoster} alt="" draggable={false} />
                        <svg className="pdp__thumb-play" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                      </>
                    ) : (
                      <SafeImage src={item.src} fallbacks={productImages(id, lang)} alt="" draggable={false} />
                    )}
                  </button>
                ))}
              </div>
            )}

            <button type="button" className="pdp__share-btn" onClick={share} aria-label={t('product.share')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="18" cy="5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="19" r="2.6" />
                <path d="m8.3 10.7 7.4-4.4M8.3 13.3l7.4 4.4" />
              </svg>
            </button>
          </div>
          <div className="pdp__info" data-reveal="right">
            <p className="pdp__brand">{c.type}</p>
            <h1>{c.name}</h1>
            <p className="pdp__description">{c.short}</p>
            <p className="pdp__size">{t('product.size')}: <strong>{productNote(p, 'size', lang)}</strong></p>
            <Price large regular={p.price} />
            <button
              type="button"
              className="pdp__rating"
              onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            >
              <span className="pdp__rating-stars" aria-hidden="true">{starString(reviewStats.average)}</span>
              <strong>{reviewStats.average.toFixed(1)}</strong>
              <span className="pdp__rating-count">({reviewStats.count})</span>
            </button>
            <small className="muted">{productNote(p, 'taxNote', lang)}</small>

            {p.inStock === false ? (
              <p className="pdp__stock-out">{t('product.outOfStock')}</p>
            ) : (
              <div className="pdp__buy">
                <div className="qty" aria-label={t('product.qty')}>
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="-">−</button>
                  <span key={qty} className="qty__num">{qty}</span>
                  <button onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="+">+</button>
                </div>
                <button className={'btn btn--primary btn--lg' + (added ? ' is-added' : '')} onClick={add}>{added ? '✓ ' + t('product.added') : t('product.addToCart')}</button>
                <button className="btn btn--gold btn--lg btn--shine" onClick={buyNow}>{t('product.buyNow')}</button>
              </div>
            )}
            <p className="shipping-note">{productNote(p, 'shippingNote', lang)}</p>

          </div>
        </div>

        <div className="container">
          <h2 className="section__title section__title--sm section__title--left pdp__tabs-heading">
            <button type="button" className="section__title--arrow-btn" onClick={() => setDetailsOpen((o) => !o)} aria-expanded={detailsOpen}>
              {t('product.details')}
              <svg className={'section__title-caret' + (detailsOpen ? ' is-open' : '')} aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M4 8.5 L12 15.5 L20 8.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          </h2>
          <div className="pdp__tabs" data-reveal="">
            <div className={'pdp__tabs-content' + (detailsOpen ? '' : ' is-collapsed')}>
              <div className="pdp__tabs-nav" role="tablist">
                <button type="button" role="tab" aria-selected={tab === 'benefits'} className={tab === 'benefits' ? 'is-active' : ''} onClick={() => setTab('benefits')}>{t('product.benefits')}</button>
                <button type="button" role="tab" aria-selected={tab === 'howToUse'} className={tab === 'howToUse' ? 'is-active' : ''} onClick={() => setTab('howToUse')}>{t('product.howToUse')}</button>
                <button type="button" role="tab" aria-selected={tab === 'caution'} className={tab === 'caution' ? 'is-active' : ''} onClick={() => setTab('caution')}>{t('product.caution')}</button>
              </div>
              <div className="pdp__tabs-panel" role="tabpanel">
                {tab === 'benefits' && <ul className="ticks">{c.benefits.map((b) => <li key={b}>{b}</li>)}</ul>}
                {tab === 'howToUse' && <p>{c.howToUse}</p>}
                {tab === 'caution' && <p>{c.caution}</p>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" data-reveal="" id="reviews">
        <div className="container">
          <h2 className="section__title section__title--sm section__title--left reviews-card__heading">
            <button type="button" className="section__title--arrow-btn" onClick={() => setReviewsOpen((o) => !o)} aria-expanded={reviewsOpen}>
              {t('product.ratingsReviews')}
              <svg className={'section__title-caret' + (reviewsOpen ? ' is-open' : '')} aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M4 8.5 L12 15.5 L20 8.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          </h2>
          <div className="reviews-card">
            <div className={'reviews-card__body' + (reviewsOpen ? '' : ' is-collapsed')}>
              <div className="reviews">
                <div className="reviews__summary">
                  <div className="reviews__score">{reviewStats.average.toFixed(1)}</div>
                  <div className="reviews__stars" aria-hidden="true">{starString(reviewStats.average)}</div>
                  <p className="reviews__count">{t('product.basedOnReviews', { count: reviewStats.count })}</p>
                </div>
                <div className="reviews__bars">
                  {[5, 4, 3, 2, 1].map((n) => (
                    <div className="reviews__bar-row" key={n}>
                      <span className="reviews__bar-label">{n}★</span>
                      <span className="reviews__bar">
                        <span style={{ width: `${reviewStats.count ? Math.round((reviewStats.counts[n] / reviewStats.count) * 100) : 0}%` }} />
                      </span>
                      <span className="reviews__bar-count">{reviewStats.counts[n]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {reviews.length > 0 ? (
                <ul className="review-list">
                  {reviews.map((review) => (
                    <li className="review" key={review.id}>
                      <div className="review__head">
                        <strong className="review__name">{review.name || t('product.anonymous')}</strong>
                        <span className="review__badge">{t('product.verifiedBuyer')}</span>
                        <time className="review__date" dateTime={review.date}>{reviewDate(review.date, lang)}</time>
                      </div>
                      <div className="review__stars" aria-label={`${review.rating} / 5`}>{starString(review.rating)}</div>
                      <p className="review__text">{review.text}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="reviews__empty muted">{t('product.beFirstReview', { name: c.name })}</p>
              )}

              <div className="reviews__write">
                <h3>{t('product.writeReview')}</h3>
                <p className="muted">{t('product.tapToRate')}</p>
                <div className="reviews__star-input" role="radiogroup" aria-label={t('product.writeReview')}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={reviewRating === n}
                      aria-label={`${n} / 5`}
                      className={n <= reviewRating ? 'is-on' : undefined}
                      onClick={() => { setReviewRating(n); setReviewError(''); }}
                    >★</button>
                  ))}
                </div>
                <label className="reviews__field-label" htmlFor="pdp-review-name">{t('product.yourName')}</label>
                <input
                  id="pdp-review-name"
                  className="reviews__name-input"
                  value={reviewName}
                  maxLength="40"
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder={t('product.yourName')}
                />
                <label className="reviews__field-label" htmlFor="pdp-review-text">{t('product.yourReview')}</label>
                <textarea
                  id="pdp-review-text"
                  placeholder={t('product.reviewPlaceholder', { name: c.name })}
                  value={reviewText}
                  onChange={(e) => { setReviewText(e.target.value); setReviewError(''); }}
                />
                <div className="reviews__post">
                  <button type="button" className="btn btn--primary" onClick={postReview} disabled={reviewPosting}>{reviewPosting ? t('product.posting') : t('product.postReview')}</button>
                  {reviewError && <span className="admin-error">{reviewError}</span>}
                  {reviewPosted && <span className="reviews__thanks">{t('product.reviewThanks')}</span>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint pdp-related-section">
        <div className="container">
          <h2 className="section__title section__title--sm section__title--left">{t('product.customersViewed')}</h2>
          <div className="related-grid">
            {others.map((o) => {
              const op = PRODUCT_CONTENT[o];
              const oc = op[lang] ?? op.en;
              return (
                <Link key={o} to={`/product/${op.slug}`} className="related-card">
                  <span className="related-card__media">
                    <SafeImage src={op.cardImage || imageFor(o, lang)} fallbacks={productImages(o, lang)} alt={oc.name} className={op.cardFit === 'blend' ? 'is-blend' : undefined} />
                  </span>
                  <small className="related-card__type">{oc.type}</small>
                  <strong className="related-card__name">{oc.name}</strong>
                  <Price regular={op.price} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
