import { ArrowRight,BarChart3,Boxes,Command,LayoutDashboard,MoonStar,PanelLeft,Sparkles,Users } from "lucide-react"
import { Link } from "react-router-dom"

const featureGroups = [
  { number: "01", eyebrow: "THE SHELL", title: "Navigation that already knows its way around.", description: "A responsive sidebar, mobile drawer, breadcrumbs and a command palette connect the example screens. Collapse the sidebar or press Ctrl/Cmd + K to move around quickly.", icon: PanelLeft, bullets: ["Desktop and mobile navigation", "Route-aware active states", "Keyboard command palette"] },
  { number: "02", eyebrow: "THE SCREENS", title: "Common product work, already mapped out.", description: "Dashboard, analytics, projects, people, settings and AI workspace routes share one visual system. Each page includes useful loading, empty and interactive states.", icon: LayoutDashboard, bullets: ["Project and user detail routes", "Filters, tables and charts", "Settings and integration states"] },
  { number: "03", eyebrow: "THE FOUNDATION", title: "Small pieces that are easy to replace.", description: "The components are local TypeScript files, theme colors live in CSS variables and demo records are grouped by domain in the mocks folder.", icon: Boxes, bullets: ["Reusable UI primitives", "Light, dark and accent themes", "Local typed mock data"] },
]

const details = [
  { icon: BarChart3, title: "Charts", text: "Revenue, growth and traffic examples built with Recharts." },
  { icon: Users, title: "People", text: "Directory, status, role and profile-detail patterns." },
  { icon: Sparkles, title: "AI workspace", text: "A clearly labelled simulated prompt and model interface." },
  { icon: MoonStar, title: "Themes", text: "Dark mode and selectable accents stored in browser state." },
  { icon: Command, title: "Quick navigation", text: "A searchable command menu for routes and settings." },
]

export function FeaturesPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <span>Production-Ready Feature Suite</span>
          </div>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.65fr]">
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-6xl text-foreground">
              Built with precision. <span className="bg-linear-to-r from-primary via-indigo-500 to-violet-500 bg-clip-text text-transparent">Engineered to scale.</span>
            </h1>
            <div className="flex flex-col justify-end">
              <p className="text-base leading-7 text-muted-foreground">
                Nexora UI eliminates hundreds of hours of boilerplate with battle-tested layouts, cohesive design tokens, and modular components ready for production.
              </p>
              <Link to="/dashboard" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                Explore the live demo <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{featureGroups.map(({number,eyebrow,title,description,icon:Icon,bullets},index) => <article key={number} className="grid gap-8 border-b border-border py-14 lg:grid-cols-[0.25fr_0.75fr_1fr] lg:py-20"><div className="font-mono text-sm text-muted-foreground">{number} / 03</div><div><div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-primary"><Icon className="h-5 w-5" /></div><p className="mt-6 text-xs font-medium text-primary">{eyebrow}</p><h2 className="mt-2 max-w-md text-2xl font-semibold leading-tight tracking-tight">{title}</h2></div><div className={`lg:pt-16 ${index % 2 ? "lg:pr-12" : ""}`}><p className="max-w-xl text-sm leading-7 text-muted-foreground">{description}</p><ul className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">{bullets.map((bullet) => <li key={bullet} className="border-l-2 border-primary/40 pl-3 text-xs leading-5">{bullet}</li>)}</ul></div></article>)}</section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs text-primary">SMALL DETAILS</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Useful on day one.</h2></div><Link to="/components" className="text-sm font-medium text-primary hover:underline">Open the component catalog</Link></div><div className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-5">{details.map(({icon:Icon,title,text}) => <div key={title} className="min-h-48 border-b border-r border-border p-5"><Icon className="h-5 w-5 text-primary" /><h3 className="mt-10 font-medium">{title}</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">{text}</p></div>)}</div></section>

      <section className="border-t border-border bg-primary text-primary-foreground"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8"><div><h2 className="text-2xl font-semibold">See how the pieces feel together.</h2><p className="mt-2 text-sm text-primary-foreground/75">The demo runs entirely in your browser with sample data.</p></div><Link to="/dashboard" className="inline-flex h-11 items-center gap-2 self-start rounded-lg bg-white px-5 text-sm font-medium text-slate-950 md:self-auto">Open dashboard <ArrowRight className="h-4 w-4" /></Link></div></section>
    </div>
  )
}
