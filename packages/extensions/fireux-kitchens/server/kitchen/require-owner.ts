// packages/extensions/fireux-kitchens/server/kitchen/require-owner.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function requireKitchenOwner(reference: DocumentReference, uid: string, transaction: Transaction) {
  const kitchen = await transaction.get(reference)
  if (kitchen.get('owner_id') !== uid) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  return kitchen
}
