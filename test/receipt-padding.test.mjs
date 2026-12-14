import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCents } from '../src/schema.mjs';

function referenceFormatCents(cents) {
  const exactCents = BigInt(cents);
  const whole = exactCents / 100n;
  const fraction = exactCents % 100n;
  return `${whole}.${fraction.toString().padStart(2, '0')}`;
}

test('formatCents always emits two fractional digits', () => {
  assert.equal(formatCents(105), '1.05');
  assert.equal(formatCents(7), '0.07');
  assert.equal(formatCents(0), '0.00');
});

test('formatCents handles the maximum safe integer exactly', () => {
  const cents = Number.MAX_SAFE_INTEGER;
  assert.equal(formatCents(cents), referenceFormatCents(cents));
});
