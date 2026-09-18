import React, { useState } from "react"
import {
  Layers,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  Send,
  Sliders,
  ExternalLink,
  ChevronDown,
  Search,
  Copy,
  Check,
  Code2,
  Component,
  MousePointerClick,
  TextCursorInput,
  ToggleLeft,
  BellRing,
  AppWindow,
  LayoutGrid,
  Eye,
  Terminal
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Input, Textarea } from "../../components/ui/Input"
import { Badge } from "../../components/ui/Badge"
import { Avatar } from "../../components/ui/Avatar"
import { Alert } from "../../components/ui/Alert"
import { Switch } from "../../components/ui/Switch"
import { Modal } from "../../components/ui/Modal"
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "../../components/ui/Table"
import { Skeleton, Progress, EmptyState } from "../../components/ui/Feedback"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/Tabs"
import { Checkbox, Accordion } from "../../components/ui/MiscComponents"
import { useToast } from "../../components/ui/Toast"

export function ComponentsShowcase() {
  const { toast } = useToast()
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null)

  // Interactive Demo States
  const [modalOpen, setModalOpen] = useState(false)
  const [switchState1, setSwitchState1] = useState(true)
  const [switchState2, setSwitchState2] = useState(false)
  const [checkboxState1, setCheckboxState1] = useState(true)
  const [checkboxState2, setCheckboxState2] = useState(false)
  const [sliderValue, setSliderValue] = useState(65)
  const [selectedTab, setSelectedTab] = useState("preview")
  const [loadingBtn, setLoadingBtn] = useState(false)
  const [demoInput, setDemoInput] = useState("nexora-core-v2")
  const [demoSelect, setDemoSelect] = useState("production")

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedSnippet(id)
    toast({ title: "Copied to Clipboard", description: "Code snippet ready to paste into your codebase.", variant: "info" })
    setTimeout(() => setCopiedSnippet(null), 2000)
  }

  const triggerToast = (variant: "default" | "success" | "destructive") => {
    toast({
      title: `${variant.toUpperCase()} Toast Notification`,
      description: "Dispatched from the Nexora UI component event bus.",
      variant,
    })
  }

  const categories = [
    { id: "all", label: "All Components", icon: LayoutGrid, count: 32 },
    { id: "actions", label: "Buttons & Actions", icon: MousePointerClick, count: 6 },
    { id: "forms", label: "Inputs & Forms", icon: TextCursorInput, count: 8 },
    { id: "feedback", label: "Feedback & Alerts", icon: BellRing, count: 6 },
    { id: "overlays", label: "Modals & Dialogs", icon: AppWindow, count: 4 },
    { id: "data", label: "Data & Display", icon: Layers, count: 8 },
  ]

  const shouldShow = (cat: string, keywords: string) => {
    const matchesCat = activeCategory === "all" || activeCategory === cat
    const matchesSearch =
      searchQuery === "" ||
      keywords.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCat && matchesSearch
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Header */}
      <div className="border-b border-border bg-card/60 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Prism Design System v3.0</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                UI Component Catalog
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Accessible, responsive, theme-tokenized React 19 primitives built with Tailwind CSS.
                Designed for high-density SaaS dashboards, AI copilot interfaces, and enterprise tools.
              </p>
            </div>

            {/* Quick stats & search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter components (e.g. button, alert, switch)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 rounded-xl border border-border bg-background pl-9 pr-4 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
                />
              </div>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-medium text-foreground hover:bg-muted transition-colors whitespace-nowrap"
              >
                <Code2 className="h-4 w-4" /> GitHub Primitives
              </a>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-6 pb-2 scrollbar-none">
            {categories.map((cat) => {
              const Icon = cat.icon
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25 font-semibold"
                      : "bg-card border border-border/80 text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12">

        {/* SECTION 1: BUTTONS & INTERACTIVE CONTROLS */}
        {shouldShow("actions", "button secondary outline ghost destructive loading icon") && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/80 pb-3">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <MousePointerClick className="h-5 w-5 text-primary" /> Buttons & Action Triggers
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Semantic variants with loading spin telemetry and hover micro-animations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyCode(`<Button variant="primary" size="md">Launch Deploy</Button>`, "btn-code")}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 bg-muted/50 px-2.5 py-1 rounded-md"
              >
                {copiedSnippet === "btn-code" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>Copy Code</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Variants Card */}
              <Card className="overflow-hidden">
                <CardHeader className="bg-muted/20 border-b border-border/60">
                  <CardTitle className="text-sm">Style Variants</CardTitle>
                  <CardDescription>Primary, Secondary, Outline, Ghost, and Destructive actions.</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="link">Link Button</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Sizes & Interactive States Card */}
              <Card className="overflow-hidden">
                <CardHeader className="bg-muted/20 border-b border-border/60">
                  <CardTitle className="text-sm">Sizes & Asynchronous Loading</CardTitle>
                  <CardDescription>Responsive scale tokens with integrated Loader2 spinners.</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="sm">Small (sm)</Button>
                    <Button size="md">Medium (md)</Button>
                    <Button size="lg">Large (lg)</Button>
                    <Button
                      isLoading={loadingBtn}
                      onClick={() => {
                        setLoadingBtn(true)
                        setTimeout(() => setLoadingBtn(false), 2000)
                      }}
                    >
                      {loadingBtn ? "Verifying..." : "Click For Loading State"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        {/* SECTION 2: INPUTS & FORM CONTROLS */}
        {shouldShow("forms", "input password textarea select switch checkbox slider form") && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/80 pb-3">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <TextCursorInput className="h-5 w-5 text-purple-500" /> Inputs & Selection Primitives
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Controlled inputs with password reveals, validation states, switches, and sliders.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyCode(`<Input isPassword placeholder="••••••••" />`, "inp-code")}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 bg-muted/50 px-2.5 py-1 rounded-md"
              >
                {copiedSnippet === "inp-code" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>Copy Code</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Text Fields */}
              <Card>
                <CardHeader className="bg-muted/20 border-b border-border/60">
                  <CardTitle className="text-sm">Text & Password Inputs</CardTitle>
                  <CardDescription>With built-in reveal visibility toggle and error borders.</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">Workspace Subdomain</label>
                    <Input
                      placeholder="e.g. acme-corp"
                      value={demoInput}
                      onChange={(e) => setDemoInput(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">Database Password (Eye Toggle)</label>
                    <Input isPassword placeholder="Enter secret encryption key" defaultValue="nexora_sec_token_994" />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">Validation Error State</label>
                    <Input
                      value="invalid-subdomain$$$"
                      error="Only lowercase letters, numbers, and dashes are permitted in domain slugs."
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Toggles, Checkboxes & Sliders */}
              <Card>
                <CardHeader className="bg-muted/20 border-b border-border/60">
                  <CardTitle className="text-sm">Switches, Checkboxes & Sliders</CardTitle>
                  <CardDescription>Smooth micro-interactions for settings and configurations.</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-5">
                  <div className="space-y-3">
                    <Switch
                      checked={switchState1}
                      onCheckedChange={setSwitchState1}
                      label="Automated Edge Mesh Caching"
                      description="Distribute rendered HTML chunks across 32 regional edge nodes"
                    />

                    <Switch
                      checked={switchState2}
                      onCheckedChange={setSwitchState2}
                      label="Real-time SOC-2 Audit Logging"
                      description="Stream cryptographic access logs to enterprise SIEM listener"
                    />
                  </div>

                  <div className="pt-2 border-t border-border/60 flex items-center gap-6">
                    <Checkbox
                      checked={checkboxState1}
                      onChange={setCheckboxState1}
                      label="Remember this device"
                    />
                    <Checkbox
                      checked={checkboxState2}
                      onChange={setCheckboxState2}
                      label="Enforce SSL/TLS"
                    />
                  </div>

                  {/* Range Slider */}
                  <div className="pt-2 border-t border-border/60">
                    <div className="flex justify-between text-xs font-semibold mb-2">
                      <span className="text-muted-foreground">Inference Temperature</span>
                      <span className="text-primary font-mono">{sliderValue / 100}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sliderValue}
                      onChange={(e) => setSliderValue(Number(e.target.value))}
                      className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        {/* SECTION 3: FEEDBACK, ALERTS & TOASTS */}
        {shouldShow("feedback", "alert toast notification progress skeleton feedback") && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/80 pb-3">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <BellRing className="h-5 w-5 text-amber-500" /> Alerts & Asynchronous Feedback
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Inline status banners, dynamic floating toasts, and skeleton loaders.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Alert Banners */}
              <Card>
                <CardHeader className="bg-muted/20 border-b border-border/60">
                  <CardTitle className="text-sm">Semantic Alert Banners</CardTitle>
                  <CardDescription>Accessible role="alert" cards with status icons.</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-3">
                  <Alert variant="info" title="Global Deployment Scheduled">
                    Version 3.4.0 will be rolled out gradually to prevent cold-start spikes.
                  </Alert>

                  <Alert variant="success" title="SOC-2 Compliance Scan Passed">
                    Zero privilege leaks or unauthenticated endpoints detected across tenant fleet.
                  </Alert>

                  <Alert variant="warning" title="Memory Quota at 82%">
                    Approaching container resource threshold. Automated horizontal autoscaling is enabled.
                  </Alert>

                  <Alert variant="destructive" title="Authentication Token Expired">
                    Your session credentials could not be verified with the identity provider.
                  </Alert>
                </CardContent>
              </Card>

              {/* Interactive Toasts & Skeletons */}
              <Card className="flex flex-col justify-between">
                <CardHeader className="bg-muted/20 border-b border-border/60">
                  <CardTitle className="text-sm">Live Toast Notifications & Skeleton Loading</CardTitle>
                  <CardDescription>Trigger notifications and view shimmer placeholders.</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase block mb-3">
                      Dispatch Real-time Toasts
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      <Button size="sm" variant="outline" onClick={() => triggerToast("default")}>
                        Info Toast
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => triggerToast("success")}>
                        Success Toast
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => triggerToast("destructive")}>
                        Destructive Toast
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-border/60 pt-4">
                    <span className="text-xs font-semibold text-muted-foreground uppercase block mb-2">
                      Shimmer Skeleton Loaders
                    </span>
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 rounded-full" />
                      <div className="space-y-1.5 flex-1">
                        <Skeleton className="h-3.5 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                      </div>
                    </div>
                    <Progress value={72} className="mt-3" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        {/* SECTION 4: DATA DISPLAY, BADGES & AVATARS */}
        {shouldShow("data", "badge avatar card table empty state accordion") && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/80 pb-3">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <Layers className="h-5 w-5 text-emerald-500" /> Data Display & Badges
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Visual indicators, avatar stacks, data tables, and structured accordions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Badges & Avatars */}
              <Card>
                <CardHeader className="bg-muted/20 border-b border-border/60">
                  <CardTitle className="text-sm">Badges & Avatars</CardTitle>
                  <CardDescription>Status tags and user representations.</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase block mb-2.5">
                      Pill Badges
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="default">Primary</Badge>
                      <Badge variant="secondary">Secondary</Badge>
                      <Badge variant="success">Success</Badge>
                      <Badge variant="warning">Warning</Badge>
                      <Badge variant="destructive">Error</Badge>
                      <Badge variant="purple">Neural AI</Badge>
                    </div>
                  </div>

                  <div className="border-t border-border/60 pt-4">
                    <span className="text-xs font-semibold text-muted-foreground uppercase block mb-2.5">
                      Avatar Stack
                    </span>
                    <div className="flex items-center gap-3">
                      <Avatar size="sm" fallback="SM" />
                      <Avatar size="md" fallback="MD" />
                      <Avatar size="lg" fallback="LG" />
                      <Avatar
                        size="xl"
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                        fallback="AH"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Interactive Accordion */}
              <Card className="lg:col-span-2">
                <CardHeader className="bg-muted/20 border-b border-border/60">
                  <CardTitle className="text-sm">Structured Accordion</CardTitle>
                  <CardDescription>Collapsible panels with smooth height transitions.</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <Accordion
                    items={[
                      {
                        id: "acc-1",
                        title: "How do I configure custom color palettes with Tailwind CSS v4?",
                        content:
                          "All colors in Nexora UI reference HSL CSS variables inside src/index.css. Modifying --primary or --accent propagates across all buttons, active links, and focus rings automatically.",
                      },
                      {
                        id: "acc-2",
                        title: "Can I use these components without React Router?",
                        content:
                          "Yes! The primitives in src/components/ui (Button, Card, Input, Modal, Badge) have zero router dependencies and can be copied directly into Next.js, Remix, or Astro projects.",
                      },
                      {
                        id: "acc-3",
                        title: "Are these components accessible with screen readers?",
                        content:
                          "All controls include semantic role attributes, keyboard focus indicators, aria-expanded labels on accordions/dropdowns, and escape key dismissals.",
                      },
                    ]}
                  />
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        {/* SECTION 5: MODALS & OVERLAYS */}
        {shouldShow("overlays", "modal dialog drawer overlay popover") && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/80 pb-3">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <AppWindow className="h-5 w-5 text-primary" /> Overlays & Dialog Systems
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Full-screen backdrop blurs, focus trapping, and keyboard navigation.
                </p>
              </div>
            </div>

            <Card className="p-8 flex flex-col sm:flex-row items-center justify-between gap-6 bg-linear-to-r from-card via-card to-primary/5 border border-border">
              <div className="space-y-1">
                <h3 className="font-bold text-base text-foreground">Interactive Modal Dialog</h3>
                <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
                  Demonstrates keyboard event listeners (Escape to dismiss), body scroll-lock protection,
                  and animated zoom transitions.
                </p>
              </div>
              <Button onClick={() => setModalOpen(true)} className="gap-2 shrink-0">
                <Eye className="h-4 w-4" /> Open Live Modal
              </Button>
            </Card>

            <Modal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              title="Confirm Cluster Provisioning"
              description="Review your deployment parameters before initiating the cloud pipeline."
            >
              <div className="space-y-4 text-xs text-muted-foreground">
                <div className="rounded-lg border border-border bg-muted/40 p-3 space-y-1.5">
                  <div className="flex justify-between font-medium">
                    <span className="text-foreground">Target Region:</span>
                    <span>eu-central-1 (Frankfurt)</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-foreground">Replicas:</span>
                    <span>3 Nodes (High Availability)</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-foreground">Estimated Latency:</span>
                    <span className="text-emerald-500 font-bold">~18ms</span>
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      setModalOpen(false)
                      toast({ title: "Cluster Provisioned", description: "Edge mesh deployed successfully.", variant: "success" })
                    }}
                  >
                    Deploy to Edge
                  </Button>
                </div>
              </div>
            </Modal>
          </section>
        )}

      </div>
    </div>
  )
}
