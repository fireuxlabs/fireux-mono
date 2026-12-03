// packages/extensions/fireux-kitchens/server/item/read.ts
import type { DocumentReference, DocumentSnapshot } from 'firebase-admin/firestore'
import { isItemPrice, normalizeItemChoiceGroups, readItemChoiceGroups } from '../../src/runtime/kitchen/utils/item-choices'
import { isItemCurrency } from '../../src/runtime/kitchen/utils/item-selling-terms'
import type { KitchenItem, KitchenItemDocument } from './item.model'

const limit = 50

function inspectChoices(source: Record<string, unknown>) {
  const { choice_groups, price_options, add_ons } = source
  try {
    if (choice_groups !== undefined) {
      return { choice_groups: normalizeItemChoiceGroups(choice_groups), invalidChoices: false }
    }
    if ((price_options !== undefined && !Array.isArray(price_options)) ||
      (add_ons !== undefined && !Array.isArray(add_ons))) {
      return { choice_groups: [], invalidChoices: true }
    }
    return {
      choice_groups: normalizeItemChoiceGroups(readItemChoiceGroups({ price_options, add_ons })),
      invalidChoices: false,
    }
  } catch {
    return { choice_groups: [], invalidChoices: true }
  }
}

function inspectTerms(source: Record<string, unknown>, kitchenCurrency?: unknown) {
  const choices = inspectChoices(source)
  const legacy = [source.price_options, source.add_ons].some(value => Array.isArray(value) && value.length > 0)
  const invalid = choices.invalidChoices ||
    (source.price !== undefined && !isItemPrice(source.price)) ||
    (source.currency_code !== undefined && !isItemCurrency(source.currency_code)) ||
    [source.price_options, source.add_ons].some(value => value !== undefined && !Array.isArray(value))
  const full = choices.choice_groups.some(group => group.pricing === 'full')
  const incompatible = full ? source.price !== undefined : choices.choice_groups.length > 0 && source.price === undefined
  return {
    ...choices,
    currency_code: isItemCurrency(source.currency_code) ? source.currency_code : isItemCurrency(kitchenCurrency) ? kitchenCurrency : undefined,
    sellingTermsIssue: invalid || (!legacy && incompatible) ? 'invalid' as const : legacy ? 'legacy' as const : undefined,
  }
}

export function isKitchenItemKind(kind: unknown): kind is NonNullable<KitchenItem['item_kind']> {
  return kind === 'food' || kind === 'drink' || kind === 'merchandise'
}

export function projectItem(id: string, fields: Record<string, unknown>, kitchenCurrency?: unknown) {
  const source = fields as Partial<KitchenItemDocument> & Record<string, unknown>
  const url = typeof source.image === 'string' ? URL.parse(source.image) : null
  const safeImage = url?.protocol === 'https:' && !url.username && !url.password
  return {
    id,
    name: typeof source.name === 'string' ? source.name.trim() : '',
    description: typeof source.description === 'string' ? source.description.trim() : undefined,
    item_kind: isKitchenItemKind(source.item_kind) ? source.item_kind : undefined,
    image: safeImage ? url.href : undefined,
    price: isItemPrice(source.price) ? source.price : undefined,
    ...inspectTerms(source, kitchenCurrency),
  } satisfies KitchenItem
}

function toItem(snapshot: DocumentSnapshot, kitchenCurrency?: unknown) {
  return projectItem(snapshot.id, snapshot.data() ?? {}, kitchenCurrency)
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
  const currency: unknown = kitchen.get('currency')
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
    ? { item: toItem(dish, kitchen.get('currency')), source: 'dishes' as const }
    : null
}
