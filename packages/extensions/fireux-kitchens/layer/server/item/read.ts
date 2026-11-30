import type { DocumentReference, DocumentSnapshot } from 'firebase-admin/firestore'
import { isItemPrice, normalizeItemChoiceGroups, readItemChoiceGroups } from '../../../src/runtime/kitchen/utils/item-choices'
import type { ItemDocument } from './item.model'

const limit = 50
const currencies = new Set(Intl.supportedValuesOf('currency'))

function currencyCode(value: unknown) {
  return typeof value === 'string' && currencies.has(value) ? value : undefined
}

function inspectChoices(source: Record<string, unknown>) {
  const { choice_groups, price_options, add_ons } = source
  try {
    if (choice_groups !== undefined) {
      return { choiceGroups: normalizeItemChoiceGroups(choice_groups), invalidChoices: false }
    }
    if ((price_options !== undefined && !Array.isArray(price_options)) ||
      (add_ons !== undefined && !Array.isArray(add_ons))) {
      return { choiceGroups: [], invalidChoices: true }
    }
    return {
      choiceGroups: normalizeItemChoiceGroups(readItemChoiceGroups({ price_options, add_ons })),
      invalidChoices: false,
    }
  } catch {
    return { choiceGroups: [], invalidChoices: true }
  }
}

function toItem(snapshot: DocumentSnapshot, kitchenCurrency?: string) {
  const source = (snapshot.data() ?? {}) as Partial<ItemDocument> & Record<string, unknown>
  const url = typeof source.image === 'string' ? URL.parse(source.image) : null
  const safeImage = url?.protocol === 'https:' && !url.username && !url.password
  return {
    id: snapshot.id,
    name: typeof source.name === 'string' ? source.name.trim() : '',
    description: typeof source.description === 'string' ? source.description.trim() : undefined,
    kind: source.item_kind === 'food' || source.item_kind === 'drink' ? source.item_kind : undefined,
    image: safeImage ? url.href : undefined,
    price: isItemPrice(source.price) ? source.price : undefined,
    currency: currencyCode(source.currency_code) ?? kitchenCurrency,
    ...inspectChoices(source),
  }
}

export async function readItemCollection(reference: DocumentReference, misebox: boolean) {
  const items = await reference.collection('items').limit(limit + 1).get()
  if (!misebox || !items.empty) {
    return {
      rows: items.docs.slice(0, limit).map(snapshot => toItem(snapshot)),
      truncated: items.size > limit,
      source: 'items' as const,
    }
  }

  const [dishes, kitchen] = await Promise.all([
    reference.collection('dishes').limit(limit + 1).get(),
    reference.get(),
  ])
  const currency = currencyCode(kitchen.get('currency'))
  return {
    rows: dishes.docs.slice(0, limit).map(snapshot => toItem(snapshot, currency)),
    truncated: dishes.size > limit,
    source: 'dishes' as const,
  }
}

export async function readItemDetail(reference: DocumentReference, id: string, misebox: boolean) {
  const items = reference.collection('items')
  const item = await items.doc(id).get()
  if (item.exists) return { item: toItem(item), source: 'items' as const }
  if (!misebox || !(await items.limit(1).get()).empty) return null

  const [dish, kitchen] = await Promise.all([reference.collection('dishes').doc(id).get(), reference.get()])
  return dish.exists
    ? { item: toItem(dish, currencyCode(kitchen.get('currency'))), source: 'dishes' as const }
    : null
}
