import { appConfig } from "@/lib/config"
import { ArrowLeft,Check,Zap } from "lucide-react"
import React from "react"
import { Link } from "react-router-dom"

const authImageUrl = `${import.meta.env.BASE_URL}images/auth-workspace.png`

function Brand() {
  return <Link to="/" className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/25"><Zap className="h-5 w-5" /></span><span className="text-lg font-bold tracking-tight">{appConfig.title}</span></Link>
}

export function AuthLayout({ children, title, description }: { children: React.ReactNode; title: string; description: string }) {
  return (
    <main className="grid min-h-dvh bg-background text-foreground lg:grid-cols-[minmax(0,1fr)_minmax(30rem,0.82fr)]">
      <section className="relative hidden min-h-dvh overflow-hidden bg-slate-950 lg:block">
        <img src={authImageUrl} alt="A product team exploring their dashboard together" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/15 to-slate-950/25" />
        <div className="absolute inset-x-0 bottom-0 p-10 xl:p-14">
          <div className="max-w-lg rounded-2xl border border-white/15 bg-slate-950/55 p-6 text-white shadow-2xl backdrop-blur-md">
            <p className="text-xl font-semibold leading-8">A useful dashboard starts with a clear view of the work.</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-200">
              {["Responsive screens", "Reusable components", "MIT licensed"].map((item) => <span key={item} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-blue-300" />{item}</span>)}
            </div>
          </div>
        </div>
      </section>
      <section className="flex min-h-dvh flex-col px-5 py-6 sm:px-10 lg:px-12 xl:px-20">
        <div className="flex items-center justify-between"><Brand /><Link to="/" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"><ArrowLeft className="h-3.5 w-3.5" /> Back home</Link></div>
        <div className="relative mt-6 h-44 overflow-hidden rounded-2xl border border-border bg-slate-950 sm:h-56 lg:hidden">
          <img src={authImageUrl} alt="A product team exploring their dashboard together" className="h-full w-full object-cover object-[center_58%]" />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950/55 to-transparent" />
          <p className="absolute inset-x-4 bottom-4 text-sm font-medium text-white">Build your next dashboard with a practical starting point.</p>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <div className="mb-7"><h1 className="text-3xl font-semibold tracking-tight">{title}</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p></div>
          {children}
          <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2.5 text-xs leading-5 text-muted-foreground" role="note"><span className="font-medium text-foreground">Demo only.</span> Details stay in this browser session; no account or email is created.</div>
        </div>
        <p className="text-center text-[11px] text-muted-foreground">{appConfig.title} · v{appConfig.version}</p>
      </section>
    </main>
  )
}

