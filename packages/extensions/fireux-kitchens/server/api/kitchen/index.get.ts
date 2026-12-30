// packages/extensions/fireux-kitchens/server/api/kitchen/index.get.ts
import { defineEventHandler } from 'h3'
import { readKitchenCollection } from '../../../entities/Kitchen/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readKitchenCollection(db)
})
