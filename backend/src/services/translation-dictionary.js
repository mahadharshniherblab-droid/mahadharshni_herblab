// A single site-wide translation cache, shared across every product, ingredient,
// offer and about-section field - the same idea the "niks" sibling project uses:
// once any English string has been translated for a language, it's never sent to
// Google again, no matter which product, section or save introduces it next.
//
// Keyed by the *exact* string (only whitespace-normalized, never lowercased - "Hello"
// and "hello" are different entries, matching niks). Persisted as part of the site's
// own content (content.js writes it to the same store - Google Sheets in production,
// content.json locally), so it survives server restarts exactly like niks's on-disk
// locale files, without needing a separate storage mechanism of its own.
//
// Two independent namespaces:
// - `text`: whole-field meaning translations (a full sentence/paragraph is one key).
// - `nameTokens`: single brand/product-name words used by the phonetic transliterator.
const LANGS = ['ta', 'te', 'hi'];
const empty = () => Object.fromEntries(LANGS.map((lang) => [lang, {}]));

let dictionaries = empty();
let nameTokens = empty();
let hydrated = false;
let dirty = false;

export function normalize(text) {
  return String(text ?? '').replace(/\s+/g, ' ').trim();
}

/** Loads a previously-persisted dictionary into memory. Safe to call repeatedly - only the first call (per process) actually hydrates. */
export function hydrateDictionaryOnce(stored) {
  if (hydrated) return;
  hydrated = true;
  for (const lang of LANGS) {
    Object.assign(dictionaries[lang], stored?.text?.[lang] ?? {});
    Object.assign(nameTokens[lang], stored?.nameTokens?.[lang] ?? {});
  }
}

export function lookupText(lang, source) {
  const key = normalize(source);
  if (!key) return undefined;
  return dictionaries[lang]?.[key];
}

export function rememberText(lang, source, value) {
  const key = normalize(source);
  if (!key || !value) return;
  if (dictionaries[lang][key] === value) return;
  dictionaries[lang][key] = value;
  dirty = true;
}

export function lookupNameToken(lang, token) {
  return nameTokens[lang]?.[token];
}

export function rememberNameToken(lang, token, value) {
  if (!token || !value || nameTokens[lang][token] === value) return;
  nameTokens[lang][token] = value;
  dirty = true;
}

export function dictionaryDirty() {
  return dirty;
}

/** Returns the dictionary in its persistable shape and clears the dirty flag. */
export function snapshotDictionary() {
  dirty = false;
  return { text: dictionaries, nameTokens };
}

// Test-only: resets module state between test runs in the same process.
export function __resetForTests() {
  dictionaries = empty();
  nameTokens = empty();
  hydrated = false;
  dirty = false;
}
