import { defineEventHandler, readBody } from 'h3'
import { requireKitchenMenuWrite } from '../../../kitchen/digital-menu-access'
import { updateKitchen } from '../../../kitchen/update'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenMenuWrite(event)
  return updateKitchen(reference.firestore, uid, reference.id, await readBody(event))
})
