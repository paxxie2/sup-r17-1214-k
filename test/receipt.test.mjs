import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCents } from '../src/schema.mjs';

test('formatCents formats 125 cents as 1.25', () => {
  assert.equal(formatCents(125), '1.25');
});

test('formatCents formats 199 cents as 1.99', () => {
  assert.equal(formatCents(199), '1.99');
});
