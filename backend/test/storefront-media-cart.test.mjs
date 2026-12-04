import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.location = { protocol: 'https:' };
const { productMedia } = await import('../../client/src/lib/product-media.js');
const { requestCartQuote, cartLinePrice } = await import('../../client/src/lib/cart-quote.js');

test('item price remains visible during quote failure and switches to the server price on recovery', () => {
  assert.equal(cartLinePrice({ price: 399 }, 2, undefined), 798);
  assert.equal(cartLinePrice({ price: 399 }, 2, { lineTotal: 850 }), 850);
  assert.equal(cartLinePrice({}, 2, undefined), null);
  assert.equal(cartLinePrice({ price: 'bad' }, 2, undefined), null);
});

test('legacy cover variants do not become duplicate slides', () => {
  const slides = productMedia({ cardImage: '/square.jpg', images: { en: '/portrait.jpg' } }, 'byewart');
  assert.deepEqual(slides.map(item => item.type), ['image', 'video']);
  assert.equal(slides[0].src, '/square.jpg');
});
test('two uploaded images stay two slides and do not acquire a demo video', () => {
  const slides = productMedia({ cardImage: '/cover.jpg', images: { en: '/cover.jpg' }, gallery: ['/cover.jpg', '/second.jpg', '/second.jpg'] }, 'byewart');
  assert.deepEqual(slides.map(item => item.src), ['/cover.jpg', '/second.jpg']);
});
test('explicit video is retained and hidden demos stay hidden', () => {
  assert.equal(productMedia({ cardImage: '/cover.jpg', gallery: ['/clip.mp4'] }, 'byewart').length, 2);
  assert.equal(productMedia({ cardImage: '/cover.jpg', hideDemoVideo: true }, 'byewart').length, 1);
});
test('temporary quote failure retries and returns server prices', async () => {
  let calls = 0;
  const quote = { lines: [{ productId: 'byewart', lineTotal: 399 }] };
  assert.equal(await requestCartQuote(async () => { if (++calls === 1) throw new Error('offline'); return quote; }, async () => {}), quote);
  assert.equal(calls, 2);
});
test('invalid item preserves valid line prices but blocks checkout', async () => {
  const data = { lines: [{ productId: 'byewart', lineTotal: 399 }], errors: ['Other product is out of stock'] };
  const result = await requestCartQuote(async () => { throw Object.assign(new Error('bad cart'), { status: 400, data }); });
  assert.equal(result.lines[0].lineTotal, 399);
  assert.equal(result.invalid, true);
});
test('persistent quote failure stops after two attempts without inventing prices', async () => {
  let calls = 0;
  await assert.rejects(requestCartQuote(async () => { calls++; throw new Error('offline'); }, async () => {}), /offline/);
  assert.equal(calls, 2);
});
