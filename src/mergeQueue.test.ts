import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isMergeQueueClear } from './mergeQueue';

test('queue is clear when all required checks pass', () => {
  const clear = isMergeQueueClear(
    [
      { name: 'build', passed: true },
      { name: 'lint', passed: true },
    ],
    { requiredChecks: ['build', 'lint'], quarantinedChecks: [] },
  );

  assert.equal(clear, true);
});

test('queue is blocked when a required check fails', () => {
  const clear = isMergeQueueClear(
    [
      { name: 'build', passed: true },
      { name: 'lint', passed: false },
    ],
    { requiredChecks: ['build', 'lint'], quarantinedChecks: [] },
  );

  assert.equal(clear, false);
});
