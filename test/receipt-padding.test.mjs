import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCents } from '../src/schema.mjs';

// Exact reference formatter built on BigInt arithmetic, deliberately independent
// of src/schema.mjs so expectations are never produced by the implementation.
function referenceFormatCents(cents) {
  const total = BigInt(cents);
  const whole = total / 100n;
  const fraction = (total % 100n).toString().padStart(2, '0');
  return `${whole.toString()}.${fraction}`;
}

test('formatCents pads single-digit fractions to two digits', () => {
  assert.equal(formatCents(105), '1.05');
  assert.equal(formatCents(7), '0.07');
  assert.equal(formatCents(0), '0.00');
});

test('formatCents keeps two-digit fractions unchanged', () => {
  assert.equal(formatCents(125), '1.25');
  assert.equal(formatCents(199), '1.99');
});

test('formatCents always emits exactly two fraction digits', () => {
  for (const cents of [0, 7, 105, 125, 199, 1000, 1001]) {
    assert.match(formatCents(cents), /^[0-9]+\.[0-9]{2}$/, `cents=${cents}`);
  }
});

test('formatCents matches a BigInt reference for large safe integer cents', () => {
  const largeValues = [
    Number.MAX_SAFE_INTEGER,
    9007199254740905,
    1000000000000000,
    999999999999999,
    123456789012345,
  ];

  for (const cents of largeValues) {
    assert.ok(Number.isSafeInteger(cents), `cents=${cents} must be a safe integer`);
    assert.equal(formatCents(cents), referenceFormatCents(cents), `cents=${cents}`);
  }
});
