// packages/extensions/fireux-kitchens/server/api/ingredient/index.get.ts
import { defineEventHandler } from 'h3'
import { readIngredientCollection } from '../../../entities/Ingredient/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readIngredientCollection(db)
})
