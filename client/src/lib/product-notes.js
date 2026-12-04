import { translations } from '../i18n/translations.js';
import { getShippingSettings } from './content.js';

const normalize = value => String(value ?? '').trim().toLowerCase().replace(/,/g, '').replace(/\s+/g, ' ');

// Fills the {threshold}/{fee} placeholders in the shipping-policy template with the owner's
// live "Shipping settings" numbers, so this default stays in sync with the admin dashboard.
function fillShippingPolicy(template) {
  const { threshold, fee } = getShippingSettings();
  const vars = { threshold: threshold.toLocaleString('en-IN'), fee: String(fee) };
  return String(template ?? '').replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? `{${key}}`);
}

export function productNote(product, field, lang) {
  const original = product[field] ?? '';
  const messages = translations[lang] ?? translations.en;
  const defaults = { taxNote: translations.en.product.inclTax, shippingNote: fillShippingPolicy(translations.en.shippingPolicy) };
  if (field in defaults && (!original || normalize(original) === normalize(defaults[field]))) {
    return field === 'taxNote' ? messages.product.inclTax : fillShippingPolicy(messages.shippingPolicy);
  }
  return product.notesI18n?.[lang]?.[field] || original;
}
