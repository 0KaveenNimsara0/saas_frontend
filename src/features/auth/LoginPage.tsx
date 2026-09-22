import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { useToast } from "@/components/ui/Toast"
import { useAuth } from "@/features/auth/AuthContext"
import { Lock,Mail } from "lucide-react"
import React,{ useState } from "react"
import { Link,useNavigate } from "react-router-dom"

import { AuthLayout } from "./components/AuthLayout"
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

