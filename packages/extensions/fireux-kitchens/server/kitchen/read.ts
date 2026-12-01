import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import type { KitchenDocument } from './kitchen.model'

function toKitchenResponse(snapshot: DocumentSnapshot, uid: string) {
  const kitchen = snapshot.data() as Partial<KitchenDocument> | undefined
  if (kitchen?.owner_id !== uid || typeof kitchen.name !== 'string' || !kitchen.name.trim()) {
    return null
  }

  return { id: snapshot.id, name: kitchen.name, ...projectKitchenFields(kitchen) }
}

export function projectKitchenFields(kitchen: Partial<KitchenDocument>) {
  return {
    description: typeof kitchen.description === 'string' ? kitchen.description : '',
    ...(typeof kitchen.slug === 'string' && kitchen.slug.trim() && { slug: kitchen.slug }),
    ...(typeof kitchen.currency === 'string' && /^[A-Z]{3}$/.test(kitchen.currency) && { currency: kitchen.currency }),
    ...(typeof kitchen.visible === 'boolean' && { visible: kitchen.visible }),
    ...(typeof kitchen.place_id === 'string' && isFirestoreDocumentId(kitchen.place_id) && { place_id: kitchen.place_id }),
  }
}

export async function readKitchenCollection(db: Firestore, uid: string) {
  const { docs } = await db.collection('kitchens').where('owner_id', '==', uid).get()
  return docs.flatMap((snapshot) => {
    const kitchen = toKitchenResponse(snapshot, uid)
    return kitchen ? [kitchen] : []
  })
}

export async function readKitchenDetail(db: Firestore, uid: string, id: string) {
  return toKitchenResponse(await db.collection('kitchens').doc(id).get(), uid)
}
