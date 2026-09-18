import React, { useState } from "react"
import { Link } from "react-router-dom"
import {
  FolderKanban,
  Plus,
  Search,
  Filter,
  Calendar,
  Clock,
  MoreVertical,
  CheckCircle2,
  AlertCircle
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import { Badge } from "../../components/ui/Badge"
import { Avatar } from "../../components/ui/Avatar"
import { Progress } from "../../components/ui/Feedback"
import { Modal } from "../../components/ui/Modal"
import { mockProjects } from "../../data/mockData"
import type { Project } from "../../types"
import { useToast } from "../../components/ui/Toast"

export function ProjectsList() {
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("All")
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const { toast } = useToast()

  // New Project Form state
  const [newTitle, setNewTitle] = useState("")
  const [newDesc, setNewDesc] = useState("")
  const [newCategory, setNewCategory] = useState<Project["category"]>("AI Platform")

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filterCategory === "All" || p.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return

    const created: Project = {
      id: `prj-${Date.now().toString().slice(-4)}`,
      title: newTitle,
      description: newDesc || "Newly provisioned project repository and service scope.",
      status: "In Progress",
      progress: 10,
      category: newCategory,
      priority: "Medium",
      budget: "$15,000",
      tasksTotal: 10,
      tasksDone: 1,
      dueDate: "2026-12-31",
      updatedAt: "Just now",
      members: [
        {
          name: "Alexander Hayes",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
          role: "Owner",
        },
      ],
    }

    setProjects([created, ...projects])
    setIsCreateModalOpen(false)
    setNewTitle("")
    setNewDesc("")
    toast({
      title: "Project Created",
      description: `Successfully initialized ${created.title}`,
      variant: "success",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Projects & Workspaces</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Manage active initiatives, deployment schedules, and engineering deliverables.
          </p>
        </div>

        <Button size="sm" onClick={() => setIsCreateModalOpen(true)} className="gap-1.5">
          <Plus className="h-4 w-4" />
          Create Project
        </Button>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="w-full sm:w-72">
          <Input
            placeholder="Search projects..."
            leftIcon={<Search className="h-4 w-4" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {["All", "AI Platform", "SaaS Core", "Developer Tools", "Design System"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                filterCategory === cat
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Card key={project.id} className="flex flex-col justify-between hover:border-primary/50 transition-colors">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <Badge variant={project.status === "Completed" ? "success" : "default"}>
                  {project.status}
                </Badge>
                <span className="text-[11px] font-medium text-muted-foreground">{project.category}</span>
              </div>
              <Link to={`/projects/${project.id}`}>
                <CardTitle className="mt-2 text-base hover:text-primary transition-colors cursor-pointer">
                  {project.title}
                </CardTitle>
              </Link>
              <CardDescription className="line-clamp-2 mt-1">
                {project.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 pt-1">
              <div>
                <div className="flex justify-between text-xs mb-1.5 font-medium">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="text-foreground">{project.progress}%</span>
                </div>
                <Progress value={project.progress} />
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                <span>
                  Tasks: <strong className="text-foreground">{project.tasksDone}</strong> / {project.tasksTotal}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Due: {project.dueDate}
                </span>
              </div>
            </CardContent>

            <CardFooter className="flex items-center justify-between">
              {/* Member Avatars */}
              <div className="flex -space-x-2 overflow-hidden">
                {project.members.map((m, idx) => (
                  <Avatar key={idx} src={m.avatar} fallback={m.name} size="sm" className="ring-2 ring-card" />
                ))}
              </div>

              <Link to={`/projects/${project.id}`}>
                <Button variant="outline" size="sm" className="text-xs">
                  Details
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Create Project Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Project"
        description="Initialize a new workspace with repository linking and team assignments."
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">Project Title</label>
            <Input
              required
              placeholder="e.g. Distributed Cache Proxy"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">Description</label>
            <Input
              placeholder="Primary objectives, milestones, and deliverable targets..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">Category</label>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as any)}
              className="w-full rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="AI Platform">AI Platform</option>
              <option value="SaaS Core">SaaS Core</option>
              <option value="Developer Tools">Developer Tools</option>
              <option value="Design System">Design System</option>
              <option value="Mobile App">Mobile App</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Create Project
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
