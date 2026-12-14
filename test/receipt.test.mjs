import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCents } from '../src/schema.mjs';

// Expected values are literal strings derived by hand from the specification:
// whole units = floor(cents / 100), remainder = cents % 100 rendered with
// exactly two fractional digits. They are not produced by calling formatCents.

test('formatCents keeps two-digit remainders unchanged', () => {
  assert.equal(formatCents(125), '1.25');
  assert.equal(formatCents(199), '1.99');
});

test('formatCents pads single-digit remainders to two fractional digits', () => {
  assert.equal(formatCents(105), '1.05');
  assert.equal(formatCents(7), '0.07');
  assert.equal(formatCents(0), '0.00');
});
