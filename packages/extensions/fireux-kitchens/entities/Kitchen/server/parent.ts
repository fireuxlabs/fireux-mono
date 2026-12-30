// packages/extensions/fireux-kitchens/entities/Kitchen/server/parent.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function requireKitchenParent(kitchen: DocumentReference) {
  if (!isFirestoreDocumentId(kitchen.id) || kitchen.parent.path !== 'kitchens') {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen reference' })
  }
  const [parent] = await kitchen.firestore.getAll(kitchen, { fieldMask: [] })
  if (!parent?.exists) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
}
