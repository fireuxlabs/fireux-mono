// packages/extensions/fireux-tasks/entities/Task/server/input.ts
import { taskLinkFields } from '#task-links/fields'
import { createError } from 'h3'
import { isWorkspaceDate } from 'fireux-workspace/date'
import type { TaskUpdate } from '../shared/task.model'

export function taskFields(input: unknown): TaskUpdate {
  if (!input || typeof input !== 'object' || Array.isArray(input) || !Object.keys(input).length) throw createError({ statusCode: 400 })
  const fields: TaskUpdate = {}
  for (const [key, value] of Object.entries(input)) {
    if (key === 'name' && typeof value === 'string' && value.trim()) fields.name = value.trim()
    else if (key === 'description' && typeof value === 'string') fields.description = value.trim()
    else if (key === 'status' && (value === 'done' || value === 'open')) fields.status = value
    else if (key === 'due_on' && (value === null || isWorkspaceDate(value))) fields.due_on = value
    else {
      const link = taskLinkFields.find(field => field === key)
      if (!link || !(value === null || isFirestoreDocumentId(value))) throw createError({ statusCode: 400 })
      fields[link] = value
    }
  }
  return fields
}
