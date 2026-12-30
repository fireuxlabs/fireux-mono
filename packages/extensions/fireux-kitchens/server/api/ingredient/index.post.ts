// packages/extensions/fireux-kitchens/server/api/ingredient/index.post.ts
import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { createIngredient } from '../../../entities/Ingredient/server/create'
import type { IngredientCreate } from '../../../entities/Ingredient/shared/ingredient.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const input = await readBody<IngredientCreate>(event)
  const db = useFirestoreServer(event)

  const saved = await db.runTransaction(async transaction => {
    const { app, member, isGlobal } = await readAppParticipation(event, uid, transaction)
    if (!isGlobal || member?.get('role') !== 'admin') throw createError({ statusCode: 403 })
    return createIngredient(db, transaction, { uid, appId: app.id }, input)
  })
  setResponseStatus(event, 201)
  return saved
})
