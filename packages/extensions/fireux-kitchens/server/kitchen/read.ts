// packages/extensions/fireux-kitchens/server/kitchen/read.ts
import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import type { KitchenDocument } from './kitchen.model'
import { kitchenAuthority, readKitchenAccess } from './access'

type KitchenAccess = Awaited<ReturnType<typeof readKitchenAccess>>

export function projectKitchen(snapshot: DocumentSnapshot) {
  const kitchen = snapshot.data() as Partial<KitchenDocument> | undefined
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

export async function readKitchenCollection(db: Firestore, access: KitchenAccess, designatedId: string | null) {
  if (!access.active) return []
  const kitchens = db.collection('kitchens')
  const granted = designatedId ? [designatedId] : access.grantedIds
  const [byId, ...assigned] = await Promise.all([
    granted.length ? db.getAll(...granted.map(id => kitchens.doc(id))) : [],
    ...(designatedId ? [] : [
      kitchens.where('owner_id', '==', access.uid).get(),
      kitchens.where('manager_id', '==', access.uid).get(),
      kitchens.where('operator_ids', 'array-contains', access.uid).get(),
    ]),
  ])
  const snapshots = new Map([...assigned.flatMap(result => result.docs), ...byId].map(doc => [doc.id, doc]))
  return [...snapshots.values()].flatMap(snapshot => {
    const data = snapshot.data()
    const kitchen = data && kitchenAuthority(snapshot.id, data, access).read ? projectKitchen(snapshot) : null
    return kitchen ? [kitchen] : []
  })
}
