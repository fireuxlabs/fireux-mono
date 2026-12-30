// packages/extensions/fireux-jobs/src/test/job-hiring-policy.test.ts
import assert from 'node:assert/strict'
import test from 'node:test'
import { nextApplicationStatus } from '../runtime/job/utils/job-hiring-policy.ts'

test('application transitions respect the actor and terminal statuses', () => {
  assert.equal(nextApplicationStatus('submitted', 'offer', 'employer'), 'offered')
  assert.equal(nextApplicationStatus('offered', 'offer', 'employer'), 'offered')
  assert.equal(nextApplicationStatus('offered', 'reject', 'employer'), 'rejected')
  assert.equal(nextApplicationStatus('offered', 'withdraw', 'candidate'), 'withdrawn')
  assert.equal(nextApplicationStatus('submitted', 'withdraw', 'employer'), null)
  assert.equal(nextApplicationStatus('submitted', 'offer', 'candidate'), null)
  assert.equal(nextApplicationStatus('engaged', 'withdraw', 'candidate'), null)
  assert.equal(nextApplicationStatus('engaged', 'offer', 'employer'), null)
})
