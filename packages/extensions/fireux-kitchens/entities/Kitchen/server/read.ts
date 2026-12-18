// packages/extensions/fireux-kitchens/entities/Kitchen/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { createError } from 'h3'
import type { Kitchen } from '../shared/kitchen.model'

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

  const logo = typeof kitchen.logo_image === 'string' ? URL.parse(kitchen.logo_image) : null
  const logoImage = logo?.protocol === 'https:' && logo.host === 'firebasestorage.googleapis.com'
    && !logo.username && !logo.password ? logo.href : undefined
  return {
    id: snapshot.id,
    name: kitchen.name,
    description: kitchen.description,
    ...(logoImage && { logo_image: logoImage }),
    ...(isCurrency(kitchen.currency) && { currency: kitchen.currency }),
    visible: kitchen.visible === true,
  }
}

export async function readKitchenCollection(db: Firestore, uid: string) {
  const ids = await readKitchenIds(db, uid)
  if (!ids.length) return []

  const kitchens = db.collection('kitchens')
  return db.getAll(...ids.map(id => kitchens.doc(id)))
}
