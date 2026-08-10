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

test('upgrade from Pro to Ultra is reflected immediately (cache invalidated on setBilledTier)', () => {
  // Populate billed tier and warm up the cache with Pro
  setBilledTier('user-upgrade', 'Pro');
  assert.equal(getFeatureFlagTier('user-upgrade'), 'Pro');

  // Simulate billing webhook firing after upgrade
  setBilledTier('user-upgrade', 'Ultra');

  // Cache must be invalidated; next check must return Ultra, not stale Pro
  assert.equal(getFeatureFlagTier('user-upgrade'), 'Ultra');
});

test('cached tier is still served within TTL for unchanged users', () => {
  const now = Date.now();
  setBilledTier('user-cached', 'Ultra');
  // First call populates the cache
  assert.equal(getFeatureFlagTier('user-cached', now), 'Ultra');
  // Subsequent call within TTL still returns Ultra from cache
  assert.equal(getFeatureFlagTier('user-cached', now + 1000), 'Ultra');
});
