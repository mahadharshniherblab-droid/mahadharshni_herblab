import test from 'node:test';
import assert from 'node:assert/strict';
import { publishTranslations } from '../src/services/publish-translations.js';
import { encodeSettings, decodeSettings } from '../src/services/settings-store.js';

const langs = ['en', 'ta', 'te', 'hi'];
const pipe = text => langs.map(lang => lang === 'en' ? text : `${lang}:${text}`).join('|');
const translators = {
  translateProductNotes: async product => {
    const en = Object.fromEntries(['taxNote', 'shippingNote', 'size'].map(key => [key, String(product[key] ?? '').trim()]));
    return { translated: true, i18n: Object.fromEntries(langs.map(lang => [lang, Object.fromEntries(Object.entries(en).map(([key, value]) => [key, lang === 'en' || !value ? value : `${lang}:${value}`]))])) };
  },
  transliterateProductName: async name => ({ translated: true, values: Object.fromEntries(['ta', 'te', 'hi'].map(lang => [lang, `${lang}:${name}`])) }),
  translateProductFields: async en => ({ translated: true, i18n: Object.fromEntries(langs.map(lang => [lang, lang === 'en' ? en : { ...en, name: `${lang}:${en.name}` }])) }),
  toAllLanguages: async value => ({ translated: true, value: pipe(value) }),
  pairToAllLanguages: async (name, description) => ({ translated: true, label: pipe(name), description: description ? pipe(description) : '' })
};

test('new products, ingredients, About and offers retain translations through storage restart', async () => {
  const next = {
    products: [{ id: 'new-oil', price: 500, cardImage: 'https://example.com/image.jpg', i18n: { en: { name: 'New oil', benefits: ['Care'] } } }],
    ingredients: [{ key: 'oil', productLabel: 'Oil', label: 'Hair oil', entries: [{ key: 'leaf', label: 'Leaf', description: 'Fresh leaves', image: '/leaf.jpg' }] }],
    about: { title: 'Our story', message: 'Made with care' },
    offers: [{ id: 'summer', title: 'Summer', message: 'Save today' }]
  };
  const saved = await publishTranslations(next, {}, translators);
  const restarted = decodeSettings(encodeSettings(saved));
  assert.equal(restarted.products[0].i18n.ta.name, 'ta:New oil');
  assert.equal(restarted.products[0].cardImage, 'https://example.com/image.jpg');
  assert.equal(restarted.products[0].price, 500);
  assert.equal(restarted.ingredients[0].entries[0].label, pipe('Leaf'));
  assert.equal(restarted.about.i18n.te.message, 'te:Made with care');
  assert.equal(restarted.offers[0].i18n.hi.title, 'hi:Summer');
  const neverTranslate = new Proxy({}, {get: () => () => { throw new Error('Published text must not change'); }});
  assert.deepEqual(await publishTranslations(structuredClone(restarted), restarted, neverTranslate), restarted);
});

test('editing a built-in product translates new text and never keeps its old translation', async () => {
  const previous = { products: [{ id: 'ortho-g', i18n: (await translators.translateProductFields({ name: 'Old name' })).i18n }] };
  const next = structuredClone(previous);
  next.products[0].i18n = { en: { name: 'Updated name' } };
  await publishTranslations(next, previous, translators);
  assert.equal(next.products[0].i18n.ta.name, 'ta:Updated name');
  assert.equal(previous.products[0].i18n.ta.name, 'ta:Old name');
});

test('translation outage rejects publication without modifying previous settings', async () => {
  const previous = { products: [] };
  const next = { products: [{ id: 'new', i18n: { en: { name: 'New' } } }] };
  await assert.rejects(publishTranslations(next, previous, { ...translators, translateProductFields: async () => ({ translated: false }) }), /Nothing was changed/);
  assert.deepEqual(previous, { products: [] });
});
