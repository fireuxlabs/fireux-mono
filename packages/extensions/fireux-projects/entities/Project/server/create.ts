// packages/extensions/fireux-projects/entities/Project/server/create.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ProjectCreate, ProjectRead } from '../shared/project.model'

export async function createProject(db: Firestore, input: ProjectCreate): Promise<ProjectRead> {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Project name and description.' })
  }
  const document = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = await db.collection('projects').add(document)
  return { id: reference.id, ...document }
}
