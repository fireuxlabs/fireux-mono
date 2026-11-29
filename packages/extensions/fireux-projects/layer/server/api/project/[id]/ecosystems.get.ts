import { defineEventHandler } from 'h3'
import { readProjectEcosystems } from '../../../project/read-ecosystems'
import { requireProjectRead } from '../../../project/require-read'

export default defineEventHandler(async (event) => {
  const { db, project } = await requireProjectRead(event)
  return readProjectEcosystems(db, project.id)
})
