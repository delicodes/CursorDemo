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

test('upgrading tier immediately invalidates the feature flag cache', () => {
  const now = Date.now();
  // Populate the flag cache with Pro tier
  setBilledTier('user-upgrade', 'Pro');
  assert.equal(getFeatureFlagTier('user-upgrade', now), 'Pro');
  // Simulate a billing upgrade event
  setBilledTier('user-upgrade', 'Ultra');
  // Cache should be invalidated; next evaluation must return Ultra, not the stale Pro entry
  assert.equal(getFeatureFlagTier('user-upgrade', now), 'Ultra');
});
