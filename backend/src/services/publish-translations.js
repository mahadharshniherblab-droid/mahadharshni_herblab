import { translateProductFields, translateProductNotes, pairToAllLanguages, toAllLanguages } from './translate.js';
import { NAME_MODE, transliterateProductName } from './product-names.js';

// Used by content.js's save path to decide which fields *would* need translating,
// without ever calling Google: a changed field is reverted to its plain-English,
// "incomplete" shape (same shape a brand-new field has) rather than translated or
// left showing stale foreign text from before the edit. The real translation runs a
// moment later, fully decoupled, via scheduleTranslationRefresh - same split niks
// uses (save responds instantly; translation always happens afterward, never inline).
export const SKIP_TRANSLATION = {
  translateProductFields: async () => ({ translated: false }),
  translateProductNotes: async () => ({ translated: false }),
  pairToAllLanguages: async () => ({ translated: false }),
  toAllLanguages: async () => ({ translated: false }),
  transliterateProductName: async () => ({ translated: false })
};

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const englishText = value => String(value ?? '').split('|')[0].trim();
const complete = (value) => ['en', 'ta', 'te', 'hi'].every(lang => value?.[lang]);

// A save should never fail just because the translation provider is briefly unavailable.
// When a translation attempt doesn't succeed, we leave the field in its English-only form
// (no ta/te/hi keys, or no "|"-joined string) instead of writing a fake "complete" result.
// The read-side helpers in content.js (withTranslatedProduct, withTranslatedGroup,
// translateSeasonalContent, etc.) already detect that incomplete shape and retranslate
// it fresh on every request until it succeeds - so content silently catches up on its own,
// the same way it already does for legacy English-only data.
export async function publishTranslations(next, previous, translators = { translateProductFields, translateProductNotes, pairToAllLanguages, toAllLanguages, transliterateProductName }) {
  for (const product of next.products ?? []) {
    const old = previous.products?.find(p => p.id === product.id);
    let namesCoveredThisRound = false;
    if (same(product.i18n?.en, old?.i18n?.en) && complete(old?.i18n)) {
      product.i18n = structuredClone(old.i18n);
    } else if (!complete(product.i18n)) {
      // translateProductFields already transliterates the name as part of this call, so a
      // success here fully covers the name too - no need for the separate name-only step below.
      const english = product.i18n?.en ?? {};
      const result = await translators.translateProductFields(english);
      if (result.translated) {
        product.i18n = result.i18n;
        product.nameMode = NAME_MODE;
        namesCoveredThisRound = true;
      } else {
        product.i18n = { en: english };
      }
    }
    if (!namesCoveredThisRound && complete(product.i18n) && (product.nameMode !== NAME_MODE || product.i18n.en.name !== old?.i18n?.en?.name)) {
      const names = await translators.transliterateProductName(product.i18n.en.name);
      if (names.translated) {
        for (const lang of ['ta', 'te', 'hi']) product.i18n[lang].name = names.values[lang];
        product.nameMode = NAME_MODE;
      }
      // else: leave nameMode stale so the storefront retries the name transliteration on next read.
    }
    const englishNotes = Object.fromEntries(['taxNote', 'shippingNote', 'size'].map(key => [key, String(product[key] ?? '').trim()]));
    if (!same(product.notesI18n?.en, englishNotes) || !complete(product.notesI18n)) {
      const result = await translators.translateProductNotes(product);
      product.notesI18n = result.translated ? result.i18n : { en: englishNotes };
    }
  }
  for (const group of next.ingredients ?? []) {
    const oldGroup = previous.ingredients?.find(g => g.key === group.key);
    for (const field of ['productLabel', 'label']) {
      const value = group[field];
      if (value && englishText(value) === englishText(oldGroup?.[field]) && oldGroup[field]?.includes('|')) {
        group[field] = oldGroup[field];
        continue;
      }
      if (value && value !== oldGroup?.[field] && !value.includes('|')) {
        if (field === 'productLabel') {
          const result = await translators.transliterateProductName(value);
          group[field] = result.translated ? [value, ...['ta', 'te', 'hi'].map(lang => result.values[lang])].join('|') : value;
        } else {
          const result = await translators.toAllLanguages(value);
          group[field] = result.translated ? result.value : value;
        }
      }
    }
    for (const entry of group.entries ?? []) {
      const old = oldGroup?.entries.find(e => e.key === entry.key);
      if (old?.label?.includes('|') && englishText(entry.label) === englishText(old.label) && englishText(entry.description) === englishText(old.description)) {
        entry.label = old.label;
        entry.description = old.description;
        continue;
      }
      if (entry.label !== old?.label || entry.description !== old?.description) {
        const label = (entry.label ?? '').split('|')[0];
        const description = (entry.description ?? '').split('|')[0];
        const result = await translators.pairToAllLanguages(label, description);
        entry.label = result.translated ? result.label : label;
        entry.description = result.translated ? result.description : description;
      }
    }
  }
  for (const item of [...(next.offers ?? []), ...(next.about ? [next.about] : [])]) {
    const old = item === next.about ? previous.about : previous.offers?.find(o => o.id === item.id);
    const en = { title: item.title ?? '', message: item.message ?? '' };
    if (same(en, old?.i18n?.en) && complete(old?.i18n)) item.i18n = structuredClone(old.i18n);
    else if ((en.title || en.message) && !same(en, item.i18n?.en)) {
      const result = await translators.pairToAllLanguages(en.title, en.message);
      if (result.translated) {
        const titles = result.label.split('|');
        const messages = result.description.split('|');
        item.i18n = Object.fromEntries(['en', 'ta', 'te', 'hi'].map((lang, i) => [lang, { title: titles[i] ?? '', message: messages[i] ?? '' }]));
      } else {
        item.i18n = { en };
      }
    }
  }
  return next;
}
