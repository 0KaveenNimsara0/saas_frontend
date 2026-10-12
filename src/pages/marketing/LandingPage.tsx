import { appConfig } from "@/lib/config"
import { ArrowRight,BarChart3,Check,Code2,FolderKanban,Users } from "lucide-react"
import { Link } from "react-router-dom"

const quickLinks = [
  { to: "/projects", icon: FolderKanban, label: "Project workspace", detail: "Boards, tasks and detail views" },
  { to: "/analytics", icon: BarChart3, label: "Analytics", detail: "Interactive charts and filters" },
  { to: "/users", icon: Users, label: "Team directory", detail: "People, roles and profiles" },
]

export function LandingPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex items-center gap-2 self-start rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
              <span>Open-Source SaaS Template</span>
            </div>
            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-6xl text-foreground">
              Build beautiful products, <span className="bg-linear-to-r from-primary via-indigo-500 to-violet-500 bg-clip-text text-transparent">faster.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">
              A modern, production-ready frontend foundation for SaaS products, AI applications, dashboards, and developer platforms.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dashboard" className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95 transition-opacity">Launch App <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/features" className="inline-flex h-11 items-center gap-2 rounded-lg border border-border px-5 text-sm font-medium hover:bg-muted transition-colors">Explore Features</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">{["MIT licensed", "React 19 + TypeScript", "Tailwind CSS v4"].map((item) => <span key={item} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" />{item}</span>)}</div>
          </div>

          <div className="relative min-w-0 lg:pl-6">
            <div className="absolute -inset-5 -z-10 rounded-full bg-primary/8 blur-3xl" />
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/5">
              <div className="flex h-12 items-center justify-between border-b border-border px-4"><div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-red-400/80" /><i className="h-2.5 w-2.5 rounded-full bg-amber-400/80" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" /></div><span className="font-mono text-[10px] text-muted-foreground">dashboard / overview</span></div>
              <div className="grid min-h-[420px] grid-cols-[4.25rem_1fr]">
                <div className="border-r border-border bg-muted/25 p-3"><div className="mb-7 h-8 w-8 rounded-lg bg-primary" />{[1,2,3,4,5].map((item) => <div key={item} className={`mx-auto mb-4 h-7 w-7 rounded-md ${item === 1 ? "bg-primary/15" : "bg-muted"}`} />)}</div>
                <div className="min-w-0 p-5 sm:p-7">
                  <div className="flex items-start justify-between"><div><p className="text-xs text-muted-foreground">Monday, 22 September</p><h2 className="mt-1 text-xl font-semibold">Good morning, Alex</h2></div><span className="rounded-full border border-border px-2.5 py-1 text-[10px] text-muted-foreground">Demo data</span></div>
                  <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">{[["Revenue","$104.5k","+14.6%"],["Projects","24","6 active"],["Team","48","3 invited"]].map(([label,value,note]) => <div key={label} className="rounded-xl border border-border p-3 last:hidden sm:last:block"><p className="text-[10px] text-muted-foreground">{label}</p><p className="mt-2 text-xl font-semibold">{value}</p><p className="mt-1 text-[10px] text-primary">{note}</p></div>)}</div>
                  <div className="mt-4 rounded-xl border border-border p-4"><div className="flex items-center justify-between"><p className="text-xs font-medium">Weekly activity</p><span className="text-[10px] text-muted-foreground">Last 7 days</span></div><div className="mt-8 flex h-28 items-end gap-2">{[38,58,44,76,62,88,69,94,72,82].map((height,index) => <span key={index} className="flex-1 rounded-t bg-primary/20 last:bg-primary" style={{height:`${height}%`}} />)}</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">A real starting point, not a screenshot.</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">Every preview below opens a working route with realistic local state. Use the whole shell or lift one piece into your app.
            </p>
            </div>
            <div className="divide-y divide-border border-y border-border">{quickLinks.map(({to,icon:Icon,label,detail},index) => <Link key={to} to={to} className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 py-5"><span className="font-mono text-xs text-muted-foreground">0{index+1}</span><span><span className="flex items-center gap-2 font-medium"><Icon className="h-4 w-4 text-primary" />{label}</span><span className="mt-1 block text-xs text-muted-foreground">{detail}</span></span><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>)}</div></div>
      </section>

      <section className="border-t border-border bg-muted/25"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8"><div><h2 className="text-2xl font-semibold">Take a look before you clone it.</h2>
      <p className="mt-2 text-sm text-muted-foreground">No sign-up is required. All records and actions are sample data.</p></div>
      <div className="flex gap-3"><Link to="/dashboard" className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground">Explore demo <ArrowRight className="h-4 w-4" /></Link>{appConfig.repositoryUrl && <a href={appConfig.repositoryUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium"><Code2 className="h-4 w-4" />Source</a>}</div></div></section>
    </div>
  )
}
