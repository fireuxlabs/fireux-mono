// packages/extensions/fireux-kitchens/server/api/recipe/index.post.ts
import { readBody, setResponseStatus, defineEventHandler } from 'h3'
import { createRecipe } from '../../../entities/Recipe/server/create'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'recipe', 'create')
  const input = await readBody(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    await access.ids(transaction)
    return createRecipe(db, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
