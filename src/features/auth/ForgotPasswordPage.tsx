import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { useToast } from "@/components/ui/Toast"
import { Mail,ShieldCheck } from "lucide-react"
import React,{ useState } from "react"
import { Link } from "react-router-dom"

import { AuthLayout } from "./components/AuthLayout"
export function ForgotPasswordPage() {
  const [email, setEmail] = useState(""); const [sent, setSent] = useState(false); const { toast } = useToast()
  const handleSubmit = (event: React.FormEvent) => { event.preventDefault(); setSent(true); toast({ title: "Reset preview", description: "This demo does not send email.", variant: "info" }) }
  return (
    <AuthLayout title="Reset your password" description="Preview the recovery flow. No message will be sent.">
      {sent ? <div className="rounded-xl border border-border bg-card p-6 text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500"><ShieldCheck className="h-6 w-6" /></span><h2 className="mt-4 font-semibold">Request previewed</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">In a connected app, a reset link would be sent to <strong className="text-foreground">{email}</strong>.</p><Link to="/login"><Button variant="outline" className="mt-5 w-full">Return to sign in</Button></Link></div> : <form onSubmit={handleSubmit} className="space-y-5"><div><label htmlFor="reset-email" className="mb-1.5 block text-sm font-medium">Email address</label><Input id="reset-email" type="email" autoComplete="email" required placeholder="name@company.com" leftIcon={<Mail className="h-4 w-4" />} value={email} onChange={(e) => setEmail(e.target.value)} /></div><Button type="submit" size="lg" className="w-full">Preview reset request</Button><Link to="/login" className="block text-center text-sm text-muted-foreground hover:text-foreground">Back to sign in</Link></form>}
    </AuthLayout>
  )
}
