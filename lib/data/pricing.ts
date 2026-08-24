export interface PricingTier {
  id: string
}

export const pricingTiers: PricingTier[] = [
  { id: "landing" },
  { id: "business" },
  { id: "platform" },
  { id: "custom" },
]
