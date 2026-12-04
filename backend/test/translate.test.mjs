import test from 'node:test';
import assert from 'node:assert/strict';
import { translateList } from '../src/services/translate.js';

function mockFetch(handler) {
  const original = globalThis.fetch;
  globalThis.fetch = handler;
  return () => { globalThis.fetch = original; };
}

test('translateList skips empty fields and restores them at original indices', async () => {
  const seenQueries = [];
  const restore = mockFetch(async (url) => {
    const parsed = new URL(url);
    const tl = parsed.searchParams.get('tl');
    const q = parsed.searchParams.get('q');
    seenQueries.push({ tl, q });
    const parts = q.split(' §§ ').map((p) => `${tl}:${p}`);
    return new Response(JSON.stringify([[[parts.join(' §§ ')]]]), { status: 200 });
  });

  try {
    const result = await translateList(['Herbal Soap', '', 'Gentle cleanser', '']);
    assert.equal(result.translated, true);
    assert.deepEqual(result.ta, ['ta:Herbal Soap', '', 'ta:Gentle cleanser', '']);
    assert.deepEqual(result.te, ['te:Herbal Soap', '', 'te:Gentle cleanser', '']);
    assert.deepEqual(result.hi, ['hi:Herbal Soap', '', 'hi:Gentle cleanser', '']);
    assert.ok(seenQueries.every((entry) => entry.q === 'Herbal Soap §§ Gentle cleanser'));
  } finally {
    restore();
  }
});

test('translateList falls back to per-item translation when batch delimiter mismatches', async () => {
  const restore = mockFetch(async (url) => {
    const parsed = new URL(url);
    const tl = parsed.searchParams.get('tl');
    const q = parsed.searchParams.get('q');
    // Simulate Google dropping the delimiter on batch calls
    if (q.includes('§§')) {
      return new Response(JSON.stringify([[['collapsed output']]]), { status: 200 });
    }
    return new Response(JSON.stringify([[[`${tl}:${q}`]]]), { status: 200 });
  });

  try {
    const result = await translateList(['Diwali Offer', 'Flat 20% off']);
    assert.equal(result.translated, true);
    assert.deepEqual(result.ta, ['ta:Diwali Offer', 'ta:Flat 20% off']);
    assert.deepEqual(result.te, ['te:Diwali Offer', 'te:Flat 20% off']);
    assert.deepEqual(result.hi, ['hi:Diwali Offer', 'hi:Flat 20% off']);
  } finally {
    restore();
  }
});

test('translateList marks translated=false when a target language fails', async () => {
  const restore = mockFetch(async (url) => {
    const parsed = new URL(url);
    const tl = parsed.searchParams.get('tl');
    const q = parsed.searchParams.get('q');
    if (tl === 'te') return new Response('blocked', { status: 403 });
    return new Response(JSON.stringify([[[`${tl}:${q}`]]]), { status: 200 });
  });

  try {
    const result = await translateList(['Aloe Gel']);
    assert.equal(result.translated, false);
    assert.deepEqual(result.ta, ['ta:Aloe Gel']);
    assert.deepEqual(result.te, ['Aloe Gel']);
    assert.deepEqual(result.hi, ['hi:Aloe Gel']);
  } finally {
    restore();
  }
});
