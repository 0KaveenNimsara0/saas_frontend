import React, { useState } from "react"
import {
  User,
  Shield,
  Bell,
  Palette,
  CreditCard,
  Key,
  Trash2,
  CheckCircle2,
  Copy,
  Laptop,
  Smartphone,
  Check
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import { Badge } from "../../components/ui/Badge"
import { Avatar } from "../../components/ui/Avatar"
import { Switch } from "../../components/ui/Switch"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/Tabs"
import { useAuth } from "../../context/AuthContext"
import { useTheme } from "../../context/ThemeContext"
import { useToast } from "../../components/ui/Toast"
import type { AccentColor, ThemeMode } from "../../types"

export function SettingsPage() {
  const { user } = useAuth()
  const { theme, setTheme, accent, setAccent } = useTheme()
  const { toast } = useToast()

  // Profile Form state
  const [name, setName] = useState(user?.name || "Alexander Hayes")
  const [bio, setBio] = useState(user?.bio || "")

  // Notification switches
  const [emailSecurity, setEmailSecurity] = useState(true)
  const [emailBilling, setEmailBilling] = useState(true)
  const [pushDeploy, setPushDeploy] = useState(false)

  // 2FA state
  const [is2FAEnabled, setIs2FAEnabled] = useState(true)

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Profile Saved",
      description: "Your user attributes and profile metadata have been updated.",
      variant: "success",
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Workspace & Account Settings</h1>
        <p className="text-xs text-muted-foreground mt-1">
          Configure personal credentials, security keys, theme aesthetics, and billing plans.
        </p>
      </div>

      <Tabs defaultValue="profile">
        <div className="overflow-x-auto pb-1">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="security">Security & 2FA</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="billing">Billing & Plans</TabsTrigger>
            <TabsTrigger value="integrations">Integrations & API</TabsTrigger>
          </TabsList>
        </div>

        {/* 1. PROFILE TAB */}
        <TabsContent value="profile" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Public Profile</CardTitle>
              <CardDescription>This information will be displayed to your workspace collaborators.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar src={user?.avatar} fallback={user?.name} size="xl" />
                  <div>
                    <Button type="button" variant="outline" size="sm">Change Avatar</Button>
                    <p className="text-[11px] text-muted-foreground mt-1">JPG, GIF or PNG. Max size 2MB.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1">Full Name</label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1">Email Address</label>
                    <Input value={user?.email || ""} disabled />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">Bio</label>
                  <Input value={bio} onChange={(e) => setBio(e.target.value)} />
                </div>

                <div className="flex justify-end pt-2">
                  <Button type="submit" size="sm">Save Changes</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 2. ACCOUNT TAB */}
        <TabsContent value="account" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Regional & Time Preferences</CardTitle>
              <CardDescription>Configure language locale and time display</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Primary Timezone</label>
                <select className="w-full rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-foreground focus-visible:ring-2">
                  <option>UTC-08:00 (Pacific Time - US & Canada)</option>
                  <option>UTC+00:00 (London, Dublin, Lisbon)</option>
                  <option>UTC+01:00 (Frankfurt, Paris, Berlin)</option>
                  <option>UTC+05:30 (India Standard Time)</option>
                  <option>UTC+09:00 (Tokyo, Seoul)</option>
                </select>
              </div>
            </CardContent>
          </Card>

          <Card className="border-destructive/30">
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
              <CardDescription>Irreversible account and workspace termination</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Once you delete your workspace, all project repositories, database tables, and API keys will be immediately purged.
              </p>
              <div className="mt-4">
                <Button variant="destructive" size="sm" className="gap-1.5">
                  <Trash2 className="h-3.5 w-3.5" /> Delete Workspace
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 3. SECURITY TAB */}
        <TabsContent value="security" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Two-Factor Authentication (2FA)</CardTitle>
              <CardDescription>Add an additional cryptographic verification layer via TOTP authenticator apps.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between py-2">
                <div>
                  <span className="text-xs font-semibold text-foreground">Authenticator App (TOTP)</span>
                  <p className="text-[11px] text-muted-foreground">Google Authenticator, 1Password, or YubiKey</p>
                </div>
                <Switch checked={is2FAEnabled} onCheckedChange={setIs2FAEnabled} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Browser Sessions</CardTitle>
              <CardDescription>Devices authenticated within the last 30 days</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <Laptop className="h-5 w-5 text-primary" />
                  <div>
                    <span className="text-xs font-semibold text-foreground">macOS Chrome (Current Session)</span>
                    <p className="text-[10px] text-muted-foreground">198.51.100.44 • San Francisco, United States</p>
                  </div>
                </div>
                <Badge variant="success" className="text-[10px]">Active Now</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <Smartphone className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <span className="text-xs font-semibold text-foreground">iOS Safari Mobile App</span>
                    <p className="text-[10px] text-muted-foreground">172.56.21.90 • New York, United States</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-xs text-destructive">Revoke</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 4. APPEARANCE TAB */}
        <TabsContent value="appearance" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Color Mode & Theme</CardTitle>
              <CardDescription>Select your preferred brightness scheme</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { mode: "light" as ThemeMode, label: "Light" },
                  { mode: "dark" as ThemeMode, label: "Dark" },
                  { mode: "system" as ThemeMode, label: "System Default" },
                ].map((item) => (
                  <button
                    key={item.mode}
                    type="button"
                    onClick={() => setTheme(item.mode)}
                    className={`p-3 rounded-xl border text-xs font-medium text-center transition-all ${
                      theme === item.mode
                        ? "border-primary bg-primary/10 text-primary font-bold shadow-xs"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-3">Accent Brand Token</label>
                <div className="flex items-center gap-3">
                  {[
                    { key: "blue" as AccentColor, bg: "bg-blue-600", label: "Blue" },
                    { key: "purple" as AccentColor, bg: "bg-purple-600", label: "Purple" },
                    { key: "emerald" as AccentColor, bg: "bg-emerald-600", label: "Emerald" },
                    { key: "violet" as AccentColor, bg: "bg-indigo-600", label: "Violet" },
                  ].map((acc) => (
                    <button
                      key={acc.key}
                      type="button"
                      onClick={() => setAccent(acc.key)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-colors ${
                        accent === acc.key ? "border-primary font-semibold text-foreground" : "border-border text-muted-foreground"
                      }`}
                    >
                      <span className={`h-3 w-3 rounded-full ${acc.bg}`} />
                      {acc.label}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 5. NOTIFICATIONS TAB */}
        <TabsContent value="notifications" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Control delivery channels for alerts and events</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <div>
                  <span className="text-xs font-semibold text-foreground">Security Vulnerability Disclosures</span>
                  <p className="text-[11px] text-muted-foreground">Immediate alerts regarding unauthorized tokens or suspicious IP logins</p>
                </div>
                <Switch checked={emailSecurity} onCheckedChange={setEmailSecurity} />
              </div>

              <div className="flex items-center justify-between py-2 border-b border-border">
                <div>
                  <span className="text-xs font-semibold text-foreground">Monthly Billing Statements</span>
                  <p className="text-[11px] text-muted-foreground">PDF receipt dispatch at the end of each monthly billing cycle</p>
                </div>
                <Switch checked={emailBilling} onCheckedChange={setEmailBilling} />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <span className="text-xs font-semibold text-foreground">Edge Deployment Signals</span>
                  <p className="text-[11px] text-muted-foreground">Push notifications upon successful git push pipeline builds</p>
                </div>
                <Switch checked={pushDeploy} onCheckedChange={setPushDeploy} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 6. BILLING TAB */}
        <TabsContent value="billing" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Current Subscription Plan</CardTitle>
              <CardDescription>Manage your tier and add seats</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-primary/40 bg-primary/5">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-base text-foreground">Professional Tier (Annual)</h4>
                    <Badge variant="default" className="text-[10px]">Active</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">$24 / seat / month (Billed annually)</p>
                  <p className="text-[11px] text-muted-foreground mt-1">Next invoice: September 18, 2027</p>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">Change Plan</Button>
                  <Button size="sm">Manage Seats</Button>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-xs font-semibold text-foreground">Payment Method on File</span>
                <div className="mt-2 flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <div>
                      <span className="text-xs font-medium text-foreground">Mastercard ending in 4022</span>
                      <p className="text-[10px] text-muted-foreground">Expires 08/2029</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs">Update</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 7. INTEGRATIONS TAB */}
        <TabsContent value="integrations" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Integrations</CardTitle>
              <CardDescription>Connect with external developer workflows and webhooks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "GitHub Enterprise", desc: "Automate edge previews for pull requests", status: "Connected" },
                { name: "Slack Notifications", desc: "Real-time deployment alerts in #ops-feed", status: "Connected" },
                { name: "Discord Webhook", desc: "Push user growth milestones to community channel", status: "Available" },
                { name: "Stripe Billing", desc: "Usage-based telemetry subscription processing", status: "Connected" },
              ].map((integ, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div>
                    <span className="text-xs font-semibold text-foreground">{integ.name}</span>
                    <p className="text-[11px] text-muted-foreground">{integ.desc}</p>
                  </div>
                  <Button variant={integ.status === "Connected" ? "outline" : "primary"} size="sm" className="text-xs">
                    {integ.status === "Connected" ? "Configured" : "Connect"}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Workspace API Keys</CardTitle>
              <CardDescription>Secret tokens used for programmatic API access</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div className="flex items-center gap-2">
                  <Key className="h-4 w-4 text-primary" />
                  <div>
                    <span className="text-xs font-mono font-medium">nex_live_994821a8...3b9</span>
                    <p className="text-[10px] text-muted-foreground">Created Aug 2026 • Full Admin Permissions</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="text-xs gap-1">
                    <Copy className="h-3 w-3" /> Copy
                  </Button>
                  <Button variant="destructive" size="sm" className="text-xs">
                    Revoke
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
