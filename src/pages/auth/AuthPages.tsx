import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Zap, Mail, Lock, User, ArrowRight, ShieldCheck } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import { useAuth } from "../../context/AuthContext"
import { useToast } from "../../components/ui/Toast"

export function LoginPage() {
  const [email, setEmail] = useState("alexander.hayes@nexora.io")
  const [password, setPassword] = useState("••••••••••••")
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      login(email)
      setLoading(false)
      toast({ title: "Signed In", description: `Welcome back, ${email}`, variant: "success" })
      navigate("/dashboard")
    }, 800)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background selection:bg-primary/20">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/25">
              <Zap className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">Nexora UI</span>
          </Link>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Sign in to your account</h1>
          <p className="text-xs text-muted-foreground">Access your production workspaces and telemetry</p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Email address</label>
              <Input
                type="email"
                required
                leftIcon={<Mail className="h-4 w-4" />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium text-foreground">Password</label>
                <Link to="/forgot-password" className="text-[11px] text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <Input
                isPassword
                required
                leftIcon={<Lock className="h-4 w-4" />}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full justify-center mt-2" isLoading={loading}>
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center text-xs text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/register" className="text-primary font-medium hover:underline">
              Create one now
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}

export function RegisterPage() {
  const [name, setName] = useState("Alexander Hayes")
  const [email, setEmail] = useState("alexander.hayes@nexora.io")
  const [password, setPassword] = useState("••••••••••••")
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      login(email)
      setLoading(false)
      toast({ title: "Account Created", description: "Your workspace has been provisioned.", variant: "success" })
      navigate("/dashboard")
    }, 800)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background selection:bg-primary/20">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/25">
              <Zap className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">Nexora UI</span>
          </Link>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Start with Nexora</h1>
          <p className="text-xs text-muted-foreground">Provision your developer workspace in seconds</p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Full Name</label>
              <Input
                required
                leftIcon={<User className="h-4 w-4" />}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Work Email</label>
              <Input
                type="email"
                required
                leftIcon={<Mail className="h-4 w-4" />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Password</label>
              <Input
                isPassword
                required
                leftIcon={<Lock className="h-4 w-4" />}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full justify-center mt-2" isLoading={loading}>
              Create Workspace
            </Button>
          </form>

          <div className="mt-6 text-center text-xs text-muted-foreground">
            Already registered?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in here
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    toast({ title: "Reset Link Sent", description: "Check your inbox for password recovery instructions.", variant: "info" })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background selection:bg-primary/20">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Zap className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">Nexora UI</span>
          </Link>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Reset Password</h1>
          <p className="text-xs text-muted-foreground">We'll send recovery credentials to your email</p>
        </div>

        <Card className="p-6">
          {sent ? (
            <div className="text-center space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 mx-auto">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="text-xs text-muted-foreground">
                We've sent a magic password reset link to <strong className="text-foreground">{email}</strong>.
              </p>
              <Link to="/login">
                <Button variant="outline" size="sm" className="w-full mt-2">
                  Return to Login
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">Your email address</label>
                <Input
                  type="email"
                  required
                  placeholder="name@company.com"
                  leftIcon={<Mail className="h-4 w-4" />}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full justify-center">
                Send Recovery Instructions
              </Button>

              <div className="text-center">
                <Link to="/login" className="text-xs text-muted-foreground hover:underline">
                  Back to Sign In
                </Link>
              </div>
            </form>
          )}
        </Card>
      </div>
    </div>
  )
}
