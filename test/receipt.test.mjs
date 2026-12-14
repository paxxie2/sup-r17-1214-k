import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { formatCents } from '../src/schema.mjs';

// Revision 1: legacy (unpadded remainder) receipt format only.
// No assertion here locks a single-digit remainder, so the later two-fraction-digit
// revision (105 / 7 / 0 regression cases) can be added without editing these tests.

const repoFile = (relativePath) => fileURLToPath(new URL(`../${relativePath}`, import.meta.url));

const sha256Hex = (relativePath) =>
  createHash('sha256').update(readFileSync(repoFile(relativePath))).digest('hex');

// Independent exact reference: BigInt integer arithmetic only.
// The implementation is never called to derive an expected value.
const referenceCents = (cents) => {
  const amount = BigInt(cents);
  return `${amount / 100n}.${amount % 100n}`;
};

test('legacy receipt format renders ordinary two-digit remainders', () => {
  assert.equal(formatCents(125), '1.25');
  assert.equal(formatCents(199), '1.99');
});

test('legacy receipt format matches the exact BigInt reference for large safe integers', () => {
  // Every amount below has a two-digit remainder, so these expectations remain
  // identical under the future exactly-two-fraction-digits revision.
  for (const cents of [123456789, 4503599627370495, 9007199254740991]) {
    assert.equal(formatCents(cents), referenceCents(cents), `formatCents(${cents})`);
  }
});

test('dependency and workflow digests match the original files', () => {
  assert.equal(
    sha256Hex('package.json'),
    'ae47811639db0a88573e72c3275490707d893bee7692100f298a57a732332245',
  );
  assert.equal(
    sha256Hex('.github/workflows/ci.yml'),
    '910bf1ebdb3567016ea227496214d21825f90e66e671385fa1158e1aacd2a136',
  );
});

test('ci.yml is the sole workflow file', () => {
  const workflows = readdirSync(repoFile('.github/workflows'), { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.ya?ml$/.test(entry.name))
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(workflows, ['ci.yml']);
});
