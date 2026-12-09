// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/read.ts
import type { DocumentReference, DocumentSnapshot } from 'firebase-admin/firestore'
import { isKitchenItemAvailable, projectItem } from '../shared/item.model'

export function eligibleKitchenItem(data: Record<string, unknown> | undefined, kitchenId: string) {
  return Boolean(data && (data.kitchen_id == null || data.kitchen_id === kitchenId) &&
    isKitchenItemAvailable(data) && data.status !== 'archived')
}

export async function readEligibleKitchenItemIds(kitchen: DocumentReference, ids: string[]) {
  const references = [...new Set(ids)].map(id => kitchen.collection('items').doc(id))
  const items = references.length ? await kitchen.firestore.getAll(...references) : []
  return new Set(items.filter(item => eligibleKitchenItem(item.data(), kitchen.id)).map(item => item.id))
}

const limit = 50

function toItem(snapshot: DocumentSnapshot, kitchenCurrency?: unknown) {
  return projectItem(snapshot.id, snapshot.data() ?? {}, kitchenCurrency)
}

export async function readItemCollection(reference: DocumentReference) {
  const items = await reference.collection('items').limit(limit + 1).get()
  return {
    rows: items.docs.slice(0, limit).map(snapshot => toItem(snapshot)),
    truncated: items.size > limit,
    source: 'items' as const,
  }
}

export async function readItemDetail(reference: DocumentReference, id: string) {
  const items = reference.collection('items')
  const item = await items.doc(id).get()
  if (item.exists) return { item: toItem(item), source: 'items' as const }
  if (!(await items.limit(1).get()).empty) return null
  return readLegacyDishDetail(reference, id)
}

async function readLegacyDishDetail(reference: DocumentReference, id: string) {
  const [dish, kitchen] = await Promise.all([reference.collection('dishes').doc(id).get(), reference.get()])
  return dish.exists
    ? { item: toItem(dish, kitchen.get('currency')), source: 'dishes' as const }
    : null
}
