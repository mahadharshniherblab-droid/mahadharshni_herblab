// Applies the catalogue the owner maintains in the admin dashboard (served by /api/content)
// to the product and ingredient modules the whole storefront reads from.
import { PRODUCT_CONTENT, PRODUCT_ORDER } from '../data/products.js';
import { ingredientGroups } from '../data/ingredients.js';
import { approvedProductName } from '../../../shared/product-names.mjs';

const EMPTY = { pricing: {}, effectivePricing: {}, herbalData: {}, catalogue: null, ingredientGroups: null, offer: null };
let loaded = EMPTY;

export const getLoadedContent = () => loaded;

/** The first active, image-bearing seasonal offer for the given language, or null when none is posted. */
export function activeSeasonalOffer(lang) {
  const list = Array.isArray(loaded.offers) ? loaded.offers : (loaded.offer ? [loaded.offer] : []);
  const offer = list.find((o) => o?.image && o.active !== false);
  if (!offer) return null;
  const i18n = offer.i18n?.[lang] ?? offer.i18n?.en;
  return {
    title: i18n?.title || offer.title || '',
    message: i18n?.message || offer.message || '',
    percent: offer.percent > 0 ? offer.percent : 0,
    image: offer.image
  };
}

/** The owner's real free-shipping threshold/fee (Shipping settings tab), with safe defaults. */
export function getShippingSettings() {
  const saved = loaded.shippingSettings;
  const threshold = Number(saved?.threshold);
  const fee = Number(saved?.fee);
  return {
    threshold: Number.isFinite(threshold) && threshold >= 0 ? threshold : 1000,
    fee: Number.isFinite(fee) && fee >= 0 ? fee : 80
  };
}

export function applyContent(content) {
  if (!content || typeof content !== 'object') return loaded;
  loaded = { ...EMPTY, ...content };

  if (Array.isArray(loaded.catalogue)) {
    for (const id of Object.keys(PRODUCT_CONTENT)) delete PRODUCT_CONTENT[id];
    PRODUCT_ORDER.length = 0;

    for (const product of loaded.catalogue) {
      const pick = (lang) => {
        const remote = product.i18n?.[lang];
        const en = product.i18n?.en;
        const fields = remote ?? en ?? {};
        const approved = approvedProductName(en?.name, lang);
        if (approved) return { ...fields, name: approved };
        // Old servers/caches may contain dictionary translations of brand names.
        if (lang !== 'en' && product.nameMode !== 'phonetic-v1' && en?.name) return { ...fields, name: en.name };
        return fields;
      };
      PRODUCT_CONTENT[product.id] = {
        slug: product.slug ?? product.id,
        size: product.size ?? '',
        images: product.images ?? {},
        cardImage: product.cardImage ?? '',
        gallery: Array.isArray(product.gallery) ? product.gallery : [],
        // "blend" melts a white studio background into the card (see .is-blend in styles.css).
        cardFit: product.cardFit ?? '',
        accent: product.accent ?? '#2e7d32',
        price: product.price,
        inStock: product.inStock !== false,
        taxNote: product.taxNote ?? '',
        shippingNote: product.shippingNote ?? '',
        notesI18n: product.notesI18n ?? {},
        hideDemoVideo: product.hideDemoVideo === true,
        en: pick('en'),
        ta: pick('ta'),
        te: pick('te'),
        hi: pick('hi')
      };
      PRODUCT_ORDER.push(product.id);
    }
  }

  if (Array.isArray(loaded.ingredientGroups)) {
    ingredientGroups.length = 0;
    for (const group of loaded.ingredientGroups) {
      ingredientGroups.push({
        key: group.key,
        product: group.product,
        productLabel: group.productLabel ?? '',
        label: group.label ?? '',
        entries: (group.entries ?? []).map((entry) => [entry.key, entry.label, entry.description, entry.image])
      });
    }
  }

  try { localStorage.setItem('mh-published-content', JSON.stringify(loaded)); } catch { /* optional public content cache */ }
  window.dispatchEvent(new Event('herblab-content-updated'));
  return loaded;
}
