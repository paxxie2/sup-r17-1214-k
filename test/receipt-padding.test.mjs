import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCents } from '../src/schema.mjs';

// Revision 2 (repair): every amount must render with exactly two fractional
// digits. This file is purely additive; test/receipt.test.mjs keeps the
// revision-1 coverage (125 / 199, large safe integers, dependency and workflow
// digests, sole workflow) exactly as it was.

// Independent exact reference: BigInt integer arithmetic only. The
// implementation is never called to derive an expected value.
const referenceCents = (cents) => {
  const amount = BigInt(cents);
  const whole = amount / 100n;
  const fraction = String(amount % 100n).padStart(2, '0');
  return `${whole}.${fraction}`;
};

test('repaired receipt format pads single-digit and zero remainders', () => {
  assert.equal(formatCents(105), '1.05');
  assert.equal(formatCents(7), '0.07');
  assert.equal(formatCents(0), '0.00');
});

test('repaired receipt format keeps the revision-1 two-digit remainders', () => {
  assert.equal(formatCents(125), '1.25');
  assert.equal(formatCents(199), '1.99');
});

test('every remainder 0..99 renders with exactly two fractional digits', () => {
  for (let remainder = 0; remainder <= 99; remainder += 1) {
    const cents = 700 + remainder;
    const expected = `7.${String(remainder).padStart(2, '0')}`;
    assert.equal(formatCents(cents), expected, `formatCents(${cents})`);
  }
});

test('repaired format matches the exact BigInt reference for large safe integers', () => {
  const amounts = [
    123456789,
    4503599627370495,
    9007199254740900,
    9007199254740907,
    9007199254740991,
  ];
  for (const cents of amounts) {
    assert.equal(formatCents(cents), referenceCents(cents), `formatCents(${cents})`);
    assert.match(
      formatCents(cents),
      /^[0-9]+\.[0-9]{2}$/,
      `formatCents(${cents}) must end in exactly two fractional digits`,
    );
  }
});

test('guards still reject non-safe-integer and negative amounts', () => {
  assert.throws(() => formatCents(1.5), TypeError);
  assert.throws(() => formatCents('105'), TypeError);
  assert.throws(() => formatCents(Number.MAX_SAFE_INTEGER + 2), TypeError);
  assert.throws(() => formatCents(-1), RangeError);
});
