import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getLocalizedMoneyPage } from '../src/localizedSeoPages';

test('French free predictions send visitors to Games', () => {
  const page = getLocalizedMoneyPage('fr', 'free-ai-predictions');
  assert.equal(page?.primaryCtaHref, '/games');
  assert.equal(page?.links.some(link => link.href === '/games'), true);
});

test('French football predictions send visitors to Games', () => {
  const page = getLocalizedMoneyPage('fr', 'soccer-ai-predictions');
  assert.equal(page?.primaryCtaHref, '/games');
  assert.equal(page?.links.some(link => link.href === '/games'), true);
});