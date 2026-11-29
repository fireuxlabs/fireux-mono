import { defineEventHandler, setResponseHeader } from 'h3'
import { requireProjectOwner } from '../../../project/require-owner'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { project } = await requireProjectOwner(event)
  return project
})
