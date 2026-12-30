// packages/extensions/fireux-kitchens/entities/Kitchen/server/parked.ts
import type { DocumentReference, DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { KitchenDetail, KitchenRead } from '../shared/kitchen.model'

// Parked for Kitchen settings, Shift and Menu consumers until their own reads are restored.
type KitchenWithSettings = KitchenRead & Required<Pick<KitchenDetail, 'identity' | 'menus'>>

export async function readKitchenSettings(_reference: DocumentReference, _transaction?: Transaction): Promise<{
  reference: DocumentReference
  kitchen: KitchenWithSettings
}> {
  throw createError({ statusCode: 503 })
}

export function projectKitchen(_snapshot: DocumentSnapshot): KitchenWithSettings | undefined {
  throw createError({ statusCode: 503 })
}
