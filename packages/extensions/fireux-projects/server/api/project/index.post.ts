// packages/extensions/fireux-projects/server/api/project/index.post.ts
import { readBody, setResponseStatus, defineEventHandler } from 'h3'
import { createProject } from '../../../entities/Project/server/create'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'project', 'create')
  const input = await readBody(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    await access.ids(transaction)
    return createProject(db, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
