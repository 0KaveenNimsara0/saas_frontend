import React from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { PublicLayout } from "../layouts/PublicLayout"
import { DashboardLayout } from "../layouts/DashboardLayout"
import { LandingPage } from "../pages/landing/LandingPage"
import { PricingPage } from "../pages/pricing/PricingPage"
import { DashboardOverview } from "../pages/dashboard/DashboardOverview"
import { AnalyticsPage } from "../pages/analytics/AnalyticsPage"
import { ProjectsList } from "../pages/projects/ProjectsList"
import { ProjectDetailPage } from "../pages/projects/ProjectDetailPage"
import { UsersList } from "../pages/users/UsersList"
import { UserDetailPage } from "../pages/users/UserDetailPage"
import { AIWorkspacePage } from "../pages/ai/AIWorkspacePage"
import { SettingsPage } from "../pages/settings/SettingsPage"
import { ComponentsShowcase } from "../pages/components/ComponentsShowcase"
import { LoginPage, RegisterPage, ForgotPasswordPage } from "../pages/auth/AuthPages"
import { NotFound } from "../pages/NotFound"

export function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/components" element={<ComponentsShowcase />} />
      </Route>

      {/* Auth Pages */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Dashboard App Pages */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardOverview />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/projects" element={<ProjectsList />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/users/:id" element={<UserDetailPage />} />
        <Route path="/ai" element={<AIWorkspacePage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      {/* 404 Catch-All */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}
