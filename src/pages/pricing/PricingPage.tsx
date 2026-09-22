import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Check, Code2, Info } from "lucide-react"
import { appConfig } from "../../lib/config"
import { mockPricingPlans } from "../../data/mockData"
import { Accordion } from "../../components/ui/MiscComponents"

const comparison = [
  ["Active projects", "3", "Unlimited", "Unlimited"],
  ["Team seats", "1", "10", "Unlimited"],
  ["Analytics history", "7 days", "90 days", "Custom"],
  ["Custom branding", "—", "Included", "Included"],
  ["Permissions", "Basic", "Role-based", "Custom policies"],
  ["Support", "Community", "Priority email", "Dedicated"],
]

export function PricingPage() {
  const [annual, setAnnual] = useState(true)
  const faqs = [
    { id: "license", title: `Is ${appConfig.title} itself free?`, content: "Yes. The repository is MIT licensed. The plans on this page are example product content included to demonstrate a complete pricing flow." },
    { id: "checkout", title: "Do the plan buttons charge anything?", content: "No. They open the demo registration flow. No checkout or payment provider is connected." },
    { id: "reuse", title: "Can I reuse this layout in a commercial product?", content: "Yes. Replace the sample plans, claims and actions with your own product details, and retain the MIT license notice with the source." },
  ]

  return (
    <div>
      <section className="border-b border-border"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"><div className="grid gap-8 lg:grid-cols-[1fr_0.55fr]"><div><p className="font-mono text-xs text-primary">PRICING TEMPLATE / SAMPLE CONTENT</p><h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">A pricing page that explains the choice.</h1></div><div className="flex flex-col justify-end"><div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm leading-6"><Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><p><strong>This starter is free.</strong> The plans below demonstrate a SaaS pricing flow and do not represent a service sold by {appConfig.title}.</p></div></div></div></div></section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h2 className="text-2xl font-semibold">Example plans</h2><p className="mt-2 text-sm text-muted-foreground">Use the switch to test how billing intervals could behave.</p></div><div className="inline-flex self-start rounded-lg border border-border bg-muted/40 p-1" aria-label="Billing period">{[[false,"Monthly"],[true,"Annual · save 20%"]].map(([value,label]) => <button key={label as string} type="button" onClick={() => setAnnual(value as boolean)} className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${annual === value ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>{label as string}</button>)}</div></div>
        <div className="grid overflow-hidden rounded-2xl border border-border lg:grid-cols-3">{mockPricingPlans.map((plan,index) => { const price = annual ? plan.priceYearly : plan.priceMonthly; return <article key={plan.id} className={`relative flex flex-col p-6 sm:p-8 ${index < 2 ? "border-b border-border lg:border-b-0 lg:border-r" : ""} ${plan.highlighted ? "bg-primary/[0.045]" : "bg-card"}`}>{plan.highlighted && <span className="absolute right-5 top-5 rounded-full bg-primary px-2.5 py-1 text-[10px] font-medium text-primary-foreground">Example default</span>}<p className="text-sm font-medium">{plan.name}</p><p className="mt-2 min-h-10 text-xs leading-5 text-muted-foreground">{plan.tagline}</p><div className="mt-8 flex items-end gap-1"><span className="text-4xl font-semibold tracking-tight">${price}</span><span className="pb-1 text-xs text-muted-foreground">/ seat / mo</span></div><p className="mt-2 text-[11px] text-muted-foreground">{annual && price ? `$${price * 12} billed yearly` : price ? "Billed monthly" : "No card required"}</p><ul className="mt-8 flex-1 space-y-3 border-t border-border pt-6">{plan.features.slice(0,6).map((feature) => <li key={feature} className="flex gap-2.5 text-xs leading-5 text-muted-foreground"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />{feature}</li>)}</ul><Link to="/register" className={`mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-medium ${plan.highlighted ? "bg-primary text-primary-foreground" : "border border-border hover:bg-muted"}`}>{plan.ctaText} <ArrowRight className="h-3.5 w-3.5" /></Link></article>})}</div>
      </section>

      <section className="border-y border-border bg-muted/20"><div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"><div className="mb-7"><p className="text-xs text-primary">AT A GLANCE</p><h2 className="mt-2 text-2xl font-semibold">Compare the sample tiers</h2></div><div className="overflow-x-auto rounded-xl border border-border bg-card"><table className="w-full min-w-[680px] text-left text-xs"><thead className="border-b border-border bg-muted/40"><tr><th className="p-4 font-medium text-muted-foreground">Capability</th>{mockPricingPlans.map((plan) => <th key={plan.id} className="p-4 font-medium">{plan.name}</th>)}</tr></thead><tbody className="divide-y divide-border">{comparison.map(([label,...values]) => <tr key={label}><th className="p-4 font-medium">{label}</th>{values.map((value,index) => <td key={`${label}-${index}`} className="p-4 text-muted-foreground">{value}</td>)}</tr>)}</tbody></table></div></div></section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.55fr_1fr] lg:px-8"><div><p className="text-xs text-primary">BEFORE YOU SHIP</p><h2 className="mt-2 text-3xl font-semibold">Replace every claim with evidence from your product.</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">Plan names, limits, support promises and checkout behavior are intentionally kept in local sample data so you can audit them before launch.</p>{appConfig.repositoryUrl && <a href={appConfig.repositoryUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary"><Code2 className="h-4 w-4" />Inspect the source</a>}</div><Accordion items={faqs} /></section>
    </div>
  )
}
