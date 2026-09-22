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

