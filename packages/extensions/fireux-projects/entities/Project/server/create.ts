// packages/extensions/fireux-projects/entities/Project/server/create.ts
import { requireActiveApp } from 'fireux-core/server/app'
import { readAppUser } from 'fireux-core/server/app-user'
import { readWorkspaceRefs } from 'fireux-workspace/server/read'
import { createError, readBody, setResponseHeader, type H3Event } from 'h3'
import type { Project } from './project.model'

function projectIdentity(input: unknown) {
  const body = input as { name?: unknown; description?: unknown } | null
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const description = typeof body?.description === 'string' ? body.description.trim() : undefined

  if (!name || name.length > 80) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a project name of up to 80 characters.' })
  }
  if ((body?.description !== undefined && description === undefined) || (description?.length ?? 0) > 500) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description of up to 500 characters.' })
  }

  return { name, description: description ?? '' }
}

export async function createProject(event: H3Event, mode: 'initial' | 'explicit') {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  const identity = mode === 'initial'
    ? { name: 'My Project', description: '' }
    : projectIdentity(await readBody(event))
  const project = db.collection('projects').doc()
  const document: Project = { ...identity, owner_id: uid }

  return db.runTransaction(async (transaction) => {
    const app = await requireActiveApp(event, transaction)
    if (app.id !== 'fireux-app') {
      throw createError({ statusCode: 503, statusMessage: 'Project creation is unavailable' })
    }
    const member = await readAppUser(app, uid, transaction)
    if (!member) {
      throw createError({ statusCode: 403, statusMessage: 'FireUX membership is required' })
    }
    const references = readWorkspaceRefs(member.get('myWorkspaces'))
    if (mode === 'initial' && references.length) return

    transaction.create(project, document)
    transaction.update(member.ref, {
      myWorkspaces: [...references, { type: 'project', id: project.id }],
    })
    return { id: project.id, ...identity }
  })
}
