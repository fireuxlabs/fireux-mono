// packages/extensions/fireux-places/server/api/place/index.get.ts
import { defineEventHandler } from 'h3'
import { readPlaceCollection } from '../../../entities/Place/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readPlaceCollection(db)
})
