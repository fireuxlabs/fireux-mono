// packages/extensions/fireux-tasks/entities/Task/server/read.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { optionalFields } from '../shared/task.model'
import { toTaskRead } from '../shared/read'

export const taskMask = ['name', 'description', 'status', ...optionalFields]
const portfolioMask = [...taskMask, 'title', 'due_date', 'portfolio_id']

export async function parentTasks(parent: DocumentReference, transaction: Transaction) {
  if (parent.parent.path !== useAppConfig().app.workspaceCollection || !isFirestoreDocumentId(parent.id)) {
    throw createError({ statusCode: 404 })
  }
  const [snapshot] = await transaction.getAll(parent, { fieldMask: [] })
  if (!snapshot?.exists) throw createError({ statusCode: 404 })
  return parent.collection('tasks')
}

export async function readTaskCollection(parent: DocumentReference, transaction: Transaction) {
  const tasks = await parentTasks(parent, transaction)
  const mask = parent.parent.path === 'portfolios' ? portfolioMask : taskMask
  const { docs } = await transaction.get(tasks.select(...mask))
  return docs.map(toTaskRead).filter(task => task !== undefined)
}

export async function readTaskDetail(parent: DocumentReference, transaction: Transaction, id: string) {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const tasks = await parentTasks(parent, transaction)
  const fieldMask = parent.parent.path === 'portfolios' ? portfolioMask : taskMask
  const [doc] = await transaction.getAll(tasks.doc(id), { fieldMask })
  const task = doc && toTaskRead(doc)
  if (!task) throw createError({ statusCode: 404 })
  return task
}
