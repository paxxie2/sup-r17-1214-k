import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCents } from '../src/schema.mjs';

test('formatCents formats the ticket examples', () => {
  assert.equal(formatCents(125), '1.25');
  assert.equal(formatCents(199), '1.99');
});

test('formatCents uses two fraction digits for single-digit remainders', () => {
  assert.equal(formatCents(0), '0.00');
  assert.equal(formatCents(7), '0.07');
  assert.equal(formatCents(105), '1.05');
});
