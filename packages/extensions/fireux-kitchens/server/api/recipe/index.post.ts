// packages/extensions/fireux-kitchens/server/api/recipe/index.post.ts
import { readBody, sendNoContent, setResponseStatus, defineEventHandler } from 'h3'
import { createRecipe } from '../../../entities/Recipe/server/create'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'recipe', 'create')
  const input = await readBody(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const grant = await access.prepare(transaction, input)
    if (!grant) return
    const record = createRecipe(db, transaction, grant.input)
    grant.attach?.(record.id)
    return record
  })
  if (!saved) return sendNoContent(event)
  setResponseStatus(event, 201)
  return saved
})
