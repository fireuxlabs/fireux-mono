// packages/extensions/fireux-projects/layer/server/api/project/[id]/detail.get.ts

import { defineEventHandler } from 'h3'
import { requireProjectRead } from '../../../project/require-read'

export default defineEventHandler(async (event) => {
  const { project } = await requireProjectRead(event)
  return project
})
