import { translations } from '../i18n/translations.js';

const normalize = value => String(value ?? '').trim().toLowerCase().replace(/,/g, '').replace(/\s+/g, ' ');

export function productNote(product, field, lang) {
  const original = product[field] ?? '';
  const messages = translations[lang] ?? translations.en;
  const defaults = { taxNote: translations.en.product.inclTax, shippingNote: translations.en.shippingPolicy };
  if (field in defaults && (!original || normalize(original) === normalize(defaults[field]))) {
    return field === 'taxNote' ? messages.product.inclTax : messages.shippingPolicy;
  }
  return product.notesI18n?.[lang]?.[field] || original;
}
