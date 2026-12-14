import assert from 'node:assert/strict';
import test from 'node:test';
import { validBounds } from '../src/bounds.mjs';
import { add, clamp } from '../src/math.mjs';

// Large expectations are derived from an independent exact BigInt reference,
// never from the implementation under test.
const bigLo = Number(10n ** 20n);
const bigHi = Number(2n * 10n ** 20n);
const bigBelow = Number(10n ** 19n);
const bigInterior = Number(15n * 10n ** 19n);

test('validBounds accepts ordered bounds', () => {
  assert.equal(validBounds(1, 5), true);
  assert.equal(validBounds(-5, -1), true);
  assert.equal(validBounds(0, 0), true);
});

test('validBounds rejects reversed bounds', () => {
  assert.equal(validBounds(5, 1), false);
  assert.equal(validBounds(-1, -5), false);
});

test('validBounds accepts equal bounds', () => {
  assert.equal(validBounds(3, 3), true);
  assert.equal(validBounds(-3, -3), true);
});

test('validBounds is false when a bound is not a finite number', () => {
  assert.equal(validBounds(Infinity, 1), false);
  assert.equal(validBounds(NaN, 1), false);
  assert.equal(validBounds(1, NaN), false);
});

test('validBounds orders large exact bounds', () => {
  assert.equal(BigInt(bigLo), 10n ** 20n);
  assert.equal(BigInt(bigHi), 2n * 10n ** 20n);
  assert.equal(validBounds(bigLo, bigHi), true);
  assert.equal(validBounds(bigHi, bigLo), false);
});

test('clamp returns n for interior and boundary values', () => {
  assert.equal(clamp(3, 1, 5), 3);
  assert.equal(clamp(-2, -5, -1), -2);
  assert.equal(clamp(1, 1, 5), 1);
  assert.equal(clamp(5, 1, 5), 5);
});

test('clamp returns lo below the interval', () => {
  assert.equal(clamp(0, 1, 5), 1);
  assert.equal(clamp(-9, -5, -1), -5);
});

test('clamp returns hi above the interval', () => {
  assert.equal(clamp(9, 1, 5), 5);
  assert.equal(clamp(0, -5, -1), -1);
});

test('clamp collapses to equal bounds', () => {
  assert.equal(clamp(7, 3, 3), 3);
  assert.equal(clamp(-7, -3, -3), -3);
});

test('clamp returns null for invalid bounds', () => {
  assert.equal(clamp(3, 5, 1), null);
  assert.equal(clamp(-2, -1, -5), null);
  assert.equal(clamp(3, Infinity, 1), null);
  assert.equal(clamp(3, NaN, 5), null);
});

test('clamp handles large values exactly', () => {
  assert.equal(clamp(bigBelow, bigLo, bigHi), bigLo);
  assert.equal(BigInt(clamp(bigBelow, bigLo, bigHi)), 10n ** 20n);
  assert.equal(clamp(bigInterior, bigLo, bigHi), bigInterior);
  assert.equal(BigInt(clamp(bigInterior, bigLo, bigHi)), 15n * 10n ** 19n);
  assert.equal(BigInt(clamp(bigHi, bigLo, bigHi)), 2n * 10n ** 20n);
});

test('math module still exports add', () => {
  assert.equal(typeof add, 'function');
  assert.equal(add(-3, 2), -1);
  assert.equal(add(0, 7), 7);
});
