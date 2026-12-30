// packages/extensions/fireux-projects/server/api/project/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateProject } from '../../../entities/Project/server/update'
import type { ProjectRead, ProjectUpdate } from '../../../entities/Project/shared/project.model'

export const patchProject = defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<ProjectUpdate>(event)
  const db = useFirestoreServer(event)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'project' && ref.id === id)) throw createError({ statusCode: 404 })
    return updateProject(db, transaction, id, input)
  })
})

// Keep Nitro closed until the configured database protects App and AppUser references.
export default defineEventHandler(async (): Promise<ProjectRead> => {
  throw createError({ statusCode: 503 })
})
