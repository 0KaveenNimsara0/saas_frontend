import type { ReactNode } from "react"
import { ToastProvider } from "@/components/ui/Toast"
import { AuthProvider } from "@/features/auth/AuthContext"
import { NotificationProvider } from "@/features/notifications/NotificationContext"
import { ProjectsProvider } from "@/features/projects/ProjectsContext"
import { ThemeProvider } from "@/features/theme/ThemeContext"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <ToastProvider>
            <ProjectsProvider>{children}</ProjectsProvider>
          </ToastProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
