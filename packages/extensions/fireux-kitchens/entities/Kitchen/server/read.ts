// packages/extensions/fireux-kitchens/entities/Kitchen/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { Kitchen } from './kitchen.model'

async function readKitchenIds(db: Firestore, uid: string, transaction?: Transaction) {
  const reference = db.doc(`apps/misebox-app/users/${uid}`)
  const membership = await (transaction ? transaction.get(reference) : reference.get())
  const workspaces: unknown = membership.get('myWorkspaces')
  if (!Array.isArray(workspaces)) return []

  const ids = workspaces.flatMap((workspace) => {
    if (!workspace || typeof workspace !== 'object' || Object.keys(workspace).length !== 2) return []
    return workspace.type === 'kitchen' && isFirestoreDocumentId(workspace.id) ? [workspace.id] : []
  })
  return [...new Set(ids)]
}

export async function readKitchen(reference: DocumentReference, uid: string, transaction?: Transaction) {
  const ids = await readKitchenIds(reference.firestore, uid, transaction)
  if (!ids.includes(reference.id)) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }

  const snapshot = await (transaction ? transaction.get(reference) : reference.get())
  if (!snapshot.exists) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  return snapshot
}

export function projectKitchen(snapshot: DocumentSnapshot) {
  const kitchen = snapshot.data() as Partial<Kitchen> | undefined
  if (!kitchen || typeof kitchen.name !== 'string' || !kitchen.name.trim() ||
    typeof kitchen.description !== 'string') return null

  return {
    id: snapshot.id,
    name: kitchen.name,
    description: kitchen.description,
    ...(typeof kitchen.short_name === 'string' && kitchen.short_name.trim() && { short_name: kitchen.short_name }),
    ...(typeof kitchen.logo_image === 'string' && kitchen.logo_image.startsWith('https://') && { logo_image: kitchen.logo_image }),
    ...(typeof kitchen.image_url === 'string' && kitchen.image_url.startsWith('https://') && { image_url: kitchen.image_url }),
    ...(typeof kitchen.slug === 'string' && kitchen.slug.trim() && { slug: kitchen.slug }),
    ...(typeof kitchen.currency === 'string' && /^[A-Z]{3}$/.test(kitchen.currency) && { currency: kitchen.currency }),
    ...(typeof kitchen.visible === 'boolean' && { visible: kitchen.visible }),
    ...(typeof kitchen.place_id === 'string' && isFirestoreDocumentId(kitchen.place_id) && { place_id: kitchen.place_id }),
  }
}

export async function readKitchenCollection(db: Firestore, uid: string, designatedId: string | null) {
  const ids = await readKitchenIds(db, uid)
  const kitchenIds = designatedId === null ? ids : ids.filter(id => id === designatedId)
  if (!kitchenIds.length) return []

  const kitchens = db.collection('kitchens')
  return db.getAll(...kitchenIds.map(id => kitchens.doc(id)))
}
