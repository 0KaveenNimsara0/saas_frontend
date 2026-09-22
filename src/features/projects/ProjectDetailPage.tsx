import { Avatar } from "@/components/ui/Avatar"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/Card"
import { Checkbox } from "@/components/ui/Checkbox"
import { Progress } from "@/components/ui/Feedback"
import { Tabs,TabsContent,TabsList,TabsTrigger } from "@/components/ui/Tabs"
import { useToast } from "@/components/ui/Toast"
import {
ArrowLeft,
Calendar,
CheckCircle2,
Clock,
Plus
} from "lucide-react"
import { useState } from "react"
import { Link,useParams } from "react-router-dom"
import { useProjects } from "./ProjectsContext"

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { projects } = useProjects()
  const project = projects.find((p) => p.id === id)
  const { toast } = useToast()

  const [tasks, setTasks] = useState([
    { id: "t-1", title: "Complete OAuth2 PKCE callback validator", done: true, tag: "Security" },
    { id: "t-2", title: "Stream inference response via Server-Sent Events (SSE)", done: true, tag: "AI Engine" },
    { id: "t-3", title: "Design high-throughput vector cache with Redis Cluster", done: false, tag: "Infrastructure" },
    { id: "t-4", title: "Implement token usage quota alarms & webhooks", done: false, tag: "Billing" },
    { id: "t-5", title: "Run end-to-end load testing under 50k concurrent requests", done: false, tag: "QA" },
  ])

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
    )
    toast({
      title: "Task Updated",
      description: "Progress has been synchronized with the project board.",
      variant: "info",
    })
  }

  if (!project) {
    return <div className="space-y-4"><h1 className="text-2xl font-bold">Project not found</h1><p className="text-sm text-muted-foreground">This project is unavailable. Demo projects created during a session reset on refresh.</p><Link to="/projects" className="text-primary hover:underline">Back to projects</Link></div>
  }

  return (
    <div className="space-y-6">
      {/* Back button and quick actions */}
      <div className="flex items-center justify-between">
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
        </Link>
        <div className="flex items-center gap-2">
          <Badge variant={project.status === "Completed" ? "success" : "default"}>
            {project.status}
          </Badge>
          <span className="text-xs text-muted-foreground">ID: {project.id}</span>
        </div>
      </div>

      {/* Project Banner Header */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">{project.category}</span>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{project.title}</h1>
            <p className="text-xs text-muted-foreground max-w-2xl leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 border-t lg:border-t-0 lg:border-l border-border pt-4 lg:pt-0 lg:pl-6">
            <div>
              <div className="text-xs text-muted-foreground">Budget Allocated</div>
              <div className="text-lg font-bold text-foreground mt-0.5">{project.budget || "$45,000"}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Due Date</div>
              <div className="text-sm font-semibold text-foreground mt-0.5 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-primary" /> {project.dueDate}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-muted-foreground">Sprint Completion Rate</span>
            <span className="text-foreground">{project.progress}%</span>
          </div>
          <Progress value={project.progress} />
        </div>
      </div>

      {/* Project Tabs */}
      <Tabs defaultValue="tasks">
        <TabsList>
          <TabsTrigger value="tasks">Sprint Tasks ({tasks.length})</TabsTrigger>
          <TabsTrigger value="team">Assigned Team ({project.members.length})</TabsTrigger>
          <TabsTrigger value="activity">Change Logs</TabsTrigger>
          <TabsTrigger value="settings">Project Settings</TabsTrigger>
        </TabsList>

        {/* Tasks View */}
        <TabsContent value="tasks" className="mt-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Sprint Backlog</CardTitle>
                <CardDescription>Track deliverable checklist and verification milestones</CardDescription>
              </div>
              <Button size="sm" variant="outline" className="gap-1 text-xs">
                <Plus className="h-3.5 w-3.5" /> Add Task
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between rounded-lg border border-border p-3 hover:bg-muted/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={task.done}
                        onChange={() => toggleTask(task.id)}
                      />
                      <span className={`text-xs font-medium ${task.done ? "line-through text-muted-foreground" : "text-foreground"}`}>
                        {task.title}
                      </span>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">
                      {task.tag}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team View */}
        <TabsContent value="team" className="mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {project.members.map((member, idx) => (
              <Card key={idx} className="p-4 flex items-center gap-3">
                <Avatar src={member.avatar} fallback={member.name} size="md" />
                <div className="flex flex-col">
                  <span className="font-semibold text-xs text-foreground">{member.name}</span>
                  <span className="text-[11px] text-muted-foreground">{member.role}</span>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Audit & Pipeline Activity</CardTitle>
              <CardDescription>Automatic deployment commits and review approvals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5" />
                  <div>
                    <span className="font-semibold text-foreground">Pull Request #89 merged</span>
                    <p className="text-muted-foreground text-[11px]">Implemented streaming buffer parser with zero memory leaks.</p>
                    <span className="text-[10px] text-muted-foreground">3 hours ago by Elena Rostova</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-primary mt-0.5" />
                  <div>
                    <span className="font-semibold text-foreground">Staging deployment healthy</span>
                    <p className="text-muted-foreground text-[11px]">Deployed build sha `9f4a12c` across staging cluster.</p>
                    <span className="text-[10px] text-muted-foreground">Yesterday by Alexander Hayes</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Workspace Configuration</CardTitle>
              <CardDescription>Repository bindings and pipeline trigger secrets</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">GitHub Repository Link</label>
                <input
                  type="text"
                  readOnly
                  value="https://github.com/nexora-org/neural-inference-engine"
                  className="w-full rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Webhook Secret Trigger</label>
                <input
                  type="password"
                  readOnly
                  value="whsec_99419238472918471203"
                  className="w-full rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono"
                />
              </div>

              <div className="pt-2">
                <Button variant="destructive" size="sm">
                  Archive Project Workspace
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
