import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, Check, Lock, Mail, ShieldCheck, User, Zap } from "lucide-react"
import { appConfig } from "../../lib/config"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import { useAuth } from "../../context/AuthContext"
import { useToast } from "../../components/ui/Toast"

const authImageUrl = `${import.meta.env.BASE_URL}images/auth-workspace.png`

function Brand() {
  return <Link to="/" className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/25"><Zap className="h-5 w-5" /></span><span className="text-lg font-bold tracking-tight">{appConfig.title}</span></Link>
}

function AuthLayout({ children, title, description }: { children: React.ReactNode; title: string; description: string }) {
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

export function LoginPage() {
  const [email, setEmail] = useState("alexander.hayes@nexora.io")
  const [password, setPassword] = useState("demo-password")
  const [loading, setLoading] = useState(false)
  const { login } = useAuth(); const { toast } = useToast(); const navigate = useNavigate()
  const handleSubmit = (event: React.FormEvent) => { event.preventDefault(); setLoading(true); window.setTimeout(async () => { await login(email); setLoading(false); toast({ title: "Demo ready", description: `Continuing as ${email}`, variant: "success" }); navigate("/dashboard") }, 500) }
  return (
    <AuthLayout title="Welcome back" description="Use the sample details below to explore the dashboard.">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div><label htmlFor="login-email" className="mb-1.5 block text-sm font-medium">Email address</label><Input id="login-email" type="email" autoComplete="email" required leftIcon={<Mail className="h-4 w-4" />} value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div><div className="mb-1.5 flex items-center justify-between"><label htmlFor="login-password" className="text-sm font-medium">Password</label><Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">Forgot password?</Link></div><Input id="login-password" isPassword autoComplete="current-password" required leftIcon={<Lock className="h-4 w-4" />} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        <Button type="submit" size="lg" className="w-full" isLoading={loading}>{loading ? "Opening demo…" : "Open dashboard"}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">New here? <Link to="/register" className="font-medium text-primary hover:underline">Try the registration flow</Link></p>
    </AuthLayout>
  )
}

export function RegisterPage() {
  const [name, setName] = useState("Alexander Hayes"); const [email, setEmail] = useState("alexander.hayes@nexora.io"); const [password, setPassword] = useState("demo-password"); const [loading, setLoading] = useState(false)
  const { login } = useAuth(); const { toast } = useToast(); const navigate = useNavigate()
  const handleSubmit = (event: React.FormEvent) => { event.preventDefault(); setLoading(true); window.setTimeout(async () => { await login(email); setLoading(false); toast({ title: "Demo workspace ready", description: `Welcome, ${name}. No account was created.`, variant: "success" }); navigate("/dashboard") }, 500) }
  return (
    <AuthLayout title="Create your demo workspace" description="Preview the onboarding experience with sample information.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div><label htmlFor="register-name" className="mb-1.5 block text-sm font-medium">Full name</label><Input id="register-name" autoComplete="name" required leftIcon={<User className="h-4 w-4" />} value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div><label htmlFor="register-email" className="mb-1.5 block text-sm font-medium">Work email</label><Input id="register-email" type="email" autoComplete="email" required leftIcon={<Mail className="h-4 w-4" />} value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div><label htmlFor="register-password" className="mb-1.5 block text-sm font-medium">Password</label><Input id="register-password" isPassword autoComplete="new-password" minLength={8} required leftIcon={<Lock className="h-4 w-4" />} value={password} onChange={(e) => setPassword(e.target.value)} /><p className="mt-1.5 text-[11px] text-muted-foreground">Use at least 8 characters. Any valid value works in this demo.</p></div>
        <Button type="submit" size="lg" className="w-full" isLoading={loading}>{loading ? "Preparing demo…" : "Create demo workspace"}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">Already explored it? <Link to="/login" className="font-medium text-primary hover:underline">Sign in instead</Link></p>
    </AuthLayout>
  )
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState(""); const [sent, setSent] = useState(false); const { toast } = useToast()
  const handleSubmit = (event: React.FormEvent) => { event.preventDefault(); setSent(true); toast({ title: "Reset preview", description: "This demo does not send email.", variant: "info" }) }
  return (
    <AuthLayout title="Reset your password" description="Preview the recovery flow. No message will be sent.">
      {sent ? <div className="rounded-xl border border-border bg-card p-6 text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500"><ShieldCheck className="h-6 w-6" /></span><h2 className="mt-4 font-semibold">Request previewed</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">In a connected app, a reset link would be sent to <strong className="text-foreground">{email}</strong>.</p><Link to="/login"><Button variant="outline" className="mt-5 w-full">Return to sign in</Button></Link></div> : <form onSubmit={handleSubmit} className="space-y-5"><div><label htmlFor="reset-email" className="mb-1.5 block text-sm font-medium">Email address</label><Input id="reset-email" type="email" autoComplete="email" required placeholder="name@company.com" leftIcon={<Mail className="h-4 w-4" />} value={email} onChange={(e) => setEmail(e.target.value)} /></div><Button type="submit" size="lg" className="w-full">Preview reset request</Button><Link to="/login" className="block text-center text-sm text-muted-foreground hover:text-foreground">Back to sign in</Link></form>}
    </AuthLayout>
  )
}
