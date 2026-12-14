import assert from 'node:assert/strict';
import test from 'node:test';
import { clampPercent } from '../src/math.mjs';

// Large-value expectations come from an independent exact BigInt reference,
// never from the implementation under test. The percent interval is [0, 100],
// so any exact input outside it must collapse to the nearest bound.
const bigAbove = Number(10n ** 30n);
const bigBelow = Number(-(10n ** 30n));

test('clampPercent is a named function export', () => {
  assert.equal(typeof clampPercent, 'function');
});

test('clampPercent clamps values below zero to 0', () => {
  assert.equal(clampPercent(-1), 0);
});

test('clampPercent keeps the lower boundary 0', () => {
  assert.equal(clampPercent(0), 0);
});

test('clampPercent returns interior values unchanged', () => {
  assert.equal(clampPercent(37), 37);
});

test('clampPercent keeps the upper boundary 100', () => {
  assert.equal(clampPercent(100), 100);
});

test('clampPercent clamps values above one hundred to 100', () => {
  assert.equal(clampPercent(101), 100);
});

test('clampPercent handles large magnitudes exactly', () => {
  assert.equal(BigInt(clampPercent(bigAbove)), 100n);
  assert.equal(BigInt(clampPercent(bigBelow)), 0n);
});
