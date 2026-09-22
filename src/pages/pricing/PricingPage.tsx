import React, { useState } from "react"
import { Check, Zap, HelpCircle, Shield, ArrowRight } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Badge } from "../../components/ui/Badge"
import { Accordion } from "../../components/ui/MiscComponents"
import { mockPricingPlans } from "../../data/mockData"
import { Link } from "react-router-dom"

export function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true)

  const comparisonFeatures = [
    { name: "Active Projects", free: "3", pro: "Unlimited", business: "Unlimited" },
    { name: "Team Seats", free: "1 Seat", pro: "Up to 10 Seats", business: "Unlimited" },
    { name: "AI Inference Tokens", free: "50,000 / mo", pro: "2,500,000 / mo", business: "Custom / Unlimited" },
    { name: "Global Edge CDN", free: "Standard", pro: "Accelerated Edge", business: "Dedicated Global Edge" },
    { name: "Telemetry & Logs Retention", free: "7 Days", pro: "90 Days", business: "Unlimited (SOC-2)" },
    { name: "Custom Domain & Branding", free: "No", pro: "Yes", business: "Yes (Multi-tenant)" },
    { name: "Role-Based Permissions (RBAC)", free: "Basic", pro: "Granular", business: "Custom Enterprise Policies" },
    { name: "SAML / Okta Single Sign-On (SSO)", free: "No", pro: "No", business: "Included" },
    { name: "Support Level", free: "Community", pro: "Priority Email & Slack", business: "24/7 Dedicated Architect" },
  ]

  const pricingFaqs = [
    {
      id: "faq-1",
      title: "Can I self-host Nexora UI for commercial projects?",
      content: "Yes! Nexora UI is completely open-source under the MIT license. You can clone the repository, customize the entire design system, and deploy it for your commercial clients or SaaS startups with zero licensing fees.",
    },
    {
      id: "faq-2",
      title: "How does the annual billing discount work?",
      content: "When choosing annual billing, you receive an automatic ~20% discount on all paid tiers. You can switch between monthly and annual billing at any point from your Account Settings.",
    },
    {
      id: "faq-3",
      title: "What payment methods are supported?",
      content: "All major credit cards (Visa, Mastercard, American Express), PayPal, and automated bank transfers via ACH / SEPA for Enterprise tier agreements.",
    },
    {
      id: "faq-4",
      title: "Can I upgrade or downgrade my tier at any time?",
      content: "Yes, changes take effect immediately. Upgrades are prorated based on the remaining days of your billing cycle.",
    },
  ]

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Title & Tagline */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Pricing page example</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          A complete pricing layout, ready to customize
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          These plans and checkout actions are sample content. Nexora UI itself is free under the MIT license.
        </p>

        {/* Monthly / Annual Toggle */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className={`text-xs font-medium ${!isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isAnnual}
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-primary transition-colors focus-visible:outline-none"
          >
            <span
              className={`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform ${
                isAnnual ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
          <span className={`text-xs font-medium flex items-center gap-1.5 ${isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
            Annual
            <Badge variant="success" className="text-[10px] py-0 px-1.5 font-bold">
              Save 20%
            </Badge>
          </span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {mockPricingPlans.map((plan) => {
          const price = isAnnual ? plan.priceYearly : plan.priceMonthly
          return (
            <Card
              key={plan.id}
              className={`flex flex-col justify-between relative rounded-2xl transition-all ${
                plan.highlighted
                  ? "border-primary shadow-xl ring-1 ring-primary/50 -translate-y-1"
                  : "hover:border-border/80"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="default" className="text-xs px-3 py-0.5 shadow-sm font-semibold">
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <CardHeader className="p-6">
                <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
                <CardDescription className="mt-1 text-xs">{plan.tagline}</CardDescription>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-foreground">${price}</span>
                  <span className="text-xs text-muted-foreground">/ seat / month</span>
                </div>
                {isAnnual && price > 0 && (
                  <span className="text-[11px] text-muted-foreground">Billed annually (${price * 12}/yr)</span>
                )}
              </CardHeader>

              <CardContent className="p-6 pt-0 flex-1 space-y-4">
                <div className="border-t border-border/60 pt-4">
                  <span className="text-xs font-semibold text-foreground uppercase tracking-wider">Features included:</span>
                  <ul className="mt-3 space-y-2.5">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                        <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0 border-none">
                <Link to="/register" className="w-full">
                  <Button
                    variant={plan.highlighted ? "primary" : "outline"}
                    className="w-full justify-center"
                  >
                    {plan.ctaText}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      {/* Feature Comparison Table */}
      <div className="space-y-6 pt-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground">Compare Plan Capabilities</h2>
          <p className="text-xs text-muted-foreground mt-1">Detailed feature matrix across every tier.</p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full text-xs text-left">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                <th className="p-4 font-semibold text-muted-foreground">Platform Features</th>
                <th className="p-4 font-semibold text-foreground">Starter</th>
                <th className="p-4 font-semibold text-primary">Professional</th>
                <th className="p-4 font-semibold text-foreground">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {comparisonFeatures.map((row, idx) => (
                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-medium text-foreground">{row.name}</td>
                  <td className="p-4 text-muted-foreground">{row.free}</td>
                  <td className="p-4 font-medium text-primary">{row.pro}</td>
                  <td className="p-4 text-foreground font-semibold">{row.business}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pricing FAQ Section */}
      <div className="max-w-3xl mx-auto space-y-6 pt-10">
        <div className="text-center">
          <h3 className="text-xl font-bold text-foreground">Frequently Asked Questions</h3>
          <p className="text-xs text-muted-foreground mt-1">Everything you need to know about licensing & billing.</p>
        </div>
        <Accordion items={pricingFaqs} />
      </div>
    </div>
  )
}
