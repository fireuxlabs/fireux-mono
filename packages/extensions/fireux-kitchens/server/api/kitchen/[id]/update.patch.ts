import { defineEventHandler, readBody } from 'h3'
import { requireManagedKitchen } from '../../../../entities/Kitchen/server/require-read'
import { updateKitchen } from '../../../../entities/Kitchen/server/update'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireManagedKitchen(event)
  return updateKitchen(reference.firestore, uid, reference.id, await readBody(event))
})
