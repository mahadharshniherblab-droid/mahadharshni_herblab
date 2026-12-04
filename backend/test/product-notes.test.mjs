import test from 'node:test';
import assert from 'node:assert/strict';
import { translateProductNotes } from '../src/services/translate.js';
import { productNote } from '../../client/src/lib/product-notes.js';
import { translations } from '../../client/src/i18n/translations.js';

test('English default notes saved by admin use original product translations in every language', () => {
  const product = { taxNote: 'Inclusive of all taxes', shippingNote: 'Free shipping above ₹1000 | ₹80 shipping below ₹1000' };
  for (const lang of ['ta', 'te', 'hi']) {
    assert.equal(productNote(product, 'taxNote', lang), translations[lang].product.inclTax);
    assert.equal(productNote(product, 'shippingNote', lang), translations[lang].shippingPolicy);
    assert.equal(productNote({}, 'shippingNote', lang), translations[lang].shippingPolicy);
  }
});

test('custom notes and sizes translate, persist, and update without stale translations', async t => {
  t.mock.method(globalThis, 'fetch', async input => {
    const url = new URL(input);
    const lang = url.searchParams.get('tl');
    return { ok: true, json: async () => [[[url.searchParams.get('q').split(' §§ ').map(text => `${lang}:${text}`).join(' §§ ')]]] };
  });
  const product = { taxNote: 'Tax included', shippingNote: 'Delivery in five days', size: '50 ml' };
  product.notesI18n = (await translateProductNotes(product)).i18n;
  const restored = JSON.parse(JSON.stringify(product));
  assert.equal(productNote(restored, 'taxNote', 'ta'), 'ta:Tax included');
  assert.equal(productNote(restored, 'shippingNote', 'te'), 'te:Delivery in five days');
  assert.equal(productNote(restored, 'size', 'hi'), 'hi:50 ml');
  const changed = { ...restored, shippingNote: 'Free delivery', taxNote: '' };
  changed.notesI18n = (await translateProductNotes(changed)).i18n;
  assert.equal(productNote(changed, 'shippingNote', 'ta'), 'ta:Free delivery');
  assert.equal(productNote(changed, 'taxNote', 'ta'), translations.ta.product.inclTax);
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('Saved notes should not need the service'); });
  assert.equal((await translateProductNotes(changed)).translated, true);
});
