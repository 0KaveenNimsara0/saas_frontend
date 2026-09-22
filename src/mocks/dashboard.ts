import type { ActivityItem } from "@/features/dashboard/types"
export const mockActivities: ActivityItem[] = [
  {
    id: "act-1",
    user: { name: "Elena Rostova", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80" },
    action: "deployed release v2.4.0 of",
    target: "Nexora Neural Copilot",
    timestamp: "8 mins ago",
    type: "ai"
  },
  {
    id: "act-2",
    user: { name: "Sophia Chen", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" },
    action: "provisioned 4 edge nodes in region",
    target: "eu-central-1 (Frankfurt)",
    timestamp: "45 mins ago",
    type: "project"
  },
  {
    id: "act-3",
    user: { name: "Alexander Hayes", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" },
    action: "rotated production API secret key for",
    target: "Stripe Billing Webhook",
    timestamp: "2 hours ago",
    type: "security"
  },
  {
    id: "act-4",
    user: { name: "Marcus Sterling", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" },
    action: "merged pull request #142 into",
    target: "Prism Design System v3.0",
    timestamp: "5 hours ago",
    type: "project"
  }
]

