// packages/extensions/fireux-kitchens/server/api/ingredient/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readIngredientDetail } from '../../../entities/Ingredient/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readIngredientDetail(db, id)
})
