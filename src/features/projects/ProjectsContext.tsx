import { mockProjects } from "@/mocks/projects"
import { createContext,useContext,useState,type ReactNode } from "react"
import type { Project } from "./types"

interface ProjectsState {
  projects: Project[]
  addProject: (project: Project) => void
}

const ProjectsContext = createContext<ProjectsState | undefined>(undefined)

/** In-memory demo state shared across routes; a refresh restores the fixtures. */
export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const addProject = (project: Project) => setProjects(current => [project, ...current])
  return <ProjectsContext.Provider value={{ projects, addProject }}>{children}</ProjectsContext.Provider>
}

export function useProjects() {
  const context = useContext(ProjectsContext)
  if (!context) throw new Error("useProjects must be used within ProjectsProvider")
  return context
}
