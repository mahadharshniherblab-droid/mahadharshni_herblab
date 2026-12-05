// Website content saved by the owner from the admin dashboard.
// Products and ingredients start from the default catalogue (src/config/catalogue.js);
// Configured sites persist admin changes in Google Sheets; local files are development-only.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_CATALOGUE } from '../config/catalogue.js';
import { storageMode, sheetsClient, SHEET_ID } from './sheets.js';
import { createSettingsStore } from './settings-store.js';
import { publishTranslations, SKIP_TRANSLATION } from './publish-translations.js';
import { NAME_MODE, transliterateProductName, productNameToAllLanguages } from './product-names.js';
import { translateList, translateProductFields, translateProductNotes, toAllLanguages, pairToAllLanguages } from './translate.js';
import { hydrateDictionaryOnce, snapshotDictionary, dictionaryDirty } from './translation-dictionary.js';
import { DEFAULT_SHIPPING_THRESHOLD, DEFAULT_SHIPPING_FEE } from '../../../shared/shipping.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(here, '..', '..', 'data');
const FILE = path.join(DATA_DIR, 'content.json');

// Used until the owner sets a product's own price.
const DEFAULT_PRICE = Number(process.env.REGULAR_PRICE ?? 399);
const DEFAULT_DISCOUNT = Number(process.env.DISCOUNT_PERCENT ?? 10);

// products/ingredients stay `null` until the owner changes them, so the defaults stay live.
const EMPTY = { pricing: {}, topOffer: {}, herbalData: {}, products: null, ingredients: null, offer: null, translationDictionary: null };

let cache = null;
let cachedMtime = 0;
let cloudRead = null;
let cachedAt = 0;
const cloud = storageMode === 'google-sheets';
export const contentStorageMode = cloud ? 'google-sheets' : 'local-file';
const store = () => createSettingsStore(sheetsClient(), SHEET_ID);
if (!cloud && (process.env.NODE_ENV === 'production' || process.env.RENDER === 'true')) {
  throw new Error('Google Sheets credentials are required for production website settings.');
}
async function readCloud() {
  if (!cloudRead) {
    cloudRead = store().read().then(value => {
      cache = { ...EMPTY, ...value };
      cachedAt = Date.now();
      return cache;
    }).finally(() => { cloudRead = null; });
  }
  return cloudRead;
}

async function load() {
  try {
    const raw = await fs.readFile(FILE, 'utf8');
    return { ...EMPTY, ...JSON.parse(raw) };
  } catch (error) {
    if (error.code === 'ENOENT') return { ...EMPTY };
    throw error;
  }
}

export async function getContent() {
  if (cloud) {
    if (cache && Date.now() - cachedAt < 15000) return cache;
    return readCloud();
  }
  // The API server and the preview server are separate processes sharing this file,
  // so a save made in one must be picked up by the other. Reload when the file changes.
  try {
    const { mtimeMs } = await fs.stat(FILE);
    if (!cache || mtimeMs !== cachedMtime) { cache = await load(); cachedMtime = mtimeMs; }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    if (!cache) cache = { ...EMPTY };
  }
  return cache;
}

async function persist(next) {
  if (cloud) {
    await store().write(next);
    cache = next;
    cachedAt = Date.now();
    return cache;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(next, null, 2), 'utf8');
  await fs.rename(tmp, FILE);
  cache = next;
  try { cachedMtime = (await fs.stat(FILE)).mtimeMs; } catch {}
  return cache;
}

/** Applies `mutator` to a copy of the content and saves it. */
let pendingWrite = Promise.resolve();
// A save never calls Google at all anymore - not even a quick attempt. It only
// compares the new English text against what was there before (cheap, synchronous,
// no network) and, for anything that actually changed, reverts that one field to its
// plain-English "incomplete" shape - never stale foreign text left over from before
// the edit, and never a fabricated translation. The storefront still serves a real
// translation to anyone reading in that gap via its own translate-on-read path
// (translatedCatalogueView, translatedIngredientGroupsOf, translateSeasonalContent in
// index.js), and the actual Google-backed translation happens moments later, fully
// decoupled, via scheduleTranslationRefresh - matching niks exactly: the save
// response never waits on translation, not even once.
export function updateContent(mutator) {
  const write = pendingWrite.then(async () => {
    const previous = await (cloud ? readCloud() : getContent());
    const next = structuredClone(previous);
    mutator(next);
    await publishTranslations(next, {
      ...previous,
      products: productsOf(previous),
      ingredients: ingredientGroupsOf(previous),
      offers: offersOf(previous)
    }, SKIP_TRANSLATION);
    const saved = await persist(next);
    scheduleTranslationRefresh(); // decoupled - the real translation happens here, right after
    return saved;
  });
  pendingWrite = write.catch(() => {});
  return write;
}

// --- Background translation refresher -------------------------------------------
//
// A save never waits on translation anymore (publish-translations.js leaves a field
// in English rather than throwing when a translation attempt fails). This refresher
// is what actually heals that gap: it runs once at server startup and again after
// every successful save, and whenever anything is still untranslated it keeps
// retrying every 60 seconds, forever, completely independent of any particular
// request or site visit - the same self-healing loop the "niks" sibling project
// already runs successfully in production.
const TRANSLATION_RETRY_MS = 60000;
const refresh = { running: null, retryTimer: null, stopped: false };

const i18nComplete = (value) => ['en', 'ta', 'te', 'hi'].every((lang) => value?.[lang]);

function hasIncompleteTranslations(view) {
  const products = (view.products ?? []).some((p) =>
    !i18nComplete(p.i18n) || !i18nComplete(p.notesI18n) || p.nameMode !== NAME_MODE);
  const ingredients = (view.ingredients ?? []).some((g) =>
    (g.productLabel && !g.productLabel.includes('|')) ||
    (g.label && !g.label.includes('|')) ||
    (g.entries ?? []).some((e) => (e.label && !e.label.includes('|')) || (e.description && !e.description.includes('|'))));
  const offers = (view.offers ?? []).some((o) => (o.title || o.message) && !i18nComplete(o.i18n));
  const about = view.about && (view.about.title || view.about.message) && !i18nComplete(view.about.i18n);
  return products || ingredients || offers || !!about;
}

// publish-translations.js only retranslates a field when it looks "changed" versus
// the baseline it's given - for products that's self-contained (it just checks the
// field is incomplete), but for ingredient fields it compares against the *previous*
// value, while offers/about compare against their *own* currently-stored i18n. Since
// a refresh pass has no real "previous" (nothing was just edited), this blanks
// whichever comparison target needs to look different so the retry actually fires:
// - ingredients: blank the stale value only in `baseline` (the "previous" argument) -
//   `draft`'s own value must stay intact, since for groups/entries it's the only
//   place the real English text lives.
// - offers/about: blank the incomplete `i18n` in `draft` itself (its title/message
//   stay intact as the real source text) - that's what that check reads instead.
// Already-complete fields are left untouched in both, so they're carried forward
// with no extra API calls.
function blankBaseline(view) {
  for (const group of view.ingredients ?? []) {
    for (const field of ['productLabel', 'label']) {
      if (group[field] && !group[field].includes('|')) group[field] = undefined;
    }
    for (const entry of group.entries ?? []) {
      if (entry.label && !entry.label.includes('|')) entry.label = undefined;
      if (entry.description && !entry.description.includes('|')) entry.description = undefined;
    }
  }
  for (const item of [...(view.offers ?? []), ...(view.about ? [view.about] : [])]) {
    if (!i18nComplete(item.i18n)) item.i18n = undefined;
  }
}
function blankDraftSelfReference(view) {
  for (const item of [...(view.offers ?? []), ...(view.about ? [view.about] : [])]) {
    if (!i18nComplete(item.i18n)) item.i18n = undefined;
  }
}

async function runTranslationRefresh() {
  const current = await (cloud ? readCloud() : getContent());
  hydrateDictionaryOnce(current.translationDictionary);
  const view = {
    ...current,
    products: productsOf(current),
    ingredients: ingredientGroupsOf(current),
    offers: offersOf(current)
  };
  const draft = structuredClone(view);
  const baseline = structuredClone(view);
  blankBaseline(baseline);
  blankDraftSelfReference(draft);
  await publishTranslations(draft, baseline);

  const changed = JSON.stringify(draft) !== JSON.stringify(view);
  const dictChanged = dictionaryDirty();
  if (changed || dictChanged) {
    const next = { ...current };
    if (current.products) next.products = draft.products;
    if (current.ingredients) next.ingredients = draft.ingredients;
    if (current.offers) next.offers = draft.offers;
    else if (current.offer && draft.offers[0]) next.offer = { ...current.offer, i18n: draft.offers[0].i18n };
    if (current.about) next.about = draft.about;
    if (dictChanged) next.translationDictionary = snapshotDictionary();
    await persist(next);
  }
  return hasIncompleteTranslations(draft);
}

export function scheduleTranslationRefresh() {
  if (refresh.stopped || refresh.running) return;
  clearTimeout(refresh.retryTimer);
  refresh.retryTimer = null;
  refresh.running = runTranslationRefresh()
    .catch((error) => { console.error('[content] translation refresh failed:', error.message); return true; })
    .then((incomplete) => {
      refresh.running = null;
      if (incomplete && !refresh.stopped) {
        refresh.retryTimer = setTimeout(scheduleTranslationRefresh, TRANSLATION_RETRY_MS);
        refresh.retryTimer.unref?.();
      }
    });
}

export function offersOf(content) {
  return content.offers ?? (content.offer ? [{ ...content.offer, id: 'legacy' }] : []);
}

export function seasonalContent(content) {
  const offers = offersOf(content).map(withOfferStatus).filter(Boolean);
  return { offers, offer: offers.find((entry) => entry.active) ?? null };
}

const offerI18nCache = new Map();
export async function translateSeasonalContent(content) {
  const base = seasonalContent(content);
  const offers = await Promise.all(base.offers.map(async (offer) => {
    if (offer.i18n?.en?.title === offer.title && offer.i18n?.en?.message === offer.message && ['ta', 'te', 'hi'].every(lang => offer.i18n?.[lang])) return offer;
    // Offers only ever store English now - always translate fresh (cached below)
    // rather than trusting any `i18n` a pre-existing offer might still carry.
    if (!offer.title && !offer.message) return offer;
    const key = `${offer.title ?? ''}\n${offer.message ?? ''}`;
    const cached = offerI18nCache.get(key);
    if (cached && (cached.translated || Date.now() - cached.at < 300000)) {
      return { ...offer, i18n: cached.i18n };
    }
    const title = offer.title ?? '';
    const message = offer.message ?? '';
    const result = await translateList([title, message]);
    const i18n = {
      en: { title, message },
      ta: { title: result.ta[0] || title, message: result.ta[1] || message },
      te: { title: result.te[0] || title, message: result.te[1] || message },
      hi: { title: result.hi[0] || title, message: result.hi[1] || message }
    };
    offerI18nCache.set(key, { i18n, translated: result.translated, at: Date.now() });
    return { ...offer, i18n };
  }));
  return { offers, offer: offers.find((entry) => entry.active) ?? null };
}

export const productsOf = (content) =>
  (Array.isArray(content.products) ? content.products : DEFAULT_CATALOGUE.products)
    .map(({ discountPercent, offerPrice, ...product }) => product)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

// The built-in groups keep their caption ("Hair oil", "Roll-on") even before the owner edits it.
const DEFAULT_GROUP_LABELS = Object.fromEntries(
  DEFAULT_CATALOGUE.ingredientGroups.map((group) => [group.key, group.label])
);

export const ingredientGroupsOf = (content) =>
  (Array.isArray(content.ingredients) ? content.ingredients : DEFAULT_CATALOGUE.ingredientGroups)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((group) => ({ ...group, label: group.label || DEFAULT_GROUP_LABELS[group.key] || '' }));

export const herbalDataOf = (content) => ({ ...DEFAULT_CATALOGUE.herbalData, ...(content.herbalData ?? {}) });

const clampPercent = (value, fallback) => {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(Math.max(Math.round(number), 0), 90);
};

/** Price and offer of one product. Each product carries its own numbers. */
export function productPricing(product, content = {}) {
  const regular = Number(product?.price ?? content.pricing?.regularPrice ?? DEFAULT_PRICE);
  const safeRegular = Number.isFinite(regular) && regular >= 1 ? Math.round(regular) : DEFAULT_PRICE;
  return { regular: safeRegular, currency: 'INR' };
}

/** The catalogue as the site and the dashboard see it: every product with its own price. */
export function catalogueView(content) {
  return productsOf(content).map((product) => {
    const pricing = productPricing(product, content);
    return {
      ...product,
      price: pricing.regular
    };
  });
}

// Published translations are stored with content; legacy English-only content
// is translated on read until its next admin save.
const productI18nCache = new Map();
async function withTranslatedProduct(product) {
  if (['en', 'ta', 'te', 'hi'].every(lang => product.i18n?.[lang])) {
    if (product.nameMode === NAME_MODE) return product;
    const names = await transliterateProductName(product.i18n.en.name);
    const i18n = structuredClone(product.i18n);
    for (const lang of ['ta', 'te', 'hi']) i18n[lang].name = names.values[lang];
    return { ...product, i18n, nameMode: names.translated ? NAME_MODE : undefined };
  }
  const english = product.i18n?.en ?? product.i18n ?? {};
  const key = JSON.stringify(english);
  const cached = productI18nCache.get(product.id);
  if (cached && cached.key === key) return { ...product, i18n: cached.i18n, nameMode: NAME_MODE };
  const { i18n, translated } = await translateProductFields(english);
  if (translated) productI18nCache.set(product.id, { key, i18n });
  return { ...product, i18n, nameMode: translated ? NAME_MODE : undefined };
}

/** `catalogueView`, but owner-added products are translated (and cached) on the way out. */
export async function translatedCatalogueView(content) {
  return Promise.all(catalogueView(content).map(async product => {
    const [translated, notes] = await Promise.all([withTranslatedProduct(product), translateProductNotes(product)]);
    return { ...translated, notesI18n: notes.i18n };
  }));
}

const pipeCache = new Map();
async function cachedPipe(value, translateFn) {
  const clean = String(value ?? '').trim();
  if (!clean || clean.includes('|')) return clean;
  const cached = pipeCache.get(clean);
  if (cached) return cached;
  const result = await translateFn(clean);
  if (result.translated) pipeCache.set(clean, result.value);
  return result.value;
}

const entryI18nCache = new Map();
async function withTranslatedEntry(entry) {
  const label = String(entry.label ?? '').trim();
  const description = String(entry.description ?? '').trim();
  if (label.includes('|') && (!description || description.includes('|'))) return entry;
  const key = `${label}\n${description}`;
  const cached = entryI18nCache.get(entry.key);
  if (cached && cached.key === key) return { ...entry, label: cached.label, description: cached.description };
  const result = await pairToAllLanguages(label, description);
  if (result.translated) entryI18nCache.set(entry.key, { key, label: result.label, description: result.description });
  return { ...entry, label: result.label, description: result.description };
}

async function withTranslatedGroup(group) {
  const [productLabel, label, entries] = await Promise.all([
    productNameToAllLanguages(group.productLabel ?? group.product).then(result => result.value),
    cachedPipe(group.label, toAllLanguages),
    Promise.all(group.entries.map(withTranslatedEntry))
  ]);
  return { ...group, productLabel: productLabel || group.productLabel, label: label || group.label, entries };
}

/** `ingredientGroupsOf`, but owner-added groups/entries are translated (and cached) on the way out. */
export async function translatedIngredientGroupsOf(content) {
  return Promise.all(ingredientGroupsOf(content).map(withTranslatedGroup));
}

/** Percentage shown in the strip above the header – a separate line, not a product price. */
export function topOfferPercent(content) {
  return clampPercent(content.topOffer?.percent, DEFAULT_DISCOUNT);
}

/** The strip above the header: its own MRP and percentage, set in the Price tab. */
export function topOfferView(content) {
  const percent = topOfferPercent(content);
  const saved = Math.round(Number(content.topOffer?.mrp));
  const mrp = Number.isFinite(saved) && saved >= 1 ? saved : cheapestPricing(content).regular;
  return { percent, mrp, price: mrp - Math.round((mrp * percent) / 100) };
}

/** The cheapest product; used wherever one price has to stand for the whole shop. */
export function cheapestPricing(content) {
  const items = catalogueView(content);
  if (!items.length) return productPricing({}, content);
  const cheapest = items.reduce((min, product) => (product.price < min.price ? product : min), items[0]);
  return {
    regular: cheapest.price,
    currency: 'INR'
  };
}

/** The real checkout threshold/fee, set in the Shipping tab (not just the display text). */
export function shippingSettingsOf(content) {
  const threshold = Number(content.shippingSettings?.threshold);
  const fee = Number(content.shippingSettings?.fee);
  return {
    threshold: Number.isFinite(threshold) && threshold >= 0 ? Math.round(threshold) : DEFAULT_SHIPPING_THRESHOLD,
    fee: Number.isFinite(fee) && fee >= 0 ? Math.round(fee) : DEFAULT_SHIPPING_FEE
  };
}

/** Kept for the old single-price API shape. */
export const pricingFor = cheapestPricing;

/** Adds a computed `active` flag so the site knows whether to show the offer today. */
export function withOfferStatus(offer) {
  if (!offer?.image) return null;
  const startOf = (d) => new Date(`${d}T00:00:00`);
  const endOf = (d) => new Date(`${d}T23:59:59`);
  const today = new Date();
  const from = offer.from ? startOf(offer.from) : null;
  const to = offer.to ? endOf(offer.to) : null;
  const active = (!from || today >= from) && (!to || today <= to);
  return { ...offer, active };
}

export function offerPercent(offer) {
  const value = Number(offer?.percent);
  return Number.isFinite(value) && value > 0 && value <= 90 ? Math.round(value) : null;
}
