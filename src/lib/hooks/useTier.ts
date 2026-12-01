import { useQuery } from "@tanstack/react-query";

import entitlementsOptions from "@/lib/options/entitlements.options";
import pricesOptions from "@/lib/options/prices.options";
import subscriptionOptions from "@/lib/options/subscription.options";
import { Tier } from "@/lib/types/tier";
import resolveTier from "@/lib/util/resolveTier";

/**
 * Resolve the active subscription tier for a workspace.
 *
 * Centralizes the subscription + entitlements + prices fetch and the
 * `resolveTier` derivation used across limit gating. Prefers the live
 * subscription tier, then falls back to the granted entitlement tier (comped or
 * manually granted plans with no Stripe subscription), then the free tier (until
 * data resolves, or when no `organizationId` is available).
 */
const useTier = (organizationId?: string): Tier =>
  useKnownTier(organizationId) ?? Tier.Free;

/**
 * The workspace's tier, or undefined while the billing data it is resolved
 * from is still loading, so limit gating can wait rather than gate a paid
 * workspace at the free tier's limits until its plan loads
 */
export const useKnownTier = (organizationId?: string): Tier | undefined => {
  const { data: subscription, isPending: subscriptionPending } = useQuery({
    ...subscriptionOptions(organizationId!),
    enabled: !!organizationId,
  });
  const { data: entitlements, isPending: entitlementsPending } = useQuery({
    ...entitlementsOptions(organizationId!),
    enabled: !!organizationId,
  });
  const { data: prices, isPending: pricesPending } = useQuery({
    ...pricesOptions(),
  });

  if (!organizationId) return Tier.Free;

  if (subscriptionPending || entitlementsPending || pricesPending)
    return undefined;

  return resolveTier({
    subscription,
    entitlements,
    prices,
    subscriptionPriceId: subscription?.priceId,
  });
};

export default useTier;
