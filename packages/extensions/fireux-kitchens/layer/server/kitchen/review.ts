import type { CollectionReference, QueryDocumentSnapshot } from 'firebase-admin/firestore'
import { createError, setResponseHeader, type H3Event } from 'h3'
import { requireKitchenRead } from './require-read'
import { isItemPrice, normalizeItemChoiceGroups } from '../../../src/runtime/kitchen/utils/item-choices'

const reviewLimit = 50
const currencies = new Set(Intl.supportedValuesOf('currency'))

export async function requireKitchenReview(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!useRuntimeConfig(event).firebase.projectId.startsWith('demo-')) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen review requires the Firebase emulator' })
  }
  const { kitchen, db } = await requireKitchenRead(event)
  return db.collection('kitchens').doc(kitchen.id)
}

function inspectChoices(value: unknown) {
  if (value === undefined) return { choiceGroups: [], invalidChoices: false }
  try {
    return { choiceGroups: normalizeItemChoiceGroups(value), invalidChoices: false }
  } catch {
    return { choiceGroups: [], invalidChoices: true }
  }
}

async function readReviewRows<T>(
  collection: CollectionReference,
  project: (snapshot: QueryDocumentSnapshot) => T,
) {
  const { docs } = await collection.limit(reviewLimit + 1).get()
  return {
    rows: docs.slice(0, reviewLimit).map(project),
    truncated: docs.length > reviewLimit,
  }
}

export function readKitchenItems(collection: CollectionReference) {
  return readReviewRows(collection, (snapshot) => {
    const source = snapshot.data()
    const url = typeof source.image === 'string' ? URL.parse(source.image) : null
    const kind: unknown = source.item_kind
    const safeImage = url?.protocol === 'https:' && !url.username && !url.password
    return {
      id: snapshot.id,
      name: typeof source.name === 'string' ? source.name.trim() : '',
      description: typeof source.description === 'string' ? source.description.trim() : undefined,
      kind: kind === 'food' || kind === 'drink' ? kind : undefined,
      image: safeImage ? url.href : undefined,
      price: typeof source.price === 'number' && isItemPrice(source.price) ? source.price : undefined,
      currency: typeof source.currency_code === 'string' && currencies.has(source.currency_code)
        ? source.currency_code
        : undefined,
      ...inspectChoices(source.choice_groups),
    }
  })
}

export function readKitchenMenus(collection: CollectionReference) {
  return readReviewRows(collection, (snapshot) => {
    const { name, slug, status, format }: Record<string, unknown> = snapshot.data()
    return {
      id: snapshot.id,
      name: typeof name === 'string' ? name : '',
      slug: typeof slug === 'string' ? slug : undefined,
      status: status === 'draft' || status === 'published' || status === 'archived' ? status : undefined,
      format: format === 'interactive' || format === 'document' ? format : undefined,
    }
  })
}

export function readKitchenServices(collection: CollectionReference) {
  return readReviewRows(collection, (snapshot) => {
    const { name, enabled, menu_ids, interactions } = snapshot.data()
    return {
      id: snapshot.id,
      name: typeof name === 'string' ? name : '',
      enabled: typeof enabled === 'boolean' ? enabled : undefined,
      menuIds: Array.isArray(menu_ids) ? menu_ids.filter((id): id is string => typeof id === 'string') : [],
      interactions: Array.isArray(interactions)
        ? interactions.flatMap((entry: unknown) => {
            if (!entry || typeof entry !== 'object' || !('type' in entry) || typeof entry.type !== 'string') return []
            return [{ type: entry.type, enabled: 'enabled' in entry && entry.enabled === true }]
          })
        : [],
    }
  })
}
