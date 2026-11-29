import { defineEventHandler, setResponseHeader } from 'h3'
import { readProjectEcosystems } from '../../../project/read-ecosystems'
import { requireProjectOwner } from '../../../project/require-owner'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { db, project } = await requireProjectOwner(event)
  return readProjectEcosystems(db, project.id)
})
