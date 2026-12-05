// Translate descriptions and ingredient names by meaning; product names use a separate mode.
import { transliterateProductName } from './product-names.js';
import { convertText } from './openai-translation.js';
const TARGETS = ['ta', 'te', 'hi'];

export async function translateList(items) {
  const list = (items ?? []).map(item => String(item ?? '').trim());
  if (!list.some(Boolean)) return { ta: list, te: list, hi: list, translated: false };
  try {
    return { ...await convertText(list, 'meaning'), translated: true };
  } catch (error) {
    console.error('[translate]', error.message);
    return { ta: [...list], te: [...list], hi: [...list], translated: false };
  }
}

/** English fields a product carries; the rest (price, images, etc.) aren't translated. */
export const PRODUCT_TEXT_FIELDS = ['type', 'tagline', 'short', 'howToUse', 'caution'];

const NOTE_FIELDS = ['taxNote', 'shippingNote', 'size'];
const notesCache = new Map();
export async function translateProductNotes(product) {
  const en = Object.fromEntries(NOTE_FIELDS.map(key => [key, String(product[key] ?? '').trim()]));
  const key = JSON.stringify(en);
  if (JSON.stringify(product.notesI18n?.en) === key && ['ta', 'te', 'hi'].every(lang => product.notesI18n?.[lang])) {
    return { i18n: product.notesI18n, translated: true };
  }
  if (notesCache.has(key)) return notesCache.get(key);
  const items = NOTE_FIELDS.map(field => en[field]);
  const result = items.some(Boolean) ? await translateList(items) : { ta: items, te: items, hi: items, translated: true };
  const i18n = { en };
  for (const lang of TARGETS) i18n[lang] = Object.fromEntries(NOTE_FIELDS.map((field, index) => [field, result[lang][index]]));
  const output = { i18n, translated: result.translated };
  if (output.translated) notesCache.set(key, output);
  return output;
}

/**
 * Builds the full `{ en, ta, te, hi }` i18n object for a product from its English fields.
 * Used to translate an English-only saved product on the fly when the storefront serves it.
 */
export async function translateProductFields(english) {
  const items = [
    ...PRODUCT_TEXT_FIELDS.map((key) => english[key] ?? ''),
    ...(english.benefits ?? [])
  ];
  const [result, names] = await Promise.all([
    items.some(Boolean) ? translateList(items) : Promise.resolve({ ta: items, te: items, hi: items, translated: true }),
    transliterateProductName(english.name)
  ]);

  const build = (lang) => {
    const parts = result[lang];
    const out = { ...english };
    out.name = names.values[lang];
    PRODUCT_TEXT_FIELDS.forEach((key, index) => {
      out[key] = parts[index] || english[key] || '';
    });
    out.benefits = (english.benefits ?? []).map((benefit, index) => parts[PRODUCT_TEXT_FIELDS.length + index] || benefit);
    return out;
  };

  return {
    i18n: { en: english, ta: build('ta'), te: build('te'), hi: build('hi') },
    translated: result.translated && names.translated
  };
}

/**
 * @returns {Promise<{ values: {ta:string, te:string, hi:string}, translated: boolean }>}
 */
export async function translateEnglish(text) {
  const clean = String(text ?? '').trim();
  if (!clean) return { values: { ta: '', te: '', hi: '' }, translated: false };
  const result = await translateList([clean]);
  return {
    values: { ta: result.ta[0] ?? clean, te: result.te[0] ?? clean, hi: result.hi[0] ?? clean },
    translated: result.translated
  };
}

/** Builds the "English|தமிழ்|తెలుగు|हिन्दी" string the storefront reads. */
export async function toAllLanguages(text) {
  const clean = String(text ?? '').trim();
  if (!clean) return { value: '', translated: false };
  const { values, translated } = await translateEnglish(clean);
  return { value: [clean, values.ta, values.te, values.hi].join('|'), translated };
}

/** "English|தமிழ்|..." for a name and a description in a single translation round. */
export async function pairToAllLanguages(name, description) {
  const cleanName = String(name ?? '').trim();
  const cleanDescription = String(description ?? '').trim();
  const result = await translateList([cleanName, cleanDescription]);
  const at = (list, index, fallback) => list[index] || fallback;
  return {
    label: [cleanName, at(result.ta, 0, cleanName), at(result.te, 0, cleanName), at(result.hi, 0, cleanName)].join('|'),
    description: cleanDescription
      ? [cleanDescription, at(result.ta, 1, cleanDescription), at(result.te, 1, cleanDescription), at(result.hi, 1, cleanDescription)].join('|')
      : '',
    translated: result.translated
  };
}
