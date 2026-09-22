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

