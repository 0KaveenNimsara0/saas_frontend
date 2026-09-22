import React from "react"
import { Navigate, Route, Routes } from "react-router-dom"
import { PublicLayout } from "../layouts/PublicLayout"
import { DashboardLayout } from "../layouts/DashboardLayout"

const lazyNamed = <T extends Record<string, React.ComponentType>>(loader: () => Promise<T>, name: keyof T) =>
  React.lazy(async () => {
    const module = await loader()
    return { default: module[name] }
  })

const LandingPage = lazyNamed(() => import("../pages/landing/LandingPage"), "LandingPage")
const FeaturesPage = lazyNamed(() => import("../pages/features/FeaturesPage"), "FeaturesPage")
const PricingPage = lazyNamed(() => import("../pages/pricing/PricingPage"), "PricingPage")
const DashboardOverview = lazyNamed(() => import("../pages/dashboard/DashboardOverview"), "DashboardOverview")
const AnalyticsPage = lazyNamed(() => import("../pages/analytics/AnalyticsPage"), "AnalyticsPage")
const ProjectsList = lazyNamed(() => import("../pages/projects/ProjectsList"), "ProjectsList")
const ProjectDetailPage = lazyNamed(() => import("../pages/projects/ProjectDetailPage"), "ProjectDetailPage")
const UsersList = lazyNamed(() => import("../pages/users/UsersList"), "UsersList")
const UserDetailPage = lazyNamed(() => import("../pages/users/UserDetailPage"), "UserDetailPage")
const AIWorkspacePage = lazyNamed(() => import("../pages/ai/AIWorkspacePage"), "AIWorkspacePage")
const SettingsPage = lazyNamed(() => import("../pages/settings/SettingsPage"), "SettingsPage")
const ComponentsShowcase = lazyNamed(() => import("../pages/components/ComponentsShowcase"), "ComponentsShowcase")
const LoginPage = lazyNamed(() => import("../pages/auth/AuthPages"), "LoginPage")
const RegisterPage = lazyNamed(() => import("../pages/auth/AuthPages"), "RegisterPage")
const ForgotPasswordPage = lazyNamed(() => import("../pages/auth/AuthPages"), "ForgotPasswordPage")
const NotFound = lazyNamed(() => import("../pages/NotFound"), "NotFound")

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
