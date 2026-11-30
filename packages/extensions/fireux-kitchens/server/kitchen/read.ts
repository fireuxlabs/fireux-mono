import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import type { KitchenDocument } from './kitchen.model'

function toKitchenResponse(snapshot: DocumentSnapshot, uid: string) {
  const kitchen = snapshot.data() as Partial<KitchenDocument> | undefined
  if (kitchen?.owner_id !== uid || typeof kitchen.name !== 'string' || !kitchen.name.trim()) {
    return null
  }

  return {
    id: snapshot.id,
    name: kitchen.name,
    ...(typeof kitchen.description === 'string' && { description: kitchen.description }),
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
