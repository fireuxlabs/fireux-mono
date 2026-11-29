
import { defineEventHandler } from 'h3'
import { requireProjectRead } from '../../../project/require-read'

export default defineEventHandler(async (event) => {
  const { project } = await requireProjectRead(event)
  return project
})
