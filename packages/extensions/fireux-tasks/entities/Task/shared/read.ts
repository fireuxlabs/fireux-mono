// packages/extensions/fireux-tasks/entities/Task/shared/read.ts
import { isWorkspaceDate } from 'fireux-workspace/date'
import { taskLinkFields } from '#task-links/fields'
import type { TaskRead } from './task.model'
import type { DocumentSnapshot as ServerDocument } from 'firebase-admin/firestore'
import type { DocumentSnapshot as ClientDocument } from 'firebase/firestore'

export function toTaskRead(doc: ServerDocument | ClientDocument): TaskRead | undefined {
  const parent = doc.ref.parent.parent
  const portfolio = parent?.parent.path === 'portfolios'
  const data = doc.data()
  if (!data || !isFirestoreDocumentId(doc.id)) return
  const { description, status } = data
  const legacy = portfolio && ('title' in data || 'due_date' in data)
  if (portfolio && data.portfolio_id !== undefined && data.portfolio_id !== parent.id) return
  if (legacy && ('name' in data || 'due_on' in data)) return
  const name = legacy ? data.title : data.name
  const due_on = legacy ? (data.due_date === '' ? undefined : data.due_date) : data.due_on
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string' ||
    (status !== 'open' && status !== 'done' && !(portfolio && status === 'in_progress')) ||
    (due_on !== undefined && !isWorkspaceDate(due_on))) return
  const task: TaskRead = { id: doc.id, name, description, status, ...(due_on && { due_on }), ...(legacy && { legacy: true }) }
  const links = taskLinkFields.filter(key => data[key] !== undefined)
  if (links.length > 1) return
  for (const key of links) {
    if (!isFirestoreDocumentId(data[key])) return
    task[key] = data[key]
  }
  return task
}
