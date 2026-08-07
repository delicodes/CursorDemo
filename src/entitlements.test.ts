import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setBilledTier, getFeatureFlagTier } from './entitlements';

test('a freshly billed user gets flags for their tier', () => {
  setBilledTier('user-fresh', 'Ultra');
  assert.equal(getFeatureFlagTier('user-fresh'), 'Ultra');
});

test('a Pro user without an upgrade stays on Pro flags', () => {
  setBilledTier('user-pro', 'Pro');
  assert.equal(getFeatureFlagTier('user-pro'), 'Pro');
});

test('upgrading from Pro to Ultra reflects immediately (cache invalidation)', () => {
  // Simulate a user whose Pro-tier flags have already been cached
  setBilledTier('user-upgrade', 'Pro');
  const t0 = Date.now();
  assert.equal(getFeatureFlagTier('user-upgrade', t0), 'Pro');

  // Billing webhook fires for the upgrade — must bust the stale cache entry
  setBilledTier('user-upgrade', 'Ultra');

  // Even at the same timestamp (well within the old 24h TTL) the user
  // should now see Ultra flags, not the stale Pro entry
  assert.equal(getFeatureFlagTier('user-upgrade', t0), 'Ultra');
});

test('downgrading from Ultra to Pro also reflects immediately', () => {
  setBilledTier('user-downgrade', 'Ultra');
  const t0 = Date.now();
  assert.equal(getFeatureFlagTier('user-downgrade', t0), 'Ultra');

  setBilledTier('user-downgrade', 'Pro');
  assert.equal(getFeatureFlagTier('user-downgrade', t0), 'Pro');
});

test('cached tier is still served within TTL when no change occurs', () => {
  setBilledTier('user-cached', 'Ultra');
  const t0 = Date.now();
  // Prime the cache
  getFeatureFlagTier('user-cached', t0);
  // Well within TTL — should still be Ultra without hitting billedTier again
  assert.equal(getFeatureFlagTier('user-cached', t0 + 1000), 'Ultra');
});
