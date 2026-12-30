// packages/extensions/fireux-projects/entities/Project/server/update.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ProjectRead, ProjectUpdate } from '../shared/project.model'
import { readProjectDetail } from './read'

export async function updateProject(db: Firestore, id: string, input: ProjectUpdate): Promise<ProjectRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Project ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  await updateEntityDocument(db.collection('projects').doc(id), result.changes)
  return readProjectDetail(db, id)
}
