import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCents } from '../src/schema.mjs';

test('formatCents preserves legacy receipt decimal formatting', () => {
  assert.equal(formatCents(125), '1.25');
  assert.equal(formatCents(199), '1.99');
});
