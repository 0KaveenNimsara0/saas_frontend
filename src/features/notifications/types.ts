export interface NotificationItem {
  id: string
  title: string
  description: string
  timestamp: string
  read: boolean
  category: "all" | "system" | "billing" | "security" | "team"
  actionUrl?: string
}

