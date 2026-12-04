import { defineEventHandler, readBody } from 'h3'
import { requireKitchenDevelopmentWrite } from '../../../kitchen/development-write'
import { updateKitchen } from '../../../kitchen/update'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenDevelopmentWrite(event)
  return updateKitchen(reference.firestore, uid, reference.id, await readBody(event))
})
