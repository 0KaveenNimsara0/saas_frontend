import type { Project } from "@/features/projects/types"
export const mockProjects: Project[] = [
  {
    id: "prj-001",
    title: "Nexora Neural Copilot Engine",
    description: "Ultra-low latency streaming inference gateway for natural language workflows and code suggestions.",
    status: "In Progress",
    progress: 78,
    category: "AI Platform",
    priority: "High",
    budget: "$45,000",
    tasksTotal: 24,
    tasksDone: 19,
    dueDate: "2026-11-15",
    updatedAt: "24 mins ago",
    members: [
      { name: "Elena Rostova", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80", role: "Lead" },
      { name: "Alexander Hayes", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80", role: "Architect" },
      { name: "Marcus Sterling", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80", role: "Engineer" },
    ]
  },
  {
    id: "prj-002",
    title: "Global EdgeMesh CDN",
    description: "Distributed edge computation network with dynamic TLS termination and cache orchestration.",
    status: "In Review",
    progress: 92,
    category: "Developer Tools",
    priority: "High",
    budget: "$68,000",
    tasksTotal: 18,
    tasksDone: 17,
    dueDate: "2026-10-01",
    updatedAt: "2 hours ago",
    members: [
      { name: "Sophia Chen", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80", role: "Lead" },
      { name: "Amara Okonkwo", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80", role: "Engineer" }
    ]
  },
  {
    id: "prj-003",
    title: "Prism Design System v3.0",
    description: "Unified tokenized component library with multi-brand theming, contrast compliance, and full keyboard navigation.",
    status: "Completed",
    progress: 100,
    category: "Design System",
    priority: "Medium",
    budget: "$22,000",
    tasksTotal: 32,
    tasksDone: 32,
    dueDate: "2026-09-10",
    updatedAt: "Yesterday",
    members: [
      { name: "Marcus Sterling", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80", role: "Lead" },
      { name: "Alexander Hayes", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80", role: "Reviewer" }
    ]
  },
  {
    id: "prj-004",
    title: "Real-time Telemetry & Billing Gateway",
    description: "Usage metering pipeline streaming micro-transactions directly to Stripe webhook listener.",
    status: "In Progress",
    progress: 45,
    category: "SaaS Core",
    priority: "High",
    budget: "$35,000",
    tasksTotal: 16,
    tasksDone: 7,
    dueDate: "2026-12-05",
    updatedAt: "4 hours ago",
    members: [
      { name: "Alexander Hayes", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80", role: "Lead" },
      { name: "Amara Okonkwo", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80", role: "Engineer" }
    ]
  },
  {
    id: "prj-005",
    title: "Nexora Mobile Companion (iOS/Android)",
    description: "React Native dashboard with real-time push alerts, server health diagnostics, and incident response triggers.",
    status: "Planning",
    progress: 15,
    category: "Mobile App",
    priority: "Low",
    budget: "$29,000",
    tasksTotal: 20,
    tasksDone: 3,
    dueDate: "2027-02-28",
    updatedAt: "3 days ago",
    members: [
      { name: "Marcus Sterling", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80", role: "Lead" }
    ]
  }
]

