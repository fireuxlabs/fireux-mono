// packages/extensions/fireux-kitchens/server/api/ingredient/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateIngredient } from '../../../entities/Ingredient/server/update'
import type { IngredientUpdate } from '../../../entities/Ingredient/shared/ingredient.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<IngredientUpdate>(event)
  const db = useFirestoreServer(event)

  return db.runTransaction(async transaction => {
    const { member, isGlobal } = await readAppParticipation(event, uid, transaction)
    if (!isGlobal || member?.get('role') !== 'admin') throw createError({ statusCode: 403 })
    return updateIngredient(db, transaction, uid, id, input)
  })
})
