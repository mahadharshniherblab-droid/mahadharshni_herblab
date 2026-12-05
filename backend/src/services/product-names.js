import { convertText } from './openai-translation.js';
import { DEFAULT_CATALOGUE } from '../config/catalogue.js';
import { approvedProductName } from '../../../shared/product-names.mjs';

export const NAME_MODE = 'phonetic-v1';
const targets = ['ta', 'te', 'hi'];
const known = new Map(DEFAULT_CATALOGUE.products.map(product => [
  product.i18n.en.name.trim().toLowerCase(),
  Object.fromEntries(targets.map(lang => [lang, product.i18n[lang].name]))
]));
const cache = new Map();
const scripts = { ta: /[\u0b80-\u0bff]/, te: /[\u0c00-\u0c7f]/, hi: /[\u0900-\u097f]/ };

export async function productNameToAllLanguages(value) {
  const source = String(value ?? '').split('|')[0].trim();
  if (!source) return { value: '', translated: true };
  const result = await transliterateProductName(source);
  return { value: [source, ...targets.map(lang => result.values[lang])].join('|'), translated: result.translated };
}

// Phonetic input conversion, never meaning-based translation. Keep separators/numbers.
export async function transliterateProductName(name) {
  const source = String(name ?? '').trim();
  if (approvedProductName(source, 'ta')) return { values: Object.fromEntries(targets.map(lang => [lang, approvedProductName(source, lang)])), translated: true };
  const existing = known.get(source.toLowerCase());
  if (existing) return { values: { ...existing }, translated: true };
  if (cache.has(source)) return cache.get(source);
  const tokens = [...new Set(source.match(/[A-Za-z]+/g) ?? [])];
  const values = {};
  let complete = true;
  try {
    const converted = tokens.length ? await convertText(tokens, 'phonetic') : Object.fromEntries(targets.map(lang => [lang, []]));
    for (const lang of targets) {
      if (converted[lang].some(candidate => !scripts[lang].test(candidate) || /[A-Za-z]/.test(candidate))) throw new Error('Invalid name conversion');
      const mapping = new Map(tokens.map((token, i) => [token, converted[lang][i]]));
      values[lang] = source.replace(/[A-Za-z]+/g, token => mapping.get(token));
    }
  } catch {
    for (const lang of targets) values[lang] = source;
    complete = false;
  }
  const result = { values, translated: complete };
  if (complete) cache.set(source, result);
  return result;
}
