import { createContext, useContext } from 'react'

export type WorkspaceProjectContextValue = {
  selectedProject: string
}

export const WorkspaceProjectContext =
  createContext<WorkspaceProjectContextValue | null>(null)

export function useWorkspaceProject() {
  const context = useContext(WorkspaceProjectContext)
  if (!context) {
    throw new Error('useWorkspaceProject must be used inside AppLayout')
  }
  return context
}
