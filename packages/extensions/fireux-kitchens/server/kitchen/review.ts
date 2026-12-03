// packages/extensions/fireux-kitchens/server/kitchen/review.ts
import type { CollectionReference, DocumentReference } from 'firebase-admin/firestore'
import { createError, setResponseHeader, type H3Event } from 'h3'
import { requireKitchenRead } from './require-read'
import { isMiseboxKitchenInspection } from './misebox-inspection'

const reviewLimit = 50

export async function requireKitchenReview(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const misebox = isMiseboxKitchenInspection(event)
  if (!misebox && !useRuntimeConfig(event).firebase.projectId.startsWith('demo-')) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen review is unavailable for this target' })
  }
  const { kitchen, db } = await requireKitchenRead(event)
  return { reference: db.collection('kitchens').doc(kitchen.id), misebox }
}

function reviewRows<T, R>(records: T[], project: (record: T) => R) {
  return { rows: records.slice(0, reviewLimit).map(project), truncated: records.length > reviewLimit }
}

export async function readKitchenMenus(collection: CollectionReference) {
  const { docs } = await collection.limit(reviewLimit + 1).get()
  return reviewRows(docs, (snapshot) => {
    const { name, slug, status, format }: Record<string, unknown> = snapshot.data()
    return {
      id: snapshot.id,
      name: typeof name === 'string' ? name : '',
      slug: typeof slug === 'string' ? slug : undefined,
      status: status === 'draft' || status === 'published' || status === 'archived' ? status : undefined,
      format: format === 'interactive' || format === 'document' ? format : undefined,
    } as const
  })
}

export async function readKitchenServices(reference: DocumentReference, misebox: boolean) {
  const offerings = await reference.collection('offerings').limit(reviewLimit + 1).get()
  if (!misebox || !offerings.empty) {
    return { ...reviewRows(offerings.docs, snapshot => toService(snapshot.id, snapshot.data())), label: null, source: 'offerings' as const }
  }

  const services: unknown = (await reference.get()).get('services')
  const source = 'legacy-services' as const
  if (!Array.isArray(services)) {
    const label = services && typeof services === 'object' && 'title' in services &&
      typeof services.title === 'string' ? services.title : null
    return { rows: [], truncated: false, label, source }
  }

  const ids = new Set<string>()
  const legacy = services.slice(0, reviewLimit).flatMap((entry: unknown) => {
    if (!entry || typeof entry !== 'object' || !('id' in entry) ||
      typeof entry.id !== 'string' || !isFirestoreDocumentId(entry.id) ||
      !('name' in entry) || typeof entry.name !== 'string' || !entry.name.trim() ||
      ids.has(entry.id)) return []
    ids.add(entry.id)
    return [toService(entry.id, entry as Record<string, unknown>)]
  })
  return { rows: legacy, truncated: services.length > reviewLimit, label: null, source }
}

function toService(id: string, data: Record<string, unknown>) {
  const { name, enabled, menu_ids, interactions } = data
  return {
    id,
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
}
