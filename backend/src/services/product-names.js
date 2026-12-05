// Phonetic transliteration of product/brand names (how they sound, never translated
// by meaning) using Google's free input-tools endpoint - same source as the "niks"
// sibling project. A failed attempt here just keeps the English spelling; content.js's
// background refresher retries on its own schedule, so this never needs to be patient.
import { DEFAULT_CATALOGUE } from '../config/catalogue.js';
import { approvedProductName } from '../../../shared/product-names.mjs';
import { lookupNameToken, rememberNameToken } from './translation-dictionary.js';

export const NAME_MODE = 'phonetic-v1';
const targets = ['ta', 'te', 'hi'];
const known = new Map(DEFAULT_CATALOGUE.products.map(product => [
  product.i18n.en.name.trim().toLowerCase(),
  Object.fromEntries(targets.map(lang => [lang, product.i18n[lang].name]))
]));
const cache = new Map();
const scripts = { ta: /[஀-௿]/, te: /[ఀ-౿]/, hi: /[ऀ-ॿ]/ };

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
  await Promise.all(targets.map(async lang => {
    try {
      const converted = await Promise.all(tokens.map(async token => {
        // The same brand/ingredient word has usually already been converted for some
        // other product name - reuse it instead of asking Google again.
        const cached = lookupNameToken(lang, token);
        if (cached) return [token, cached];
        const query = new URLSearchParams({ text: token, itc: `${lang}-t-i0-und`, num: '1' });
        const response = await fetch(`https://inputtools.google.com/request?${query}`, { signal: AbortSignal.timeout(9000) });
        if (!response.ok) throw new Error('Name conversion unavailable');
        const data = await response.json();
        const candidate = data?.[0] === 'SUCCESS' ? data?.[1]?.[0]?.[1]?.[0] : null;
        if (typeof candidate !== 'string' || !scripts[lang].test(candidate) || /[A-Za-z]/.test(candidate)) throw new Error('Invalid name conversion');
        rememberNameToken(lang, token, candidate);
        return [token, candidate];
      }));
      const mapping = new Map(converted);
      values[lang] = source.replace(/[A-Za-z]+/g, token => mapping.get(token));
    } catch {
      // Retain the name, never substitute a translation of its meaning.
      values[lang] = source;
      complete = false;
    }
  }));
  const result = { values, translated: complete };
  if (complete) cache.set(source, result);
  return result;
}
