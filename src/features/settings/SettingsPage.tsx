import { Tabs,TabsList,TabsTrigger } from "@/components/ui/Tabs"
import { AccountSettings } from "./components/AccountSettings"
import { AppearanceSettings } from "./components/AppearanceSettings"
import { BillingSettings } from "./components/BillingSettings"
import { IntegrationsSettings } from "./components/IntegrationsSettings"
import { NotificationsSettings } from "./components/NotificationsSettings"
import { ProfileSettings } from "./components/ProfileSettings"
import { SecuritySettings } from "./components/SecuritySettings"

export function SettingsPage() {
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
        <ProfileSettings />

        {/* 2. ACCOUNT TAB */}
        <AccountSettings />

        {/* 3. SECURITY TAB */}
        <SecuritySettings />

        {/* 4. APPEARANCE TAB */}
        <AppearanceSettings />

        {/* 5. NOTIFICATIONS TAB */}
        <NotificationsSettings />

        {/* 6. BILLING TAB */}
        <BillingSettings />

        {/* 7. INTEGRATIONS TAB */}
        <IntegrationsSettings />
      </Tabs>
    </div>
  )
}
