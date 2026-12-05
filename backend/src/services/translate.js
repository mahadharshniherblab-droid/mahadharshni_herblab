// Turns the English text the owner types into Tamil, Telugu and Hindi,
// so the dashboard only needs one language while the site still shows all four.
//
// Uses Google's free translate endpoint first, the same one the "niks" sibling
// project relies on in production. In practice Google's endpoint (and even MyMemory,
// an independent public API) can both end up rate-limited on a shared Render IP at
// once - not this site's own traffic, just whatever else that IP is used for. When
// that happens, DeepL is tried last: it's a keyed API (DEEPL_API_KEY), so its quota
// belongs to this site's own account, not to whatever reputation the shared IP has
// with anyone else. DeepL isn't called at all if DEEPL_API_KEY isn't set - everything
// above still works exactly as before without it. Content.js's background refresher
// still retries every 60 seconds forever on top of all of this, for whatever
// occasionally still fails every provider.
import { transliterateProductName } from './product-names.js';
import { lookupText, rememberText } from './translation-dictionary.js';
const ENDPOINT = 'https://translate.googleapis.com/translate_a/single';
const MYMEMORY_ENDPOINT = 'https://api.mymemory.translated.net/get';
const DEEPL_ENDPOINT = 'https://api-free.deepl.com/v2/translate';
const DEEPL_TARGET_CODES = { ta: 'TA', te: 'TE', hi: 'HI' };
const TARGETS = ['ta', 'te', 'hi'];
// Google keeps this marker intact, so several fields can travel in one request.
const SEPARATOR = ' §§ ';

// Google's free endpoint frequently returns 403 to requests with no browser-like
// headers (common from server/datacenter IPs such as Render). A realistic
// User-Agent/Accept-Language fixes most of those rejections.
const BROWSER_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  'Accept-Language': 'en-US,en;q=0.9',
  Referer: 'https://translate.google.com/'
};

async function translateOnce(text, target) {
  const url = `${ENDPOINT}?client=gtx&sl=en&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url, { headers: BROWSER_HEADERS, signal: AbortSignal.timeout(9000) });
  if (!res.ok) throw Object.assign(new Error(`Translation request failed (${res.status})`), { status: res.status });
  const data = await res.json();
  const out = (data?.[0] ?? []).map((part) => part?.[0] ?? '').join('').trim();
  if (!out) throw new Error('Translation came back empty');
  return out;
}

async function translateViaMyMemory(text, target) {
  const url = `${MYMEMORY_ENDPOINT}?${new URLSearchParams({ q: text, langpair: `en|${target}` })}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(9000) });
  if (!res.ok) throw Object.assign(new Error(`MyMemory request failed (${res.status})`), { status: res.status });
  const data = await res.json();
  const out = String(data?.responseData?.translatedText ?? '').trim();
  // MyMemory responds 200 with an in-body error message (no real translation) when it
  // can't help either - responseStatus (sometimes a string, sometimes a number) is the
  // real signal of success, not the HTTP status.
  if (!out || Number(data?.responseStatus) !== 200) throw new Error('MyMemory came back empty');
  return out;
}

async function translateViaDeepL(text, target) {
  const key = process.env.DEEPL_API_KEY;
  if (!key) throw new Error('DeepL not configured (no DEEPL_API_KEY)');
  const res = await fetch(DEEPL_ENDPOINT, {
    method: 'POST',
    headers: { Authorization: `DeepL-Auth-Key ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ text, source_lang: 'EN', target_lang: DEEPL_TARGET_CODES[target] }),
    signal: AbortSignal.timeout(9000)
  });
  // 456 = this account's free quota is used up for the month; 429/5xx are transient.
  // Neither is worth retrying right now - the 60s background refresher will try again.
  if (!res.ok) throw Object.assign(new Error(`DeepL request failed (${res.status})`), { status: res.status });
  const data = await res.json();
  const out = String(data?.translations?.[0]?.text ?? '').trim();
  if (!out) throw new Error('DeepL came back empty');
  return out;
}

// Kept short on purpose: a failed attempt no longer blocks a save (publish-translations.js
// leaves the field in English and content.js's background refresher retries every 60s
// forever), so there's no value in making a request wait long for a retry that's unlikely
// to succeed any sooner. One quick retry smooths over a one-off blip; a sustained block
// is left for the background refresher instead.
const RETRY_DELAYS_MS = [700];
async function translate(text, target) {
  let lastError;
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    try {
      return await translateOnce(text, target);
    } catch (error) {
      lastError = error;
      if (attempt === RETRY_DELAYS_MS.length) break;
      const wait = RETRY_DELAYS_MS[attempt];
      console.error(`[translate] ${target} attempt ${attempt + 1} failed: ${error.message} - retrying in ${wait}ms`);
      await new Promise((r) => setTimeout(r, wait));
    }
  }
  // Google failed both attempts - try a completely separate provider before giving up
  // on this round. This is what actually recovers from a sustained Google rate-limit
  // (429) on this IP, since MyMemory has its own, unrelated quota.
  try {
    return await translateViaMyMemory(text, target);
  } catch (fallbackError) {
    console.error(`[translate] ${target} MyMemory fallback also failed: ${fallbackError.message}`);
    // Last resort: a keyed provider whose quota belongs to this site's own account,
    // not to the shared Render IP - so even if the IP itself is rate-limited
    // everywhere, this still goes through. Silently skipped if not configured.
    try {
      return await translateViaDeepL(text, target);
    } catch (deeplError) {
      console.error(`[translate] ${target} DeepL fallback also failed: ${deeplError.message}`);
      throw lastError;
    }
  }
}

/**
 * Translates a list of English strings into Tamil, Telugu and Hindi.
 * Each target language is attempted independently, so one language failing
 * (e.g. a transient block from the translation endpoint) doesn't also discard
 * languages that succeeded. Any language that still fails falls back to the
 * English list for that language only - content.js's background refresher
 * will pick it up and retry on its own 60-second cycle.
 * @returns {Promise<{ta:string[], te:string[], hi:string[], translated:boolean}>}
 */
export async function translateList(items) {
  const list = (items ?? []).map((item) => String(item ?? '').trim());
  const nonEmpty = list.map((text, index) => ({ text, index })).filter((entry) => entry.text);
  if (!nonEmpty.length) return { ta: list, te: list, hi: list, translated: false };

  const result = {};
  let succeeded = 0;

  await Promise.all(TARGETS.map(async (lang) => {
    const out = [...list];
    let langOk = true;

    // Anything this exact string has already produced for this language - anywhere on
    // the site, from any previous save - is reused with no network call at all. Only
    // genuinely new/changed text goes to Google.
    const pending = [];
    for (const entry of nonEmpty) {
      const cached = lookupText(lang, entry.text);
      if (cached !== undefined) out[entry.index] = cached;
      else pending.push(entry);
    }

    if (pending.length) {
      const joined = pending.map((entry) => entry.text).join(SEPARATOR);
      try {
        const text = await translate(joined, lang);
        const parts = text.split(/§§/).map((part) => part.trim());
        if (parts.length === pending.length && parts.every(Boolean)) {
          pending.forEach((entry, i) => { out[entry.index] = parts[i]; rememberText(lang, entry.text, parts[i]); });
        } else {
          throw new Error(`Delimiter mismatch (${parts.length} vs ${pending.length})`);
        }
      } catch (error) {
        if (pending.length > 1 && error.message.startsWith('Delimiter mismatch')) {
          try {
            const singleResults = await Promise.all(pending.map(entry => translate(entry.text, lang)));
            pending.forEach((entry, i) => { out[entry.index] = singleResults[i]; rememberText(lang, entry.text, singleResults[i]); });
          } catch (singleError) {
            console.error(`[translate] ${lang} falling back to English:`, singleError.message);
            langOk = false;
          }
        } else {
          console.error(`[translate] ${lang} falling back to English:`, error.message);
          langOk = false;
        }
      }
    }
    result[lang] = out;
    if (langOk) succeeded += 1;
  }));

  // "translated" means every language came through - this is what gates whether the
  // result gets written as complete. A partial result (some languages translated, one
  // didn't) still keeps whichever languages succeeded in `result`, but is reported as
  // untranslated so publish-translations.js leaves the field incomplete and the
  // background refresher tries again rather than the gap going unnoticed.
  result.translated = succeeded === TARGETS.length;
  return result;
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
