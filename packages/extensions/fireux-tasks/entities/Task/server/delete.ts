// packages/extensions/fireux-tasks/entities/Task/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { toTaskRead } from '../shared/read'
import { parentTasks, taskMask } from './read'

export async function deleteTask(parent: DocumentReference, transaction: Transaction, id: string) {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const tasks = await parentTasks(parent, transaction)
  const reference = tasks.doc(id)
  const snapshot = await transaction.get(reference)
  if (!toTaskRead(snapshot)) throw createError({ statusCode: 404 })
  if (Object.keys(snapshot.data() ?? {}).some(key => !taskMask.includes(key)) ||
    (await reference.listCollections()).length) throw createError({ statusCode: 409 })
  transaction.delete(reference, { lastUpdateTime: snapshot.updateTime })
}
