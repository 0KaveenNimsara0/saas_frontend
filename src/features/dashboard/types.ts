export interface ActivityItem {
  id: string
  user: {
    name: string
    avatar: string
  }
  action: string
  target: string
  timestamp: string
  type: "project" | "user" | "billing" | "security" | "ai"
}

