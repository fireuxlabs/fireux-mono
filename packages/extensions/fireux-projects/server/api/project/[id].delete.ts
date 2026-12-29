// packages/extensions/fireux-projects/server/api/project/[id].delete.ts
import { defineEventHandler, sendNoContent } from 'h3'
import { deleteProject } from '../../../entities/Project/server/delete'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'project', 'projects', 'delete')
  await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    await deleteProject(scope.reference, transaction)
  })
  return sendNoContent(event)
})
