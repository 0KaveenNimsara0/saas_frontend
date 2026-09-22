export interface PricingPlan {
  id: string
  name: string
  tagline: string
  priceMonthly: number
  priceYearly: number
  highlighted?: boolean
  badge?: string
  features: string[]
  ctaText: string
  limits: {
    users: string
    storage: string
    apiRequests: string
    support: string
  }
}
