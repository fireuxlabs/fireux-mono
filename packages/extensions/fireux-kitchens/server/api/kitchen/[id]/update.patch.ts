import { defineEventHandler, readBody } from 'h3'
import { requireManagedKitchen } from '../../../kitchen/require-read'
import { updateKitchen } from '../../../kitchen/update'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireManagedKitchen(event)
  return updateKitchen(reference.firestore, uid, reference.id, await readBody(event))
})
