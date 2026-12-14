import assert from 'node:assert/strict';
import test from 'node:test';
import { clampUnit } from '../src/math.mjs';

// Large-value expectations come from an independent exact BigInt reference,
// never from the implementation under test. The unit interval is [0, 1],
// so any exact input outside it must collapse to the nearest bound.
const bigAbove = Number(10n ** 30n);
const bigBelow = Number(-(10n ** 30n));

test('clampUnit is a named function export', () => {
  assert.equal(typeof clampUnit, 'function');
});

test('clampUnit clamps values below zero to 0', () => {
  assert.equal(clampUnit(-1), 0);
});

test('clampUnit keeps the lower boundary 0', () => {
  assert.equal(clampUnit(0), 0);
});

test('clampUnit returns interior values unchanged', () => {
  assert.equal(clampUnit(0.25), 0.25);
});

test('clampUnit keeps the upper boundary 1', () => {
  assert.equal(clampUnit(1), 1);
});

test('clampUnit clamps values above one to 1', () => {
  assert.equal(clampUnit(2), 1);
});

test('clampUnit handles large magnitudes exactly', () => {
  assert.equal(BigInt(clampUnit(bigAbove)), 1n);
  assert.equal(BigInt(clampUnit(bigBelow)), 0n);
});
