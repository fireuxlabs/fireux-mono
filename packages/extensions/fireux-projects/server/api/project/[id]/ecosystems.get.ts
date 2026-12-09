import { defineEventHandler } from 'h3'
import { readProjectEcosystems } from '../../../../entities/Project/server/read-ecosystems'
import { requireProjectRead } from '../../../../entities/Project/server/require-read'

export default defineEventHandler(async (event) => {
  const { db, project } = await requireProjectRead(event)
  return readProjectEcosystems(db, project.id)
})
