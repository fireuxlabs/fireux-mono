// packages/extensions/fireux-projects/server/api/project/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { updateProject } from '../../../entities/Project/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'project', 'projects', 'edit')
  const input = await readBody(event)
  return scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return updateProject(scope.reference, transaction, input)
  })
})
