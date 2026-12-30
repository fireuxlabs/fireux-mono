// packages/extensions/fireux-marketplace/entities/Shop/server/read.ts
import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import type { ShopRead } from '../shared/shop.model'

const collection = 'marketplace-stores'
const fields = [
  'management.mode', 'management.app_id', 'publication_state', 'slug', 'name', 'description',
  'locality.label', 'locality.postal_code', 'image_url', 'image_alt', 'section_ids', 'fulfilment_methods',
]

export function requireShopRead(event: H3Event) {
  const { db, appId } = useFirestoreRead(event)
  const { marketplace } = useRuntimeConfig(event).public.fireux as {
    marketplace?: { enabled?: boolean, currencyCode?: string }
  }
  if (!isFirestoreDocumentId(appId) || marketplace?.enabled === false ||
    (marketplace?.currencyCode && marketplace.currencyCode !== 'CHF')) throw createError({ statusCode: 404 })
  return { db, appId }
}

function toShopRead(doc: DocumentSnapshot, appId: string): ShopRead | undefined {
  const data = doc.data()
  if (!data || data.management?.mode !== 'app' || data.management.app_id !== appId ||
    data.publication_state !== 'published' || data.slug !== doc.id) return

  const { name, description, slug, locality, image_url, image_alt, section_ids, fulfilment_methods } = data
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length < 3 || slug.length > 80 ||
    typeof name !== 'string' || name.trim().length < 2 || name.length > 80 ||
    typeof description !== 'string' || description.trim().length < 10 || description.length > 1000 ||
    typeof locality?.label !== 'string' || !locality.label.trim() || locality.label.length > 80 ||
    typeof locality.postal_code !== 'string' || !/^\d{4}$/.test(locality.postal_code) ||
    !Array.isArray(section_ids) || section_ids.length > 10 || !section_ids.every(isFirestoreDocumentId) ||
    !Array.isArray(fulfilment_methods) || !fulfilment_methods.length || fulfilment_methods.length > 2 ||
    !fulfilment_methods.every(method => method === 'collection' || method === 'local_delivery')) return

  return {
    id: doc.id, name, description, slug,
    locality: locality.label, postal_code: locality.postal_code,
    ...(typeof image_url === 'string' && image_url.startsWith('https://') && { image_url }),
    ...(typeof image_alt === 'string' && { image_alt }),
    section_ids, fulfilment_methods,
  }
}

export async function readShopCollection(db: Firestore, appId: string) {
  const { docs } = await db.collection(collection)
    .where('management.app_id', '==', appId)
    .where('publication_state', '==', 'published')
    .select(...fields).limit(100).get()
  return docs.map(doc => toShopRead(doc, appId)).filter(record => record !== undefined)
}

export async function readShopDetail(db: Firestore, id: string, appId: string) {
  const [doc] = await db.getAll(db.collection(collection).doc(id), { fieldMask: fields })
  const record = doc && toShopRead(doc, appId)
  if (!record) throw createError({ statusCode: 404 })
  return record
}
