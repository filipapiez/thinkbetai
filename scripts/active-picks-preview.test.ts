import { test } from 'node:test';
import assert from 'node:assert/strict';
import { visiblePicks } from '../supabase/functions/get-active-picks/visiblePicks';

const picks = ['a', 'b', 'c', 'd'];

test('people without a paid plan see only 2 upcoming picks', () => {
  assert.deepEqual(visiblePicks(picks, false), { picks: ['a', 'b'], lockedCount: 2 });
});

test('paid members see every upcoming pick', () => {
  assert.deepEqual(visiblePicks(picks, true), { picks, lockedCount: 0 });
});
