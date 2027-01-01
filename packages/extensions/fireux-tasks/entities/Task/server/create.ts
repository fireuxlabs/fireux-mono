// packages/extensions/fireux-tasks/entities/Task/server/create.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { optionalFields, type Task, type TaskCreate, type TaskRead } from '../shared/task.model'
import { checkTaskLink } from '#task-links/server'
import { taskLinkFields } from '#task-links/fields'
import { taskFields } from './input'
import { parentTasks } from './read'

export async function createTask(parent: DocumentReference, transaction: Transaction, input: TaskCreate): Promise<TaskRead> {
  const values = taskFields(input)
  if (!values.name || values.status !== undefined) throw createError({ statusCode: 400 })
  const fields: Task = { name: values.name, description: values.description ?? '', status: 'open' }
  for (const key of optionalFields) {
    const value = values[key]
    if (value === null) throw createError({ statusCode: 400 })
    if (value !== undefined) fields[key] = value
  }
  const tasks = await parentTasks(parent, transaction)
  if (taskLinkFields.some(key => fields[key])) await checkTaskLink(parent, transaction, fields)
  const reference = tasks.doc()
  transaction.create(reference, fields)
  return { id: reference.id, ...fields }
}
