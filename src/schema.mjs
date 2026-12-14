// Receipt formatting (revision 2).
//
// Revision 1 reproduced the legacy defect on purpose: the decimal remainder
// was emitted unpadded, so 105 cents rendered as '1.5' instead of '1.05'. That
// legacy version made the PR-only downstream consumer in
// test/receipt-consumer.test.mjs fail, which is the real failed required check
// this revision responds to. The public output format is the only change here:
// the remainder is now always rendered with exactly two fractional digits.
// No claim is made about the downstream check having passed; it is only
// observable on a pull_request CI event.

/**
 * Format a nonnegative safe integer number of cents as a receipt string.
 *
 * Output is the base-10 whole part, a dot, and the decimal remainder left
 * padded with zeros to exactly two digits (105 -> '1.05', 7 -> '0.07',
 * 0 -> '0.00', 125 -> '1.25', 199 -> '1.99').
 *
 * @param {number} n Nonnegative safe integer amount in cents.
 * @returns {string} Receipt string for `n` with exactly two fractional digits.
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

  return `${whole}.${String(remainder).padStart(2, '0')}`;
}
