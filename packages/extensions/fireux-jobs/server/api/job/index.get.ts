// packages/extensions/fireux-jobs/server/api/job/index.get.ts
import { defineEventHandler } from 'h3'
import { readJobCollection } from '../../../entities/Job/server/read'
import { requireJobRead } from '../../../entities/Job/server/scope'

export default defineEventHandler((event) => {
  const { db, scope } = requireJobRead(event)
  return readJobCollection(db, scope)
})
