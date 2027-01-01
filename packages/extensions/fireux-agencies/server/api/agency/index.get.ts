// packages/extensions/fireux-agencies/server/api/agency/index.get.ts
import { defineEventHandler } from 'h3'
import { readAgencyCollection } from '../../../entities/Agency/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readAgencyCollection(db)
})
