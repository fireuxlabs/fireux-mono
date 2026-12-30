// packages/extensions/fireux-jobs/server/api/job/index.get.ts
import { createError, defineEventHandler } from 'h3'
import type { JobRead } from '../../../entities/Job/shared/job.model'

// Job publication requires verified Business, Place and source App relationships.
export default defineEventHandler((): JobRead[] => {
  throw createError({ statusCode: 503 })
})
