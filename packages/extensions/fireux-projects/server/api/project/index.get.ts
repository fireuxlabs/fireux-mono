// packages/extensions/fireux-projects/server/api/project/index.get.ts
import { defineEventHandler } from 'h3'
import { readProjectCollection } from '../../../entities/Project/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readProjectCollection(db)
})
