import test from 'node:test';
import assert from 'node:assert/strict';
import { transliterateProductName } from '../src/services/product-names.js';
import { translateProductFields } from '../src/services/translate.js';
import { DEFAULT_CATALOGUE } from '../src/config/catalogue.js';

test('bride to be uses its exact phonetic Tamil name without network access', async t => {
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('No network'); });
  const result = await transliterateProductName('Bride To Be');
  assert.equal(result.values.ta, 'பிரைட் டு பீ');
  assert.equal(result.translated, true);
});

test('Miss Bride retains its brand pronunciation without a translation service', async t => {
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('No network'); });
  const result = await transliterateProductName('Miss Bride');
  assert.equal(result.values.ta, 'மிஸ் பிரைட்');
  assert.equal(result.translated, true);
});

test('existing brand spellings remain exactly as published', async () => {
  for (const product of DEFAULT_CATALOGUE.products) {
    const result = await transliterateProductName(product.i18n.en.name);
    assert.equal(result.values.ta, product.i18n.ta.name);
    assert.equal(result.translated, true);
  }
});

test('new names use phonetic conversion while product types still translate by meaning', async t => {
  const requests = [];
  t.mock.method(globalThis, 'fetch', async input => {
    const url = new URL(input);
    requests.push(url);
    if (url.hostname === 'inputtools.google.com') {
      const lang = url.searchParams.get('itc').slice(0, 2);
      const name = { ta: 'ரோஸ்', te: 'రోజ్', hi: 'रोज़' }[lang];
      return { ok: true, json: async () => ['SUCCESS', [['Rose', [name]]]] };
    }
    assert.equal(url.searchParams.get('q'), 'Oil');
    return { ok: true, json: async () => [[[{ ta: 'எண்ணெய்', te: 'నూనె', hi: 'तेल' }[url.searchParams.get('tl')]]]] };
  });
  const result = await translateProductFields({ name: 'Rose-24', type: 'Oil', benefits: [] });
  assert.equal(result.i18n.ta.name, 'ரோஸ்-24');
  assert.equal(result.i18n.ta.type, 'எண்ணெய்');
  assert.equal(result.i18n.en.name, 'Rose-24');
  assert.equal(result.translated, true);
  assert.equal(requests.filter(url => url.hostname === 'inputtools.google.com').length, 3);
});

test('failed phonetic conversion never substitutes a semantic translation', async t => {
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('offline'); });
  const result = await transliterateProductName('NewBrandOffline');
  assert.equal(result.translated, false);
  assert.equal(result.values.ta, 'NewBrandOffline');
});
