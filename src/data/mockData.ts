import type { User, Project, Transaction, ActivityItem, NotificationItem, AIModel, PricingPlan } from "../types"

export const mockCurrentUser: User = {
  id: "usr_nex_01",
  name: "Alexander Hayes",
  email: "alexander.hayes@nexora.io",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  role: "Owner",
  status: "Active",
  lastActive: "Just now",
  department: "Executive & Product",
  bio: "Full-stack architect & product designer driving cloud intelligence and developer experience.",
  twoFactorEnabled: true,
  projectsCount: 14,
}

export const mockUsers: User[] = [
  mockCurrentUser,
  {
    id: "usr_nex_02",
    name: "Elena Rostova",
    email: "elena.rostova@nexora.io",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    role: "Admin",
    status: "Active",
    lastActive: "12 mins ago",
    department: "AI Infrastructure",
    bio: "Staff AI Engineer working on vector caching and high-throughput LLM pipelines.",
    twoFactorEnabled: true,
    projectsCount: 9,
  },
  {
    id: "usr_nex_03",
    name: "Marcus Sterling",
    email: "marcus.s@nexora.io",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    role: "Member",
    status: "Active",
    lastActive: "1 hour ago",
    department: "Frontend Architecture",
    bio: "Senior design technologist obsessed with sub-millisecond interaction latency.",
    twoFactorEnabled: true,
    projectsCount: 6,
  },
  {
    id: "usr_nex_04",
    name: "Sophia Chen",
    email: "sophia.chen@nexora.io",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    role: "Member",
    status: "Active",
    lastActive: "3 hours ago",
    department: "DevOps & Cloud",
    bio: "Site reliability engineer managing multi-region Kubernetes clusters.",
    twoFactorEnabled: false,
    projectsCount: 4,
  },
  {
    id: "usr_nex_05",
    name: "Liam O'Connor",
    email: "liam.oc@nexora.io",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    role: "Viewer",
    status: "Invited",
    lastActive: "Pending confirmation",
    department: "Product Marketing",
    bio: "Growth strategist evaluating conversion telemetry and enterprise onboarding.",
    twoFactorEnabled: false,
    projectsCount: 2,
  },
  {
    id: "usr_nex_06",
    name: "Amara Okonkwo",
    email: "amara.ok@nexora.io",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    role: "Member",
    status: "Active",
    lastActive: "5 hours ago",
    department: "Data Engineering",
    bio: "Data pipeline developer maintaining real-time streaming analytics pipelines.",
    twoFactorEnabled: true,
    projectsCount: 5,
  },
  {
    id: "usr_nex_07",
    name: "David Vance",
    email: "david.vance@nexora.io",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    role: "Viewer",
    status: "Suspended",
    lastActive: "3 days ago",
    department: "Security Compliance",
    bio: "External auditor verifying SOC-2 Type II standards and credential scopes.",
    twoFactorEnabled: true,
    projectsCount: 1,
  }
]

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
    title: "Global Edge EdgeMesh CDN",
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

export const mockTransactions: Transaction[] = [
  {
    id: "tx-9941",
    customer: {
      name: "Stripe Enterprise Tier",
      email: "billing@acme-cloud.com",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
    },
    amount: 1480,
    status: "Completed",
    date: "2026-09-18",
    plan: "Business Annual",
    paymentMethod: "Stripe"
  },
  {
    id: "tx-9940",
    customer: {
      name: "Vercel Labs Inc",
      email: "finance@vercel-labs.io",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80"
    },
    amount: 590,
    status: "Completed",
    date: "2026-09-18",
    plan: "Pro Annual",
    paymentMethod: "Visa"
  },
  {
    id: "tx-9939",
    customer: {
      name: "Krypton Systems",
      email: "accounts@krypton.dev",
      avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&auto=format&fit=crop&q=80"
    },
    amount: 290,
    status: "Pending",
    date: "2026-09-17",
    plan: "Pro Monthly",
    paymentMethod: "Mastercard"
  },
  {
    id: "tx-9938",
    customer: {
      name: "Nordic AI Studio",
      email: "billing@nordic-ai.se",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80"
    },
    amount: 1480,
    status: "Completed",
    date: "2026-09-17",
    plan: "Business Annual",
    paymentMethod: "Visa"
  },
  {
    id: "tx-9937",
    customer: {
      name: "Beacon Health Informatics",
      email: "ops@beaconhealth.org",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80"
    },
    amount: 89,
    status: "Failed",
    date: "2026-09-16",
    plan: "Pro Monthly",
    paymentMethod: "PayPal"
  }
]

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

export const mockAIModels: AIModel[] = [
  {
    id: "nexora-neural-4",
    name: "Nexora Neural 4 Omni",
    provider: "Nexora Core",
    contextWindow: "128k tokens",
    latency: "180ms",
    costPer1k: "$0.004",
    badge: "Recommended"
  },
  {
    id: "gpt-4o",
    name: "OpenAI GPT-4o",
    provider: "Azure OpenAI",
    contextWindow: "128k tokens",
    latency: "240ms",
    costPer1k: "$0.005",
  },
  {
    id: "claude-3-5-sonnet",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic Bedrock",
    contextWindow: "200k tokens",
    latency: "220ms",
    costPer1k: "$0.003",
    badge: "Fastest Code"
  },
  {
    id: "llama-3-70b",
    name: "Llama 3.3 70B Instruct",
    provider: "Groq Cloud LPU",
    contextWindow: "32k tokens",
    latency: "65ms",
    costPer1k: "$0.0008",
  }
]

export const mockPricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Starter",
    tagline: "For solo developers and prototypes.",
    priceMonthly: 0,
    priceYearly: 0,
    features: [
      "Up to 3 active projects",
      "Community Discord & GitHub support",
      "50,000 AI tokens / month",
      "Basic telemetry and analytics",
      "Pre-built shadcn/ui components",
      "Single team seat"
    ],
    ctaText: "Start For Free",
    limits: {
      users: "1 User",
      storage: "1 GB",
      apiRequests: "10,000 / mo",
      support: "Community"
    }
  },
  {
    id: "pro",
    name: "Professional",
    tagline: "For high-velocity startups and scaling teams.",
    priceMonthly: 29,
    priceYearly: 24,
    highlighted: true,
    badge: "Most Popular",
    features: [
      "Unlimited active projects",
      "Full analytics suite with CSV export",
      "2,500,000 AI tokens / month",
      "Role-based access control (RBAC)",
      "Dedicated Edge caching & CDN",
      "Priority email & Slack support",
      "Custom domain & branding tokens",
      "Audit log retention (90 days)"
    ],
    ctaText: "Start 14-Day Free Trial",
    limits: {
      users: "Up to 10 Users",
      storage: "50 GB",
      apiRequests: "500,000 / mo",
      support: "Priority Email & Slack"
    }
  },
  {
    id: "business",
    name: "Enterprise",
    tagline: "For organizations demanding security and SLA guarantees.",
    priceMonthly: 89,
    priceYearly: 75,
    features: [
      "Everything in Professional",
      "Unlimited team seats",
      "Unlimited AI tokens with custom fine-tuning",
      "SOC-2 Type II compliant pipelines",
      "SAML / Okta Single Sign-On (SSO)",
      "99.99% uptime SLA guarantee",
      "Dedicated technical account manager",
      "Custom VPC & on-prem deployment options"
    ],
    ctaText: "Contact Enterprise Sales",
    limits: {
      users: "Unlimited",
      storage: "1 TB+",
      apiRequests: "Unlimited",
      support: "24/7 Dedicated Support"
    }
  }
]

export const mockRevenueData = [
  { month: "Jan", revenue: 24500, target: 20000, users: 1200 },
  { month: "Feb", revenue: 29800, target: 24000, users: 1650 },
  { month: "Mar", revenue: 38200, target: 30000, users: 2400 },
  { month: "Apr", revenue: 45600, target: 36000, users: 3100 },
  { month: "May", revenue: 52400, target: 42000, users: 3950 },
  { month: "Jun", revenue: 64100, target: 48000, users: 5100 },
  { month: "Jul", revenue: 78900, target: 55000, users: 6800 },
  { month: "Aug", revenue: 91200, target: 65000, users: 8200 },
  { month: "Sep", revenue: 104500, target: 75000, users: 9900 },
  { month: "Oct", revenue: 119800, target: 88000, users: 11800 },
  { month: "Nov", revenue: 134200, target: 100000, users: 13900 },
  { month: "Dec", revenue: 152000, target: 115000, users: 16400 },
]

export const mockTrafficSources = [
  { name: "Direct / Developer Word of Mouth", value: 42, color: "#3b82f6" },
  { name: "GitHub Stars & Open Source", value: 28, color: "#8b5cf6" },
  { name: "Search Engines (Organic)", value: 16, color: "#10b981" },
  { name: "Twitter / Tech Community", value: 9, color: "#f59e0b" },
  { name: "Referrals & Backlinks", value: 5, color: "#ec4899" },
]

export const mockDeviceStats = [
  { device: "Desktop (macOS / Linux / Windows)", percentage: 74, sessions: "481,200" },
  { device: "Mobile (iOS & Android)", percentage: 21, sessions: "136,800" },
  { device: "Tablet & Others", percentage: 5, sessions: "32,500" },
]

export const mockGeoData = [
  { country: "United States", code: "US", users: "42,800", share: "38%", revenue: "$58,400" },
  { country: "Germany", code: "DE", users: "16,400", share: "15%", revenue: "$24,100" },
  { country: "United Kingdom", code: "GB", users: "13,900", share: "12%", revenue: "$19,800" },
  { country: "Japan", code: "JP", users: "9,800", share: "9%", revenue: "$14,200" },
  { country: "Canada", code: "CA", users: "8,500", share: "8%", revenue: "$12,100" },
  { country: "Others (84 Countries)", code: "GL", users: "20,300", share: "18%", revenue: "$23,400" },
]
