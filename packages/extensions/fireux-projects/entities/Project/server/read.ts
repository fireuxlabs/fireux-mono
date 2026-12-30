// packages/extensions/fireux-projects/entities/Project/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import type { ProjectRead } from '../shared/project.model'

export function toProjectRead(doc: DocumentSnapshot): ProjectRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export const {
  readCollection: readProjectCollection,
  readDetail: readProjectDetail,
} = createEntityReader('projects', ['name', 'description'], toProjectRead)
