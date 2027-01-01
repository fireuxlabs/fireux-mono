// packages/extensions/fireux-tasks/entities/Task/shared/task.model.ts
import { taskLinkFields } from '#task-links/fields'
export type { EntityReference as TaskParent } from 'fireux-core/app-user'

type Link = typeof taskLinkFields[number]
export const optionalFields = ['due_on', ...taskLinkFields] as const

export type Task = Partial<Record<Link, string>> & {
  name: string
  description: string
  status: 'open' | 'in_progress' | 'done'
  due_on?: string
}

export type TaskCreate = Omit<Task, 'status' | 'description'> & { description?: string }
export type TaskRead = Task & { id: string; legacy?: true }
export type TaskUpdate = Partial<Pick<Task, 'name' | 'description' | 'status'>> & Partial<Record<typeof optionalFields[number], string | null>>
