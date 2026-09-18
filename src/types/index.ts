export type ThemeMode = "light" | "dark" | "system"
export type AccentColor = "blue" | "purple" | "emerald" | "violet"

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: "Owner" | "Admin" | "Member" | "Viewer"
  status: "Active" | "Invited" | "Suspended"
  lastActive: string
  department?: string
  bio?: string
  twoFactorEnabled?: boolean
  projectsCount?: number
}

export interface Project {
  id: string
  title: string
  description: string
  status: "In Progress" | "Completed" | "In Review" | "Planning"
  progress: number
  category: "AI Platform" | "SaaS Core" | "Mobile App" | "Developer Tools" | "Design System"
  members: { name: string; avatar: string; role: string }[]
  updatedAt: string
  dueDate: string
  tasksTotal: number
  tasksDone: number
  budget?: string
  priority: "High" | "Medium" | "Low"
}

export interface TaskItem {
  id: string
  title: string
  completed: boolean
  dueDate: string
  assignee: { name: string; avatar: string }
  priority: "High" | "Medium" | "Low"
}

export interface Transaction {
  id: string
  customer: {
    name: string
    email: string
    avatar: string
  }
  amount: number
  status: "Completed" | "Pending" | "Failed" | "Refunded"
  date: string
  plan: string
  paymentMethod: "Visa" | "Mastercard" | "PayPal" | "Stripe"
}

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

export interface NotificationItem {
  id: string
  title: string
  description: string
  timestamp: string
  read: boolean
  category: "all" | "system" | "billing" | "security" | "team"
  actionUrl?: string
}

export interface AIModel {
  id: string
  name: string
  provider: string
  contextWindow: string
  latency: string
  costPer1k: string
  badge?: string
}

export interface AIMessage {
  id: string
  sender: "user" | "assistant" | "system"
  content: string
  timestamp: string
  model?: string
  tokensUsed?: number
}

export interface PricingPlan {
  id: string
  name: string
  tagline: string
  priceMonthly: number
  priceYearly: number
  highlighted?: boolean
  badge?: string
  features: string[]
  ctaText: string
  limits: {
    users: string
    storage: string
    apiRequests: string
    support: string
  }
}
