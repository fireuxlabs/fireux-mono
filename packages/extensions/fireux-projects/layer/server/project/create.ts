import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ProjectDocument } from './project.model'

export async function createProject(db: Firestore, uid: string, input: unknown) {
  const body = input as { name?: unknown; description?: unknown } | null
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const description = typeof body?.description === 'string' ? body.description.trim() : undefined

  if (!name || name.length > 80) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a project name of up to 80 characters.' })
  }
  if ((body?.description !== undefined && description === undefined) || (description?.length ?? 0) > 500) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description of up to 500 characters.' })
  }

  const profile = db.collection('users').doc(uid)
  const project = db.collection('projects').doc()
  const identity = { name, ...(description && { description }) }
  const document: ProjectDocument = { ...identity, owner_id: uid }

  await db.runTransaction(async (transaction) => {
    if (!(await transaction.get(profile)).exists) {
      throw createError({ statusCode: 403, statusMessage: 'Create your FireUX profile before creating a project.' })
    }
    transaction.create(project, document)
  })

  return { id: project.id, ...identity }
}
