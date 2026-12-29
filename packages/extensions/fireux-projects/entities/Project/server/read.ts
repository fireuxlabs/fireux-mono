// packages/extensions/fireux-projects/entities/Project/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { Project } from '../shared/project.model'

function toProjectResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies Project & { id: string }
}

export async function readProjectCollection(db: Firestore, ids: string[]) {
  if (!ids.length) return []
  const collection = db.collection('projects')
  const docs = await db.getAll(...ids.map(id => collection.doc(id)))
  return docs.flatMap(doc => toProjectResponse(doc) ?? [])
}

export async function readProjectDetail(reference: DocumentReference, transaction?: Transaction) {
  const snapshot = transaction ? await transaction.get(reference) : await reference.get()
  const project = toProjectResponse(snapshot)
  if (!project) throw createError({ statusCode: 404, statusMessage: 'Project not found' })
  return { reference, project }
}
