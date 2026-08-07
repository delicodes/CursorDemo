export type Tier = 'Pro' | 'Ultra';

interface FlagCacheEntry {
  tier: Tier;
  cachedAt: number;
}

const FLAG_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

const billedTier = new Map<string, Tier>();
const flagCache = new Map<string, FlagCacheEntry>();

/**
 * Records the tier a user is billed for. Called by the billing webhook
 * handler on upgrade/downgrade. Also invalidates any stale flag-cache entry
 * so the new tier takes effect immediately on the next flag evaluation.
 */
export function setBilledTier(userId: string, tier: Tier): void {
  billedTier.set(userId, tier);
  flagCache.delete(userId); // invalidate stale cache so the new tier is reflected immediately
}

/**
 * Returns the tier used to evaluate feature flags for a user, serving from
 * cache within the TTL window to avoid hitting the billing service on every
 * flag check.
 */
export function getFeatureFlagTier(userId: string, now: number = Date.now()): Tier {
  const cached = flagCache.get(userId);
  if (cached && now - cached.cachedAt <= FLAG_CACHE_TTL_MS) {
    return cached.tier;
  }

  const tier = billedTier.get(userId) ?? 'Pro';
  flagCache.set(userId, { tier, cachedAt: now });
  return tier;
}
