import { translateProductFields, translateProductNotes, pairToAllLanguages, toAllLanguages } from './translate.js';
import { NAME_MODE, transliterateProductName } from './product-names.js';

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const complete = (value) => ['en', 'ta', 'te', 'hi'].every(lang => value?.[lang]);
const requireTranslation = (result) => {
  if (!result.translated) throw Object.assign(new Error('Automatic translation is temporarily unavailable. Nothing was changed. Please save again shortly.'), { status: 503 });
  return result;
};

// Store translations with their English source, so a restart never regenerates published text.
export async function publishTranslations(next, previous, translators = { translateProductFields, translateProductNotes, pairToAllLanguages, toAllLanguages, transliterateProductName }) {
  for (const product of next.products ?? []) {
    const old = previous.products?.find(p => p.id === product.id);
    if (same(product.i18n?.en, old?.i18n?.en) && complete(old?.i18n)) {
      product.i18n = structuredClone(old.i18n);
    } else if (!complete(product.i18n)) {
      product.i18n = requireTranslation(await translators.translateProductFields(product.i18n?.en ?? {})).i18n;
    }
    if (product.nameMode !== NAME_MODE || product.i18n.en.name !== old?.i18n?.en?.name) {
      const names = requireTranslation(await translators.transliterateProductName(product.i18n.en.name));
      for (const lang of ['ta', 'te', 'hi']) product.i18n[lang].name = names.values[lang];
      product.nameMode = NAME_MODE;
    }
    if (!same(product.notesI18n?.en, Object.fromEntries(['taxNote', 'shippingNote', 'size'].map(key => [key, String(product[key] ?? '').trim()]))) || !complete(product.notesI18n)) {
      product.notesI18n = requireTranslation(await translators.translateProductNotes(product)).i18n;
    }
  }
  for (const group of next.ingredients ?? []) {
    const oldGroup = previous.ingredients?.find(g => g.key === group.key);
    for (const field of ['productLabel', 'label']) {
      const value = group[field];
      if (value && value !== oldGroup?.[field] && !value.includes('|')) {
        if (field === 'productLabel') {
          const result = requireTranslation(await translators.transliterateProductName(value));
          group[field] = [value, ...['ta', 'te', 'hi'].map(lang => result.values[lang])].join('|');
        } else {
          group[field] = requireTranslation(await translators.toAllLanguages(value)).value;
        }
      }
    }
    for (const entry of group.entries ?? []) {
      const old = oldGroup?.entries.find(e => e.key === entry.key);
      if (entry.label !== old?.label || entry.description !== old?.description) {
        const label = (entry.label ?? '').split('|')[0];
        const description = (entry.description ?? '').split('|')[0];
        const result = requireTranslation(await translators.pairToAllLanguages(label, description));
        entry.label = result.label;
        entry.description = result.description;
      }
    }
  }
  for (const item of [...(next.offers ?? []), ...(next.about ? [next.about] : [])]) {
    const old = item === next.about ? previous.about : previous.offers?.find(o => o.id === item.id);
    const en = { title: item.title ?? '', message: item.message ?? '' };
    if (same(en, old?.i18n?.en) && complete(old?.i18n)) item.i18n = structuredClone(old.i18n);
    else if ((en.title || en.message) && !same(en, item.i18n?.en)) {
      const result = requireTranslation(await translators.pairToAllLanguages(en.title, en.message));
      const titles = result.label.split('|');
      const messages = result.description.split('|');
      item.i18n = Object.fromEntries(['en', 'ta', 'te', 'hi'].map((lang, i) => [lang, { title: titles[i] ?? '', message: messages[i] ?? '' }]));
    }
  }
  return next;
}
