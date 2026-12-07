import { defineEventHandler, readBody } from 'h3'
import { requireOwnedKitchen } from '../../../kitchen/require-read'
import { updateKitchen } from '../../../kitchen/update'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireOwnedKitchen(event)
  return updateKitchen(reference.firestore, uid, reference.id, await readBody(event))
})
