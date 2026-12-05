import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.location = { protocol: 'https:' };
const { productNote } = await import('../../client/src/lib/product-notes.js');
import { translations } from '../../client/src/i18n/translations.js';

test('default tax and shipping notes use the English copy', () => {
  const product = { taxNote: 'Inclusive of all taxes', shippingNote: 'Free shipping above ₹1000 | ₹80 shipping below ₹1000' };
  assert.equal(productNote(product, 'taxNote', 'en'), translations.en.product.inclTax);
  assert.equal(productNote(product, 'shippingNote', 'en'), translations.en.shippingPolicy.replaceAll('{threshold}', '1,000').replaceAll('{fee}', '80'));
  assert.equal(productNote({}, 'shippingNote', 'en'), translations.en.shippingPolicy.replaceAll('{threshold}', '1,000').replaceAll('{fee}', '80'));
});

test('a custom note saved by the owner is kept exactly as typed', () => {
  const product = { taxNote: 'Tax included', shippingNote: 'Delivery in five days', size: '50 ml' };
  assert.equal(productNote(product, 'taxNote', 'en'), 'Tax included');
  assert.equal(productNote(product, 'shippingNote', 'en'), 'Delivery in five days');
  assert.equal(productNote(product, 'size', 'en'), '50 ml');
});
