import { DashboardLayout } from "@/layouts/DashboardLayout"
import { PublicLayout } from "@/layouts/PublicLayout"
import React from "react"
import { Navigate,Route,Routes } from "react-router-dom"

const lazyNamed = <T extends Record<string, React.ComponentType>>(loader: () => Promise<T>, name: keyof T) =>
  React.lazy(async () => {
    const module = await loader()
    return { default: module[name] }
  })

const LandingPage = lazyNamed(() => import("@/pages/marketing/LandingPage"), "LandingPage")
const FeaturesPage = lazyNamed(() => import("@/pages/marketing/FeaturesPage"), "FeaturesPage")
const PricingPage = lazyNamed(() => import("@/pages/marketing/PricingPage"), "PricingPage")
const DashboardOverview = lazyNamed(() => import("@/features/dashboard/DashboardOverview"), "DashboardOverview")
const AnalyticsPage = lazyNamed(() => import("@/features/analytics/AnalyticsPage"), "AnalyticsPage")
const ProjectsList = lazyNamed(() => import("@/features/projects/ProjectsList"), "ProjectsList")
const ProjectDetailPage = lazyNamed(() => import("@/features/projects/ProjectDetailPage"), "ProjectDetailPage")
const UsersList = lazyNamed(() => import("@/features/users/UsersList"), "UsersList")
const UserDetailPage = lazyNamed(() => import("@/features/users/UserDetailPage"), "UserDetailPage")
const AIWorkspacePage = lazyNamed(() => import("@/features/ai/AIWorkspacePage"), "AIWorkspacePage")
const SettingsPage = lazyNamed(() => import("@/features/settings/SettingsPage"), "SettingsPage")
const ComponentsShowcase = lazyNamed(() => import("@/features/component-catalog/ComponentsShowcase"), "ComponentsShowcase")
const LoginPage = lazyNamed(() => import("@/features/auth/LoginPage"), "LoginPage")
const RegisterPage = lazyNamed(() => import("@/features/auth/RegisterPage"), "RegisterPage")
const ForgotPasswordPage = lazyNamed(() => import("@/features/auth/ForgotPasswordPage"), "ForgotPasswordPage")
const NotFound = lazyNamed(() => import("@/pages/NotFound"), "NotFound")

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
      Loading view…
    </div>
  )
}

export function AppRoutes() {
  return (
    <React.Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
        </Route>

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route element={<DashboardLayout />}>
          <Route path="/components" element={<ComponentsShowcase />} />
          <Route path="/dashboard" element={<DashboardOverview />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/projects" element={<ProjectsList />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="/users" element={<UsersList />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
          <Route path="/ai" element={<AIWorkspacePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </React.Suspense>
  )
}
