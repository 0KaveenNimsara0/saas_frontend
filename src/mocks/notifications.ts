import type { NotificationItem } from "@/features/notifications/types"
export const mockNotifications: NotificationItem[] = [
  {
    id: "nt-01",
    title: "High API Token Consumption",
    description: "Neural Copilot cluster has consumed 85% of monthly tokens allocation limit.",
    timestamp: "10 mins ago",
    read: false,
    category: "billing",
    actionUrl: "/settings"
  },
  {
    id: "nt-02",
    title: "New Team Member Invited",
    description: "Liam O'Connor accepted the invitation to join as a Viewer.",
    timestamp: "1 hour ago",
    read: false,
    category: "team",
    actionUrl: "/users"
  },
  {
    id: "nt-03",
    title: "Security Benchmark Passed",
    description: "Quarterly SOC2 Type II automated compliance scan completed with zero warnings.",
    timestamp: "4 hours ago",
    read: true,
    category: "security",
    actionUrl: "/settings"
  },
  {
    id: "nt-04",
    title: "EdgeMesh Deployment Success",
    description: "Distributed routing rules applied to 32 geographic points of presence.",
    timestamp: "Yesterday",
    read: true,
    category: "system",
    actionUrl: "/projects"
  }
]

