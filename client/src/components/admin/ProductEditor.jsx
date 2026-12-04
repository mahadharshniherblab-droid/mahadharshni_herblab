import { productMedia } from '../../lib/product-media.js';
import SafeImage from '../SafeImage.jsx';
import { useState } from 'react';
import { adminCreateProduct, adminDeleteProduct, adminSaveProduct, adminUpload } from '../../api.js';
import { isVideoUrl, validateImage } from '../../lib/media.js';
import { videoFor } from '../../data/videos.js';

// The same two lines the product page shows when a product has no note of its own.
const DEFAULT_TAX_NOTE = 'Inclusive of all taxes';
const DEFAULT_SHIPPING_NOTE = 'Free shipping above ₹1,000 | ₹80 shipping below ₹1,000';

const englishOf = (product) => product.i18n?.en ?? {};

const newFields = () => ({
  name: '', type: '', short: '', benefits: '', howToUse: '', caution: '', price: '',
  taxNote: DEFAULT_TAX_NOTE, shippingNote: DEFAULT_SHIPPING_NOTE, inStock: true
});

const MAX_IMAGE = 8 * 1024 * 1024;
const MAX_VIDEO = 40 * 1024 * 1024;
const MAX_MEDIA = 9;

const TRANSLATION_NOTE = 'Type in English only — Tamil, Telugu and Hindi are translated automatically for customers.';

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('That file could not be read.'));
    reader.readAsDataURL(file);
  });
}

/**
 * The ordered slide list exactly as the product page builds it: cover photo, the saved
 * gallery (photos and videos) and the built-in demo clip the storefront shows for this id.
 */
function mediaOf(product) {
  return productMedia(product, product.id).filter(item => !item.src.endsWith('/logo.png')).map(item => ({ type: item.type, url: item.src }));
}

/** The saved shape: the first photo is the cover and the product page's first slide, the rest follow. */
function payloadMedia(items) {
  const cover = items.find((item) => item.type === 'image')?.url ?? '';
  const gallery = items.filter((item) => item.url !== cover).map((item) => item.url).slice(0, 8);
  return { cover, gallery };
}

// The big cover photo, its numbered thumbnails and one upload box for photos and videos.
function MediaBox({ items, onChange, token, onError }) {
  const [busy, setBusy] = useState(false);
  const [active, setActive] = useState(0);
  const current = items[Math.min(active, Math.max(0, items.length - 1))];

  async function pick(event) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (!files.length) return;
    setBusy(true);
    try {
      const added = [];
      for (const file of files) {
        const isVideo = file.type.startsWith('video/');
        if (!isVideo && !file.type.startsWith('image/')) { onError('Please choose a photo or a video.'); continue; }
        if (isVideo && file.size > MAX_VIDEO) { onError('Please choose a video under 40 MB.'); continue; }
        if (!isVideo && file.size > MAX_IMAGE) { onError('Please choose a photo under 8 MB.'); continue; }
        if (items.length + added.length >= MAX_MEDIA) { onError(`A product can show up to ${MAX_MEDIA} photos and videos.`); break; }
        const dataUrl = await readFile(file);
        if (!isVideo) await validateImage(dataUrl);
        const { url } = await adminUpload(dataUrl, token);
        added.push({ type: isVideo ? 'video' : 'image', url });
      }
      if (added.length) {
        onChange([...items, ...added]);
        setActive(items.length);
      }
    } catch (error) {
      onError(error.message);
    } finally {
      setBusy(false);
    }
  }

  const removeAt = (index) => {
    onChange(items.filter((_, i) => i !== index));
    setActive((value) => Math.max(0, Math.min(value, items.length - 2)));
  };

  return (
    <div className="admin-product__media">
      <div className="admin-product__cover">
        {current
          ? current.type === 'video'
            ? <video src={current.url} controls muted playsInline />
            : <SafeImage src={current.url} alt="" />
          : <span className="admin-product__empty">No photo or video yet</span>}
      </div>

      {items.length > 0 && (
        <div className="admin-product__thumbs">
          {items.map((item, index) => (
            <div className={'admin-product__thumb' + (current === item ? ' is-active' : '')} key={`${item.type}-${index}-${item.url}`}>
              <button type="button" className="admin-product__pick" onClick={() => setActive(index)} aria-label={`Photo or video ${index + 1}`}>
                {item.type === 'video'
                  ? <><video src={item.url} muted playsInline preload="metadata" /><span className="admin-product__play" aria-hidden="true">▶</span></>
                  : <SafeImage src={item.url} alt="" />}
              </button>
              <button type="button" className="admin-product__remove" onClick={() => removeAt(index)} aria-label={`Remove photo or video ${index + 1}`}>×</button>
              <span className="admin-product__num">{index + 1}</span>
            </div>
          ))}
        </div>
      )}

      <div className="admin-product__upload">
        <span className="admin-label">Add photos or videos (any number)</span>
        <input type="file" accept="image/*,video/*" multiple onChange={pick} disabled={busy} />
        <p className="admin-hint">
          {busy ? 'Uploading…' : 'The file is uploaded and added to this product’s slides. First slide is the cover.'}
        </p>
      </div>
    </div>
  );
}

export default function ProductEditor({ token, data, refresh, onExpired }) {
  const [adding, setAdding] = useState(false);
  const products = data.catalogue ?? [];

  return (
    <div className="admin-panel">
      <div className="admin-toolbar">
        <div>
          <h2 className="admin-h2">Herbal products</h2>
          <p className="admin-hint">
            Add, edit or delete products, with each product&rsquo;s own price. Everything saved here appears on the home
            page, the shop and the product pages. {TRANSLATION_NOTE}
          </p>
        </div>
        <button className="btn btn--gold" onClick={() => setAdding((open) => !open)}>
          {adding ? 'Close' : '+ Add product'}
        </button>
      </div>

      {adding && (
        <AddProduct
          token={token}
          onExpired={onExpired}
          onSaved={async () => { setAdding(false); await refresh(); }}
        />
      )}

      {products.map((product) => (
        <ProductForm
          key={product.id}
          product={product}
          token={token}
          refresh={refresh}
          onExpired={onExpired}
        />
      ))}

      {!products.length && <p className="admin-hint">No products yet. Use “Add product” to create the first one.</p>}
    </div>
  );
}

// Share, the two notes under the price and the detail tabs are the same fields the product page reads.
function PriceAndNotes({ taxNote, shippingNote, onTaxNote, onShippingNote }) {
  return (
    <>
      <hr className="admin-rule" />
      <h3 className="admin-h3">Price &amp; notes</h3>
      <div className="admin-product__notes">
        <div className="admin-note">
          <span className="admin-label">Share</span>
          <span className="admin-note__icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="19" r="2.6" />
              <path d="m8.3 10.7 7.4-4.4M8.3 13.3l7.4 4.4" />
            </svg>
          </span>
          <p className="admin-hint">Added automatically below the photos on the product page — nothing to set here.</p>
        </div>
        <label className="admin-field">
          <span>Tax note</span>
          <input value={taxNote} onChange={(e) => onTaxNote(e.target.value)} placeholder="Inclusive of all taxes" />
        </label>
        <label className="admin-field">
          <span>Shipping note</span>
          <input value={shippingNote} onChange={(e) => onShippingNote(e.target.value)} placeholder="Free shipping above ₹999 | ₹80 shipping" />
        </label>
      </div>
    </>
  );
}

function ProductDetails({ fields, set }) {
  return (
    <>
      <hr className="admin-rule" />
      <h3 className="admin-h3">Product details</h3>
      <label className="admin-field admin-field--wide">
        <span>Benefits (one per line)</span>
        <textarea rows="7" value={fields.benefits} onChange={(e) => set('benefits', e.target.value)} />
      </label>
      <div className="admin-product__two">
        <label className="admin-field">
          <span>How to use</span>
          <textarea rows="3" value={fields.howToUse} onChange={(e) => set('howToUse', e.target.value)} />
        </label>
        <label className="admin-field">
          <span>Cautions</span>
          <textarea rows="3" value={fields.caution} onChange={(e) => set('caution', e.target.value)} />
        </label>
      </div>
    </>
  );
}

function AddProduct({ token, onSaved, onExpired }) {
  const [fields, setFields] = useState(() => newFields());
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const set = (key, value) => setFields((all) => ({ ...all, [key]: value }));

  async function save(event) {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const { cover, gallery } = payloadMedia(items);
      await adminCreateProduct({
        ...fields,
        price: Number(fields.price),
        image: cover,
        cardImage: cover,
        gallery,
        benefits: fields.benefits.split('\n').map((line) => line.trim()).filter(Boolean)
      }, token);
      await onSaved();
    } catch (e) {
      if (e.status === 401) return onExpired();
      setError(e.message);
    } finally { setBusy(false); }
  }

  return (
    <form className="admin-card admin-product" onSubmit={save}>
      <h3 className="admin-h3">New product</h3>
      <p className="admin-hint">{TRANSLATION_NOTE}</p>

      <div className="admin-product__top">
        <MediaBox items={items} onChange={setItems} token={token} onError={setError} />
        <div className="admin-product__fields">
          <label className="admin-field">
            <span>Type</span>
            <input value={fields.type} onChange={(e) => set('type', e.target.value)} placeholder="Herbal Hair Oil" />
          </label>
          <label className="admin-field">
            <span>Name</span>
            <input value={fields.name} onChange={(e) => set('name', e.target.value)} placeholder="Keshdharshni" required />
          </label>
          <label className="admin-field">
            <span>Description</span>
            <textarea rows="5" value={fields.short} onChange={(e) => set('short', e.target.value)} />
          </label>
          <div className="admin-product__two">
            <label className="admin-field">
              <span>Size</span>
              <input value={fields.size} onChange={(e) => set('size', e.target.value)} placeholder="100 ml" />
            </label>
            <label className="admin-field">
              <span>Price (₹)</span>
              <input type="number" min="1" max="100000" value={fields.price} onChange={(e) => set('price', e.target.value)} required />
            </label>
          </div>
          <label className="admin-check">
            <input type="checkbox" checked={fields.inStock} onChange={(e) => set('inStock', e.target.checked)} />
            <span>In stock <span className="muted">(uncheck to show “out of stock” and stop new orders)</span></span>
          </label>
        </div>
      </div>

      <PriceAndNotes
        taxNote={fields.taxNote}
        shippingNote={fields.shippingNote}
        onTaxNote={(value) => set('taxNote', value)}
        onShippingNote={(value) => set('shippingNote', value)}
      />

      <ProductDetails fields={fields} set={set} />

      <div className="admin-actions">
        <button className="btn btn--primary" disabled={busy}>{busy ? 'Saving…' : 'Create product'}</button>
        {error && <span className="admin-error">{error}</span>}
      </div>
    </form>
  );
}

function ProductForm({ product, token, refresh, onExpired }) {
  const english = englishOf(product);
  const [items, setItems] = useState(() => mediaOf(product));
  const [fields, setFields] = useState(() => ({
    name: english.name ?? '',
    type: english.type ?? '',
    short: english.short ?? '',
    benefits: (english.benefits ?? []).join('\n'),
    howToUse: english.howToUse ?? '',
    caution: english.caution ?? '',
    size: product.size ?? '',
    price: product.price ?? 399,
    taxNote: product.taxNote || DEFAULT_TAX_NOTE,
    shippingNote: product.shippingNote || DEFAULT_SHIPPING_NOTE,
    inStock: product.inStock !== false
  }));
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [demoRemoved, setDemoRemoved] = useState(product.hideDemoVideo === true);
  const demo = videoFor(product.id);

  const set = (key, value) => setFields((all) => ({ ...all, [key]: value }));

  // Removing the built-in demo clip has to be remembered, otherwise the site would show it again.
  const changeItems = (next) => {
    if (demo && !next.some((item) => item.url === demo)) setDemoRemoved(true);
    setItems(next);
  };

  async function save(event) {
    event.preventDefault();
    setBusy(true); setStatus(''); setError('');
    try {
      const { cover, gallery } = payloadMedia(items);
      const result = await adminSaveProduct(product.id, {
        hideDemoVideo: demoRemoved,
        size: fields.size,
        price: Number(fields.price),
        inStock: fields.inStock,
        taxNote: fields.taxNote,
        shippingNote: fields.shippingNote,
        cardImage: cover,
        images: { en: cover },
        gallery,
        i18n: {
          en: {
            name: fields.name,
            type: fields.type,
            short: fields.short,
            howToUse: fields.howToUse,
            caution: fields.caution,
            benefits: fields.benefits.split('\n').map((line) => line.trim()).filter(Boolean)
          }
        }
      }, token);
      await refresh();
      setStatus(result.translated
        ? 'Saved and translated. Reload the website to see the change.'
        : 'Saved. Automatic translation did not fully succeed - some languages may still show English. Try saving again in a minute.');
    } catch (e) {
      if (e.status === 401) return onExpired();
      setError(e.message);
    } finally { setBusy(false); }
  }

  async function remove() {
    if (!window.confirm(`Delete “${english.name || product.id}” from the website?`)) return;
    setBusy(true); setStatus(''); setError('');
    try {
      await adminDeleteProduct(product.id, token);
      await refresh();
    } catch (e) {
      if (e.status === 401) return onExpired();
      setError(e.message);
      setBusy(false);
    }
  }

  return (
    <details className="admin-item">
      <summary>
        <span className="admin-item__thumb">
          {items[0]
            ? items[0].type === 'video'
              ? <video src={items[0].url} muted playsInline preload="metadata" />
              : <SafeImage src={items[0].url} alt="" />
            : <span className="admin-item__noimg">no picture</span>}
        </span>
        {english.name || product.id}{' '}
        <span className="muted">· {fields.size || 'no size'} · ₹{fields.price}</span>
        {fields.inStock === false && <span className="admin-badge">Out of stock</span>}
      </summary>

      <form className="admin-form admin-product" onSubmit={save}>
        <div className="admin-product__top">
          <MediaBox items={items} onChange={changeItems} token={token} onError={setError} />
          <div className="admin-product__fields">
            <label className="admin-field">
              <span>Type</span>
              <input value={fields.type} onChange={(e) => set('type', e.target.value)} />
            </label>
            <label className="admin-field">
              <span>Name</span>
              <input value={fields.name} onChange={(e) => set('name', e.target.value)} placeholder="Keshdharshni" required />
            </label>
            <label className="admin-field">
              <span>Description</span>
              <textarea rows="5" value={fields.short} onChange={(e) => set('short', e.target.value)} />
            </label>
            <div className="admin-product__two">
              <label className="admin-field">
                <span>Size</span>
                <input value={fields.size} onChange={(e) => set('size', e.target.value)} />
              </label>
              <label className="admin-field">
                <span>Price (₹)</span>
                <input type="number" min="1" max="100000" value={fields.price} onChange={(e) => set('price', e.target.value)} required />
              </label>
            </div>
            <label className="admin-check">
              <input type="checkbox" checked={fields.inStock} onChange={(e) => set('inStock', e.target.checked)} />
              <span>In stock <span className="muted">(uncheck to show “out of stock” and stop new orders)</span></span>
            </label>
          </div>
        </div>

        <PriceAndNotes
          taxNote={fields.taxNote}
          shippingNote={fields.shippingNote}
          onTaxNote={(value) => set('taxNote', value)}
          onShippingNote={(value) => set('shippingNote', value)}
        />

        <ProductDetails fields={fields} set={set} />

        <div className="admin-actions">
          <button className="btn btn--primary" disabled={busy}>{busy ? 'Saving…' : 'Save product'}</button>
          <button type="button" className="btn btn--danger" onClick={remove} disabled={busy}>Delete product</button>
          {status && <span className="admin-status">{status}</span>}
          {error && <span className="admin-error">{error}</span>}
        </div>
      </form>
    </details>
  );
}
