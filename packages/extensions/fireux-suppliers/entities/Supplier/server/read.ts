// packages/extensions/fireux-suppliers/entities/Supplier/server/read.ts
import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import { toBusinessRead } from 'fireux-businesses/entities/Business/server/read'
import { toPlaceRead } from 'fireux-places/entities/Place/server/read'
import { createError } from 'h3'
import type { SupplierRead } from '../shared/supplier.model'

// Check for conflicting flat fields without using them as directory data.
const flatFields = [
  'name', 'description', 'active', 'visible', 'archived', 'company_id',
  'slug', 'status', 'visibility', 'catalogue_state', 'catalogue_mode', 'delivery_areas',
]
const fields = ['id', 'identity', 'business_id', ...flatFields]

function candidate(doc: DocumentSnapshot) {
  const data = doc.data()
  if (!data || !isFirestoreDocumentId(doc.id) || (data.id !== undefined && data.id !== doc.id) ||
    !isFirestoreDocumentId(data.business_id) || flatFields.some(key => Object.hasOwn(data, key))) return
  const { identity } = data
  if (identity?.status !== 'active' || identity.visibility !== true ||
    typeof identity.slug !== 'string' || !identity.slug.trim() || identity.slug.length > 200 ||
    Object.keys(identity).some(key => !['slug', 'status', 'visibility'].includes(key))) return
  return { id: doc.id, businessId: data.business_id }
}

async function readSuppliers(db: Firestore, docs: DocumentSnapshot[]): Promise<SupplierRead[]> {
  const suppliers = docs.map(candidate).filter(row => row !== undefined)
  if (!suppliers.length) return []

  const businessIds = new Set(suppliers.map(row => row.businessId))
  const businesses = await db.getAll(...Array.from(businessIds, id => db.collection('businesses').doc(id)),
    { fieldMask: ['name', 'description', 'place_ids'] })
  const firstPlace = new Map<string, string>()
  for (const business of businesses) {
    const ids = business.data()?.place_ids
    if (toBusinessRead(business) && Array.isArray(ids) && isFirestoreDocumentId(ids[0])) {
      firstPlace.set(business.id, ids[0])
    }
  }
  if (!firstPlace.size) return []

  const placeIds = new Set(firstPlace.values())
  const places = await db.getAll(...Array.from(placeIds, id => db.collection('places').doc(id)),
    { fieldMask: ['name', 'short_name', 'about', 'place_type'] })
  const locations = new Map(places.map(doc => [doc.id, toPlaceRead(doc)]))
  return suppliers.flatMap(({ id, businessId }) => {
    const placeId = firstPlace.get(businessId)
    const place = placeId && locations.get(placeId)
    return place ? [{ id, name: place.short_name?.trim() || place.name, description: place.description }] : []
  })
}

export async function readSupplierCollection(db: Firestore) {
  const { docs } = await db.collection('suppliers').select(...fields).limit(100).get()
  return readSuppliers(db, docs)
}

export async function readSupplierDetail(db: Firestore, id: string) {
  const docs = await db.getAll(db.collection('suppliers').doc(id), { fieldMask: fields })
  const [supplier] = await readSuppliers(db, docs)
  if (!supplier) throw createError({ statusCode: 404 })
  return supplier
}
