// packages/extensions/fireux-projects/server/api/project/index.get.ts
import { defineEventHandler, setResponseHeader } from 'h3'
import { readProjectCollection } from '../../../entities/Project/server/read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)

  return readProjectCollection(db, uid)
})
