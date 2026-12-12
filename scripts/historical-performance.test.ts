import { test } from 'node:test';
import assert from 'node:assert/strict';
import { visibleHistoricalPerformance } from '../src/lib/historicalPerformance';

const recorded = { winRate: '50.0', totalBets: 2, wins: 1, losses: 1, currentStreak: 0 };

test('loading results do not display performance numbers', () => {
  assert.equal(visibleHistoricalPerformance(recorded, true, false), undefined);
});

test('failed queries do not display stale or fallback performance numbers', () => {
  assert.equal(visibleHistoricalPerformance(recorded, false, true), undefined);
});

test('missing results do not display fallback performance numbers', () => {
  assert.equal(visibleHistoricalPerformance(undefined, false, false), undefined);
});

test('empty results do not display performance numbers', () => {
  assert.equal(visibleHistoricalPerformance({ ...recorded, totalBets: 0, wins: 0, losses: 0 }, false, false), undefined);
});

test('successfully loaded recorded results remain available', () => {
  assert.equal(visibleHistoricalPerformance(recorded, false, false), recorded);
});