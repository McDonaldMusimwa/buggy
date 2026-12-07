import { useState, type FormEvent } from 'react'
import { useWorkspaceProject } from './workspaceContext'

type BoardMode = 'planned' | 'spotlight' | 'executed'
type TaskType = 'Bug' | 'Task'
type Priority = 'Critical' | 'High' | 'Medium' | 'Low'
type ColumnId = 'todo' | 'in-progress' | 'in-review' | 'done'
type QuickFilter = 'all' | 'mine' | 'bugs' | 'overdue'

type BoardTask = {
  id: string
  title: string
  type: TaskType
  priority: Priority
  label: string
  assignee: string
  initials: string
  dueDate: string
  progress: number
  project: string
  column: ColumnId
  overdue: boolean
  modes: BoardMode[]
  description: string
}

const columns: { id: ColumnId; label: string }[] = [
  { id: 'todo', label: 'To do' },
  { id: 'in-progress', label: 'In progress' },
  { id: 'in-review', label: 'In review' },
  { id: 'done', label: 'Done' },
]

const modeOptions: { id: BoardMode; label: string }[] = [
  { id: 'planned', label: 'Planned' },
  { id: 'spotlight', label: 'Spotlight (Sprint)' },
  { id: 'executed', label: 'Executed' },
]

const initialTasks: BoardTask[] = [
  {
    id: 'cart-coupons',
    title: 'Cart total wrong with coupons',
    type: 'Bug',
    priority: 'Critical',
    label: '',
    assignee: 'Sipho',
    initials: 'SI',
    dueDate: '04 Feb',
    progress: 25,
    project: 'shop.app',
    column: 'todo',
    overdue: true,
    modes: ['planned', 'spotlight'],
    description: 'Coupon discounts are not reflected in the final cart total.',
  },
  {
    id: 'wishlist',
    title: 'Wishlist feature',
    type: 'Task',
    priority: 'Low',
    label: '',
    assignee: 'Lerato',
    initials: 'LE',
    dueDate: '25 Feb',
    progress: 25,
    project: 'shop.app',
    column: 'todo',
    overdue: false,
    modes: ['planned'],
    description: 'Let customers save products and return to them later.',
  },
  {
    id: 'slow-reports-query',
    title: 'Slow query on reports page',
    type: 'Bug',
    priority: 'Medium',
    label: 'dev.io',
    assignee: 'McDonald',
    initials: 'MC',
    dueDate: '12 Feb',
    progress: 25,
    project: 'Marketing website',
    column: 'todo',
    overdue: false,
    modes: ['planned', 'spotlight'],
    description: 'Improve the response time of the reports page query.',
  },
  {
    id: 'checkout-redesign',
    title: 'Checkout page redesign',
    type: 'Task',
    priority: 'High',
    label: '',
    assignee: 'Thandi',
    initials: 'TH',
    dueDate: '12 Feb',
    progress: 50,
    project: 'shop.app',
    column: 'in-progress',
    overdue: false,
    modes: ['spotlight'],
    description: 'Update the checkout flow to match the latest design.',
  },
  {
    id: 'product-search',
    title: 'Product search API',
    type: 'Task',
    priority: 'Medium',
    label: 'dev.io',
    assignee: 'Sipho',
    initials: 'SI',
    dueDate: '14 Feb',
    progress: 50,
    project: 'shop.app',
    column: 'in-progress',
    overdue: false,
    modes: ['planned', 'spotlight'],
    description: 'Deliver the API endpoint used by product search.',
  },
  {
    id: 'push-copy',
    title: 'Push notification copy',
    type: 'Task',
    priority: 'Low',
    label: '',
    assignee: 'Lerato',
    initials: 'LE',
    dueDate: '09 Feb',
    progress: 75,
    project: 'shop.app',
    column: 'in-review',
    overdue: false,
    modes: ['planned', 'spotlight'],
    description: 'Review and approve the copy for order notifications.',
  },
  {
    id: 'payment-android',
    title: 'Payment page crashes on Android',
    type: 'Bug',
    priority: 'High',
    label: '',
    assignee: 'Thandi',
    initials: 'TH',
    dueDate: '01 Feb',
    progress: 75,
    project: 'shop.app',
    column: 'in-review',
    overdue: true,
    modes: ['spotlight'],
    description: 'Investigate and fix a crash on Android during payment.',
  },
  {
    id: 'staging-environment',
    title: 'Set up staging environment',
    type: 'Task',
    priority: 'Medium',
    label: '',
    assignee: 'Lerato',
    initials: 'LE',
    dueDate: '29 Jan',
    progress: 100,
    project: 'shop.app',
    column: 'done',
    overdue: false,
    modes: ['spotlight', 'executed'],
    description: 'Prepare and document the shared staging environment.',
  },
  {
    id: 'login-screen',
    title: 'Design the login screen',
    type: 'Task',
    priority: 'High',
    label: 'dev.io',
    assignee: 'McDonald',
    initials: 'MC',
    dueDate: '28 Jan',
    progress: 100,
    project: 'Marketing website',
    column: 'done',
    overdue: false,
    modes: ['executed'],
    description: 'The new login screen design has been approved.',
  },
  {
    id: 'homepage-wireframe',
    title: 'Create homepage wireframe',
    type: 'Task',
    priority: 'Medium',
    label: '',
    assignee: 'Nokubonga',
    initials: 'NO',
    dueDate: '02 Feb',
    progress: 100,
    project: 'Marketing website',
    column: 'done',
    overdue: false,
    modes: ['executed'],
    description: 'The homepage wireframe is complete and ready for build.',
  },
]

const quickFilters: { id: QuickFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'mine', label: 'My tasks' },
  { id: 'bugs', label: 'Open bugs' },
  { id: 'overdue', label: 'Overdue' },
]

export function BoardPage() {
  const { selectedProject } = useWorkspaceProject()
  const [mode, setMode] = useState<BoardMode>('spotlight')
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all')
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [assigneeFilter, setAssigneeFilter] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')
  const [labelFilter, setLabelFilter] = useState('')
  const [tasks, setTasks] = useState(initialTasks)
  const [newTaskOpen, setNewTaskOpen] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskColumn, setNewTaskColumn] = useState<ColumnId>('todo')
  const [taskError, setTaskError] = useState('')
  const [selectedTask, setSelectedTask] = useState<BoardTask | null>(null)

  const projectTasks = tasks.filter((task) =>
    selectedProject === 'All projects' || task.project === selectedProject,
  )

  const filteredTasks = projectTasks.filter((task) => {
    if (!task.modes.includes(mode)) return false
    if (search && !task.title.toLowerCase().includes(search.toLowerCase())) return false
    if (typeFilter && task.type !== typeFilter) return false
    if (assigneeFilter && task.assignee !== assigneeFilter) return false
    if (priorityFilter && task.priority !== priorityFilter) return false
    if (labelFilter && task.label !== labelFilter) return false
    if (quickFilter === 'mine' && task.assignee !== 'McDonald') return false
    if (quickFilter === 'bugs' && (task.type !== 'Bug' || task.column === 'done')) return false
    if (quickFilter === 'overdue' && !task.overdue) return false
    return true
  })

  function openNewTask(column: ColumnId = 'todo') {
    setNewTaskColumn(column)
    setNewTaskTitle('')
    setTaskError('')
    setNewTaskOpen(true)
  }

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = newTaskTitle.trim()
    if (!title) {
      setTaskError('Enter a task name.')
      return
    }

    const task: BoardTask = {
      id: `task-${Date.now()}`,
      title,
      type: 'Task',
      priority: 'Medium',
      label: '',
      assignee: 'McDonald',
      initials: 'MC',
      dueDate: 'No date',
      progress: 0,
      project: selectedProject === 'All projects' ? 'shop.app' : selectedProject,
      column: newTaskColumn,
      overdue: false,
      modes: [mode],
      description: 'New task added to the sample board.',
    }

    setTasks((currentTasks) => [task, ...currentTasks])
    setNewTaskOpen(false)
    setNewTaskTitle('')
    setTaskError('')
  }

  const projectName = selectedProject === 'All projects' ? 'All project boards' : selectedProject

  return (
    <>
      <div className="workspace-page-heading board-page-heading">
        <div>
          <h1>{projectName}</h1>
          <p>Created on 10 Jan 2025</p>
        </div>
        <button className="workspace-primary-button" onClick={() => openNewTask()} type="button">
          New task
        </button>
      </div>

      <div aria-label="Board view" className="board-mode-toggle" role="group">
        {modeOptions.map((option) => (
          <button
            aria-pressed={mode === option.id}
            className={`board-mode-button${mode === option.id ? ' is-active' : ''}`}
            key={option.id}
            onClick={() => setMode(option.id)}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>

      <section aria-label="Filter board tasks" className="board-controls">
        <label className="board-search">
          <span aria-hidden="true" className="board-search-icon" />
          <span className="sr-only">Search tasks</span>
          <input
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tasks"
            type="search"
            value={search}
          />
        </label>
        <label className="sr-only" htmlFor="board-type-filter">Task type</label>
        <select
          id="board-type-filter"
          onChange={(event) => setTypeFilter(event.target.value)}
          value={typeFilter}
        >
          <option value="">All types</option>
          <option value="Task">Tasks</option>
          <option value="Bug">Bugs</option>
        </select>
        <label className="sr-only" htmlFor="board-assignee-filter">Assignee</label>
        <select
          id="board-assignee-filter"
          onChange={(event) => setAssigneeFilter(event.target.value)}
          value={assigneeFilter}
        >
          <option value="">All assignees</option>
          <option value="McDonald">McDonald</option>
          <option value="Lerato">Lerato</option>
          <option value="Sipho">Sipho</option>
          <option value="Thandi">Thandi</option>
          <option value="Nokubonga">Nokubonga</option>
        </select>
        <label className="sr-only" htmlFor="board-priority-filter">Priority</label>
        <select
          id="board-priority-filter"
          onChange={(event) => setPriorityFilter(event.target.value)}
          value={priorityFilter}
        >
          <option value="">All priorities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <label className="sr-only" htmlFor="board-label-filter">Label</label>
        <select
          id="board-label-filter"
          onChange={(event) => setLabelFilter(event.target.value)}
          value={labelFilter}
        >
          <option value="">All labels</option>
          <option value="dev.io">dev.io</option>
        </select>
      </section>

      <div aria-label="Quick filters" className="board-quick-filters" role="group">
        {quickFilters.map((filter) => (
          <button
            aria-pressed={quickFilter === filter.id}
            className={`board-quick-filter${quickFilter === filter.id ? ' is-active' : ''}`}
            key={filter.id}
            onClick={() => setQuickFilter(filter.id)}
            type="button"
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="sr-only">
        {filteredTasks.length} tasks shown
      </div>

      <section aria-label={`${modeOptions.find((option) => option.id === mode)?.label} task board`} className="board-scroll-region">
        <div className="board-columns">
          {columns.map((column) => {
            const columnTasks = filteredTasks.filter((task) => task.column === column.id)
            return (
              <section aria-labelledby={`board-column-${column.id}`} className="board-column" key={column.id}>
                <header className={`board-column-header column-${column.id}`}>
                  <h2 id={`board-column-${column.id}`}>{column.label}</h2>
                  <span>{columnTasks.length}</span>
                  <button
                    aria-label={`Add task to ${column.label}`}
                    className="board-add-button"
                    onClick={() => openNewTask(column.id)}
                    type="button"
                  >
                    +
                  </button>
                </header>
                <div className="board-card-list">
                  {columnTasks.map((task) => (
                    <button
                      aria-label={`${task.type}, ${task.priority} priority: ${task.title}`}
                      className="board-task-card"
                      key={task.id}
                      onClick={() => setSelectedTask(task)}
                      type="button"
                    >
                      <span className="board-task-tags">
                        <span className={`board-task-type ${task.type.toLowerCase()}`}>{task.type}</span>
                        <span className={`board-task-priority ${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </span>
                        {task.label && <span className="board-task-label">{task.label}</span>}
                      </span>
                      <strong className="board-task-title">{task.title}</strong>
                      <span className="board-task-assignee">
                        <span aria-hidden="true" className="workspace-mini-avatar">{task.initials}</span>
                        <span>{task.assignee} · due</span>
                        <time className={task.overdue ? 'is-overdue' : ''}>{task.dueDate}</time>
                      </span>
                      <span aria-label={`${task.progress}% complete`} className="board-task-progress">
                        <span style={{ width: `${task.progress}%` }} />
                      </span>
                    </button>
                  ))}
                  {columnTasks.length === 0 && (
                    <p className="board-empty-column">No matching tasks.</p>
                  )}
                </div>
              </section>
            )
          })}
        </div>
      </section>

      {newTaskOpen && (
        <div className="workspace-dialog-backdrop" onClick={() => setNewTaskOpen(false)}>
          <section
            aria-labelledby="board-new-task-title"
            aria-modal="true"
            className="workspace-dialog"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <h2 id="board-new-task-title">Create a task</h2>
            <form onSubmit={addTask}>
              <label htmlFor="board-new-task-name">Task name</label>
              <input
                autoFocus
                aria-describedby={taskError ? 'board-task-error' : undefined}
                aria-invalid={Boolean(taskError)}
                id="board-new-task-name"
                onChange={(event) => setNewTaskTitle(event.target.value)}
                placeholder="What needs to be done?"
                value={newTaskTitle}
              />
              {taskError && (
                <p className="workspace-dialog-error" id="board-task-error" role="alert">
                  {taskError}
                </p>
              )}
              <label htmlFor="board-new-task-column">Status</label>
              <select
                id="board-new-task-column"
                onChange={(event) => {
                  const selectedColumn = columns.find(
                    (column) => column.id === event.target.value,
                  )
                  if (selectedColumn) setNewTaskColumn(selectedColumn.id)
                }}
                value={newTaskColumn}
              >
                {columns.map((column) => (
                  <option key={column.id} value={column.id}>{column.label}</option>
                ))}
              </select>
              <div className="workspace-dialog-actions">
                <button
                  className="workspace-secondary-button"
                  onClick={() => setNewTaskOpen(false)}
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

      {selectedTask && (
        <div className="workspace-dialog-backdrop" onClick={() => setSelectedTask(null)}>
          <section
            aria-labelledby="board-task-detail-title"
            aria-modal="true"
            className="workspace-dialog"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <div className="board-task-detail-heading">
              <span className={`board-task-type ${selectedTask.type.toLowerCase()}`}>
                {selectedTask.type}
              </span>
              <span className={`board-task-priority ${selectedTask.priority.toLowerCase()}`}>
                {selectedTask.priority}
              </span>
            </div>
            <h2 id="board-task-detail-title">{selectedTask.title}</h2>
            <p className="board-task-description">{selectedTask.description}</p>
            <p className="board-task-detail-meta">
              Assigned to {selectedTask.assignee} · Due {selectedTask.dueDate}
            </p>
            <div className="workspace-dialog-actions">
              <button
                className="workspace-secondary-button"
                onClick={() => setSelectedTask(null)}
                type="button"
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
