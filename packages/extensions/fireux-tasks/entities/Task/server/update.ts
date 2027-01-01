// packages/extensions/fireux-tasks/entities/Task/server/update.ts
import { FieldValue, type DocumentReference, type Transaction } from 'firebase-admin/firestore'
import { optionalFields, type TaskRead, type TaskUpdate } from '../shared/task.model'
import { checkTaskLink } from '#task-links/server'
import { taskLinkFields } from '#task-links/fields'
import { taskFields } from './input'
import { readTaskDetail } from './read'

export async function updateTask(parent: DocumentReference, transaction: Transaction, id: string, input: TaskUpdate): Promise<TaskRead> {
  const changes = taskFields(input)
  const current = await readTaskDetail(parent, transaction, id)
  const saved: TaskRead = { ...current }
  const patch: Record<string, string | FieldValue> = {}
  for (const key of ['name', 'description', 'status', ...optionalFields] as const) {
    const value = changes[key]
    if (value === undefined) continue
    if (value === null) {
      delete saved[key]
      patch[key] = FieldValue.delete()
    } else {
      Object.assign(saved, { [key]: value })
      patch[key] = value
    }
  }
  if (taskLinkFields.some(key => saved[key])) await checkTaskLink(parent, transaction, saved)
  if (current.legacy) {
    if (changes.name !== undefined) patch.title = changes.name
    if (changes.due_on !== undefined) patch.due_date = changes.due_on ?? ''
    delete patch.name
    delete patch.due_on
  }
  transaction.update(parent.collection('tasks').doc(id), patch)
  return saved
}
