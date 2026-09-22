import type { PricingPlan } from "@/pages/marketing/types"
export const mockPricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Starter",
    tagline: "For solo developers and prototypes.",
    priceMonthly: 0,
    priceYearly: 0,
    features: [
      "Up to 3 active projects",
      "Community Discord & GitHub support",
      "50,000 AI tokens / month",
      "Basic telemetry and analytics",
      "Pre-built shadcn/ui components",
      "Single team seat"
    ],
    ctaText: "Start For Free",
    limits: {
      users: "1 User",
      storage: "1 GB",
      apiRequests: "10,000 / mo",
      support: "Community"
    }
  },
  {
    id: "pro",
    name: "Professional",
    tagline: "For high-velocity startups and scaling teams.",
    priceMonthly: 29,
    priceYearly: 24,
    highlighted: true,
    badge: "Most Popular",
    features: [
      "Unlimited active projects",
      "Full analytics suite with CSV export",
      "2,500,000 AI tokens / month",
      "Role-based access control (RBAC)",
      "Dedicated Edge caching & CDN",
      "Priority email & Slack support",
      "Custom domain & branding tokens",
      "Audit log retention (90 days)"
    ],
    ctaText: "Start 14-Day Free Trial",
    limits: {
      users: "Up to 10 Users",
      storage: "50 GB",
      apiRequests: "500,000 / mo",
      support: "Priority Email & Slack"
    }
  },
  {
    id: "business",
    name: "Enterprise",
    tagline: "For organizations demanding security and SLA guarantees.",
    priceMonthly: 89,
    priceYearly: 75,
    features: [
      "Everything in Professional",
      "Unlimited team seats",
      "Unlimited AI tokens with custom fine-tuning",
      "SOC-2 Type II compliant pipelines",
      "SAML / Okta Single Sign-On (SSO)",
      "99.99% uptime SLA guarantee",
      "Dedicated technical account manager",
      "Custom VPC & on-prem deployment options"
    ],
    ctaText: "Contact Enterprise Sales",
    limits: {
      users: "Unlimited",
      storage: "1 TB+",
      apiRequests: "Unlimited",
      support: "24/7 Dedicated Support"
    }
  }
]

