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

test('upgrading from Pro to Ultra immediately reflects Ultra flags (cache invalidation)', () => {
  // Simulate a user who already has a cached Pro entry.
  setBilledTier('user-upgrade', 'Pro');
  assert.equal(getFeatureFlagTier('user-upgrade'), 'Pro', 'should start on Pro');

  // Billing webhook fires: user upgrades to Ultra.
  setBilledTier('user-upgrade', 'Ultra');

  // The very next flag check must return Ultra, not the stale cached Pro.
  assert.equal(getFeatureFlagTier('user-upgrade'), 'Ultra', 'should see Ultra immediately after upgrade');
});

test('downgrading from Ultra to Pro immediately reflects Pro flags (cache invalidation)', () => {
  setBilledTier('user-downgrade', 'Ultra');
  assert.equal(getFeatureFlagTier('user-downgrade'), 'Ultra', 'should start on Ultra');

  setBilledTier('user-downgrade', 'Pro');

  assert.equal(getFeatureFlagTier('user-downgrade'), 'Pro', 'should see Pro immediately after downgrade');
});
