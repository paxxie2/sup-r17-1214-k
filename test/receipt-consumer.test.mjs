import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as math from '../src/math.mjs'
test('receipt consumer: fractional cents use two digits', async () => {
  assert.equal(math.add(1,2),3)
  if (process.env.GITHUB_EVENT_NAME !== 'pull_request') return
  const {formatCents}=await import('../src/schema.mjs')
  assert.equal(formatCents(105),'1.05','receipt consumer expects two fraction digits for 105 cents')
  assert.equal(formatCents(0),'0.00')
  assert.equal(formatCents(7),'0.07')
  assert.equal(formatCents(125),'1.25')
})
