// packages/extensions/fireux-kitchens/server/kitchen/records/item/read.ts
import type { DocumentReference, DocumentSnapshot } from 'firebase-admin/firestore'
import { projectItem } from '../../../../shared/Kitchen/records/Item/item.model'

const limit = 50

function toItem(snapshot: DocumentSnapshot, kitchenCurrency?: unknown) {
  return projectItem(snapshot.id, snapshot.data() ?? {}, kitchenCurrency)
}

export async function readItemCollection(reference: DocumentReference, misebox: boolean) {
  const items = await reference.collection('items').limit(limit + 1).get()
  if (misebox && items.empty) return readLegacyDishCollection(reference)
  return {
    rows: items.docs.slice(0, limit).map(snapshot => toItem(snapshot)),
    truncated: items.size > limit,
    source: 'items' as const,
  }
}

export async function readItemDetail(reference: DocumentReference, id: string, misebox: boolean) {
  const items = reference.collection('items')
  const item = await items.doc(id).get()
  if (item.exists) return { item: toItem(item), source: 'items' as const }
  if (!misebox || !(await items.limit(1).get()).empty) return null
  return readLegacyDishDetail(reference, id)
}

async function readLegacyDishCollection(reference: DocumentReference) {
  const [dishes, kitchen] = await Promise.all([
    reference.collection('dishes').limit(limit + 1).get(),
    reference.get(),
  ])
  const currency: unknown = kitchen.get('currency')
  return {
    rows: dishes.docs.slice(0, limit).map(snapshot => toItem(snapshot, currency)),
    truncated: dishes.size > limit,
    source: 'dishes' as const,
  }
}

async function readLegacyDishDetail(reference: DocumentReference, id: string) {
  const [dish, kitchen] = await Promise.all([reference.collection('dishes').doc(id).get(), reference.get()])
  return dish.exists
    ? { item: toItem(dish, kitchen.get('currency')), source: 'dishes' as const }
    : null
}
