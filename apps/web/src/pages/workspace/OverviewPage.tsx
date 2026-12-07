import { useState, type FormEvent } from 'react'
import { useWorkspaceProject } from './workspaceContext'

type Task = {
  title: string
  due: string
  initials: string
  color: string
}

const initialTasks: Task[] = [
  { title: 'Login fails on Safari', due: '05 Feb', initials: 'IS', color: 'red' },
  { title: 'Add authentication', due: '20 Feb', initials: 'NO', color: 'orange' },
  { title: 'Rest endpoints for tasks', due: '10 Feb', initials: 'MC', color: 'yellow' },
  { title: 'Duplicate emails sent', due: '01 Feb', initials: 'IS', color: 'orange' },
  { title: 'Write release notes', due: '15 Feb', initials: 'NO', color: 'green' },
]

const deadlines = [
  { title: 'Duplicate emails sent', due: '01 Feb', urgency: 'urgent' },
  { title: 'Payment page crashes on Android', due: '01 Feb', urgency: 'urgent' },
  { title: 'Cart total wrong with coupons', due: '04 Feb', urgency: 'soon' },
  { title: 'Login fails on Safari', due: '05 Feb', urgency: 'soon' },
]

const team = [
  { name: 'Nokubonga', initials: 'NO' },
  { name: 'Isaac', initials: 'IS' },
  { name: 'McDonald', initials: 'MC' },
]

export function OverviewPage() {
  const { selectedProject } = useWorkspaceProject()
  const [tasks, setTasks] = useState(initialTasks)
  const [taskDialogOpen, setTaskDialogOpen] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [taskError, setTaskError] = useState('')

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = newTaskTitle.trim()
    if (!title) {
      setTaskError('Enter a task name.')
      return
    }

    setTasks((currentTasks) => [
      { title, due: 'No date', initials: 'MC', color: 'green' },
      ...currentTasks,
    ])
    setNewTaskTitle('')
    setTaskError('')
    setTaskDialogOpen(false)
  }

  return (
    <>
      <div className="workspace-page-heading">
        <div>
          <h1>Overview</h1>
          <p>Welcome back, McDonald · {selectedProject}</p>
        </div>
        <button
          className="workspace-primary-button"
          onClick={() => setTaskDialogOpen(true)}
          type="button"
        >
          New task
        </button>
      </div>

      <section aria-label="Project summary" className="overview-stats">
        <article className="overview-stat">
          <span>Projects</span>
          <strong>2</strong>
        </article>
        <article className="overview-stat">
          <span>Completed</span>
          <strong>4</strong>
        </article>
        <article className="overview-stat">
          <span>Closed recently</span>
          <strong>3</strong>
        </article>
        <article className="overview-stat">
          <span>Open tickets</span>
          <strong>13</strong>
        </article>
      </section>

      <div className="overview-content-grid">
        <section aria-labelledby="my-tasks-title" className="workspace-card overview-tasks-card">
          <h2 id="my-tasks-title">My tasks</h2>
          <ul className="overview-task-list">
            {tasks.map((task, index) => (
              <li className="overview-task-row" key={`${task.title}-${index}`}>
                <span aria-hidden="true" className={`overview-task-dot ${task.color}`} />
                <span className="overview-task-title">{task.title}</span>
                <time className="overview-task-date">{task.due}</time>
                <span aria-label={`Assigned to ${task.initials}`} className="workspace-mini-avatar">
                  {task.initials}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="deadlines-title" className="workspace-card overview-deadlines-card">
          <h2 id="deadlines-title">Upcoming deadlines</h2>
          <ul className="overview-deadline-list">
            {deadlines.map((deadline) => (
              <li className="overview-deadline-row" key={deadline.title}>
                <span>{deadline.title}</span>
                <time className={`deadline-date ${deadline.urgency}`}>{deadline.due}</time>
              </li>
            ))}
          </ul>
          <h2 className="overview-team-title">Team</h2>
          <ul className="overview-team-list">
            {team.map((member) => (
              <li key={member.name}>
                <span className="workspace-mini-avatar">{member.initials}</span>
                <strong>{member.name}</strong>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {taskDialogOpen && (
        <div className="workspace-dialog-backdrop" onClick={() => setTaskDialogOpen(false)}>
          <section
            aria-labelledby="new-task-title"
            aria-modal="true"
            className="workspace-dialog"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <h2 id="new-task-title">Create a task</h2>
            <form onSubmit={addTask}>
              <label htmlFor="new-task-name">Task name</label>
              <input
                autoFocus
                aria-describedby={taskError ? 'new-task-error' : undefined}
                aria-invalid={Boolean(taskError)}
                id="new-task-name"
                onChange={(event) => setNewTaskTitle(event.target.value)}
                placeholder="What needs to be done?"
                value={newTaskTitle}
              />
              {taskError && (
                <p className="workspace-dialog-error" id="new-task-error" role="alert">
                  {taskError}
                </p>
              )}
              <div className="workspace-dialog-actions">
                <button
                  className="workspace-secondary-button"
                  onClick={() => setTaskDialogOpen(false)}
                  type="button"
                >
                  Cancel
                </button>
                <button className="workspace-primary-button" type="submit">
                  Add task
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  )
}
