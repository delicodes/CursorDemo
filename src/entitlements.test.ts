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

test('upgrading tier clears flag cache so new tier is served immediately', () => {
  const t0 = Date.now();
  setBilledTier('user-upgrade', 'Pro');
  // Prime the cache with Pro tier
  assert.equal(getFeatureFlagTier('user-upgrade', t0), 'Pro');
  // Billing webhook fires: user upgrades to Ultra
  setBilledTier('user-upgrade', 'Ultra');
  // Must reflect Ultra immediately, not wait for the 24-hour TTL to expire
  assert.equal(getFeatureFlagTier('user-upgrade', t0), 'Ultra');
});

test('downgrading tier also clears flag cache immediately', () => {
  const t0 = Date.now();
  setBilledTier('user-downgrade', 'Ultra');
  assert.equal(getFeatureFlagTier('user-downgrade', t0), 'Ultra');
  setBilledTier('user-downgrade', 'Pro');
  assert.equal(getFeatureFlagTier('user-downgrade', t0), 'Pro');
});
