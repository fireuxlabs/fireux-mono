// packages/extensions/fireux-projects/entities/Project/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ProjectRead } from '../shared/project.model'

function toProjectRead(doc: DocumentSnapshot): ProjectRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export async function readProjectCollection(db: Firestore): Promise<ProjectRead[]> {
  const { docs } = await db.collection('projects').select('name', 'description').get()
  return docs.flatMap(doc => toProjectRead(doc) ?? [])
}

export async function readProjectDetail(reference: DocumentReference, transaction?: Transaction): Promise<ProjectRead> {
  // Private operations stay parked even when ordinary Detail is available.
  if (transaction) throw createError({ statusCode: 503 })
  const [doc] = await reference.firestore.getAll(reference, { fieldMask: ['name', 'description'] })
  const project = doc && toProjectRead(doc)
  if (!project) throw createError({ statusCode: 404 })
  return project
}
