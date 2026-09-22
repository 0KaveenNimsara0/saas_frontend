import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { useToast } from "@/components/ui/Toast"
import { useAuth } from "@/features/auth/AuthContext"
import { Lock,Mail,User } from "lucide-react"
import React,{ useState } from "react"
import { Link,useNavigate } from "react-router-dom"

import { AuthLayout } from "./components/AuthLayout"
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

