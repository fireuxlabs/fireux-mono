// packages/extensions/fireux-projects/server/api/project/[id]/detail.get.ts

import { defineEventHandler } from 'h3'
import { requireProjectRead } from '../../../../entities/Project/server/require-read'

export default defineEventHandler(async (event) => {
  const { project } = await requireProjectRead(event)
  return project
})
