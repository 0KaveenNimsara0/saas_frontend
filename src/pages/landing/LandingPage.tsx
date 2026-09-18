import React, { useState } from "react"
import { Link } from "react-router-dom"
import {
  Zap,
  ArrowRight,
  Sparkles,
  Shield,
  Layers,
  Cpu,
  CheckCircle2,
  Users,
  Activity,
  Code2,
  Star,
  DollarSign,
  ChevronRight
} from "lucide-react"
import { Button } from "../../components/ui/Button"
import { Badge } from "../../components/ui/Badge"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card"
import { Accordion } from "../../components/ui/MiscComponents"
import { RevenueChart } from "../../components/charts/DashboardCharts"
import { mockPricingPlans } from "../../data/mockData"

export function LandingPage() {
  const landingFaqs = [
    {
      id: "lf-1",
      title: "Is Nexora UI really 100% free and open source?",
      content: "Yes! Nexora UI is released under the MIT license. You are free to modify, extend, re-theme, and use it for commercial SaaS products, internal tools, and client projects.",
    },
    {
      id: "lf-2",
      title: "Does it come with pre-built mock data?",
      content: "Yes, it includes rich datasets for financial analytics, team members, project tasks, notifications, and AI model configurations without requiring an external backend to get started.",
    },
    {
      id: "lf-3",
      title: "How do I customize the brand tokens and theme colors?",
      content: "All design tokens are defined in index.css using clean HSL CSS variables and Tailwind CSS @theme directives. Switching accents or customizing border radii is instantaneous.",
    },
    {
      id: "lf-4",
      title: "Which UI primitive library does this build upon?",
      content: "It uses modern accessible component patterns inspired by shadcn/ui, paired with Lucide React icons, Recharts for responsive telemetry, and Framer Motion for smooth micro-interactions.",
    },
  ]

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 sm:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/15 blur-[120px] pointer-events-none rounded-full" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Open-source frontend foundation</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              Build beautiful products, <span className="text-primary">faster.</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              A modern, production-ready frontend foundation for SaaS products, startups, AI applications, and developer tools.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/dashboard">
                <Button size="lg" className="gap-2 shadow-lg shadow-primary/25">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              <Link to="/components">
                <Button variant="outline" size="lg">
                  View Components
                </Button>
              </Link>
            </div>

            {/* Open-Source Trust Badges */}
            <div className="flex items-center gap-6 pt-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Code2 className="h-4 w-4 text-foreground" />
                <span>MIT Licensed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                <span>Star on GitHub</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-emerald-500" />
                <span>Enterprise Ready</span>
              </div>
            </div>
          </div>

          {/* Hero Right: Live Interactive Dashboard Showcase Card */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl border border-border/80 bg-card/90 p-4 sm:p-6 shadow-2xl backdrop-blur-xl ring-1 ring-border/50">
              <div className="flex items-center justify-between pb-4 border-b border-border/60">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-destructive/60" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/60" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/60" />
                </div>
                <Badge variant="purple" className="text-[10px]">
                  Live Preview • Nexora OS
                </Badge>
              </div>

              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-muted/40 border border-border/50">
                    <span className="text-[10px] text-muted-foreground uppercase font-semibold">Monthly Revenue</span>
                    <div className="text-xl font-bold text-foreground mt-0.5">$104,500</div>
                    <span className="text-[10px] text-emerald-500 font-medium">+14.6% this cycle</span>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/40 border border-border/50">
                    <span className="text-[10px] text-muted-foreground uppercase font-semibold">Active Teams</span>
                    <div className="text-xl font-bold text-foreground mt-0.5">9,940</div>
                    <span className="text-[10px] text-primary font-medium">1,240 new signups</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-card border border-border">
                  <span className="text-xs font-semibold text-foreground block mb-2">MRR Velocity Curve</span>
                  <RevenueChart />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED BY / ECOSYSTEM LOGOS */}
      <section className="px-4 max-w-7xl mx-auto text-center border-y border-border/60 py-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-6">
          Architected for modern cloud infrastructure & tools
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all">
          <span className="font-bold text-lg text-foreground">React 19</span>
          <span className="font-bold text-lg text-foreground">TypeScript</span>
          <span className="font-bold text-lg text-foreground">Tailwind CSS</span>
          <span className="font-bold text-lg text-foreground">Vite</span>
          <span className="font-bold text-lg text-foreground">Recharts</span>
          <span className="font-bold text-lg text-foreground">Lucide</span>
        </div>
      </section>

      {/* 3. CORE FEATURES GRID */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="default" className="text-xs">Engineered for Velocity</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Everything you need to ship world-class SaaS
          </h2>
          <p className="text-sm text-muted-foreground">
            Save hundreds of hours configuring themes, auth screens, data charts, and responsive sidebars.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 space-y-3 hover:border-primary/50 transition-colors">
            <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-base text-foreground">AI-Ready Interface</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Complete AI prompt copilot playground with model selectors, token telemetry, and simulated streaming.
            </p>
          </Card>

          <Card className="p-6 space-y-3 hover:border-primary/50 transition-colors">
            <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-base text-foreground">Design Token System</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              HSL variables mapped to dark/light modes and dynamic accent palettes (Blue, Purple, Emerald, Violet).
            </p>
          </Card>

          <Card className="p-6 space-y-3 hover:border-primary/50 transition-colors">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Activity className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-base text-foreground">Telemetry & Analytics</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              High-resolution Recharts implementations for revenue trajectories, traffic funnels, and geographic breakdown.
            </p>
          </Card>
        </div>
      </section>

      {/* 4. STATISTICS */}
      <section className="bg-card/40 border-y border-border py-14">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-foreground">100%</div>
            <div className="text-xs text-muted-foreground mt-1">Open Source & MIT</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-foreground">30+</div>
            <div className="text-xs text-muted-foreground mt-1">Production UI Components</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-foreground">0 ms</div>
            <div className="text-xs text-muted-foreground mt-1">Backend Setup Time</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-foreground">99.9%</div>
            <div className="text-xs text-muted-foreground mt-1">Accessibility Compliance</div>
          </div>
        </div>
      </section>

      {/* 5. PRICING PREVIEW */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge variant="purple" className="mb-2">Pricing Preview</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Ready to scale your next startup?</h2>
          </div>
          <Link to="/pricing">
            <Button variant="outline" size="sm" className="gap-1.5">
              Full Comparison Matrix <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockPricingPlans.map((p) => (
            <Card key={p.id} className={`p-6 flex flex-col justify-between ${p.highlighted ? "border-primary ring-1 ring-primary/40" : ""}`}>
              <div>
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-lg">{p.name}</h3>
                  {p.badge && <Badge variant="default" className="text-[10px]">{p.badge}</Badge>}
                </div>
                <div className="mt-4 text-3xl font-extrabold text-foreground">${p.priceYearly}<span className="text-xs text-muted-foreground"> /mo</span></div>
                <p className="text-xs text-muted-foreground mt-1">{p.tagline}</p>
              </div>
              <Link to="/pricing" className="mt-6">
                <Button variant={p.highlighted ? "primary" : "outline"} size="sm" className="w-full">
                  {p.ctaText}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-foreground">Common Questions</h2>
          <p className="text-xs text-muted-foreground">Everything you need to know about getting started.</p>
        </div>
        <Accordion items={landingFaqs} />
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="px-4 max-w-5xl mx-auto">
        <div className="rounded-3xl bg-linear-to-r from-primary/20 via-card to-primary/10 border border-primary/30 p-8 sm:p-14 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Stop redesigning dashboards from scratch.
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Clone Nexora UI, configure your theme variables, and launch your next high-growth product today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/dashboard">
              <Button size="lg" className="shadow-lg shadow-primary/30 gap-2">
                Launch Live App <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              <Button variant="outline" size="lg" className="gap-2">
                <Code2 className="h-4 w-4" /> View GitHub Repo
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
