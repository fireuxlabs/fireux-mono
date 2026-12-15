// packages/extensions/fireux-projects/entities/Project/server/create.ts
import { createError, readBody, type H3Event } from 'h3'
import { readAppUser, requireAppUserScope } from 'fireux-core/server/app-user'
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
  const scope = await requireAppUserScope(event)
  const { app, membership } = scope
  if (app.id !== 'fireux-app') {
    throw createError({ statusCode: 503, statusMessage: 'Project creation is unavailable' })
  }

  const identity = mode === 'initial'
    ? { name: 'My Project', description: '' }
    : projectIdentity(await readBody(event))
  const project = app.firestore.collection('projects').doc()
  const document: Project = { ...identity, owner_id: membership.id }

  return app.firestore.runTransaction(async (transaction) => {
    const member = await readAppUser(scope, transaction)
    if (!member) {
      throw createError({ statusCode: 403, statusMessage: 'FireUX membership is required' })
    }
    if (mode === 'initial' && member.myWorkspaces.length) return

    transaction.create(project, document)
    transaction.update(membership, {
      myWorkspaces: [...member.myWorkspaces, { type: 'project', id: project.id }],
    })
    return { id: project.id, ...identity }
  })
}
