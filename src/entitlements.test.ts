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
