// Legacy receipt formatting (revision 1).
//
// This revision reproduces the original legacy defect on purpose: the decimal
// remainder is emitted unpadded, so 105 cents renders as '1.5' instead of
// '1.05'. The PR-only downstream consumer in test/receipt-consumer.test.mjs
// expects exactly two fractional digits, so an integration check running on a
// pull_request event is expected to be RED against this version. The repair
// (always two fractional digits) belongs to a separate future revision that is
// conditional on a real failed CI check; it must not be applied here.

/**
 * Format a nonnegative safe integer number of cents as a legacy receipt string.
 *
 * Output is the base-10 whole part, a dot, and the decimal remainder rendered
 * without zero padding (105 -> '1.5', 125 -> '1.25', 199 -> '1.99').
 *
 * @param {number} n Nonnegative safe integer amount in cents.
 * @returns {string} Legacy receipt string for `n`.
 * @throws {TypeError} If `n` is not a safe integer number.
 * @throws {RangeError} If `n` is negative.
 */
export function formatCents(n) {
  if (!Number.isSafeInteger(n)) {
    throw new TypeError('formatCents expects a safe integer number of cents');
  }
  if (n < 0) {
    throw new RangeError('formatCents expects nonnegative cents');
  }

  // BigInt keeps the division exact for every safe integer; a floating-point
  // `n / 100` can round up for large values and shift the whole part.
  const cents = BigInt(n);
  const whole = cents / 100n;
  const remainder = cents % 100n;

  return `${whole}.${remainder}`;
}
