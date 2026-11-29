import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import type { H3Event } from 'h3'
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


export async function readMiseboxKitchenIds(event: H3Event, db: Firestore, uid: string) {
  const config = useRuntimeConfig(event)
  if (config.firebase.projectId !== 'misebox-78f9c' ||
    config.firebase.databaseId !== 'misebox' ||
    config.public.fireux.appId !== 'misebox-app') return null

  const [access, membership] = await db.getAll(
    db.collection('kitchen_access').doc(uid),
    db.collection('apps').doc('misebox-app').collection('users').doc(uid),
  )
  const index = access?.data()
  const appUser = membership?.data()
  const apps = index?.apps
  if (!index || Object.keys(index).some(key => key !== 'apps' && key !== 'id') ||
    !apps || typeof apps !== 'object' || Array.isArray(apps) ||
    Object.keys(apps).length > 100 ||
    Object.keys(apps).some(key => !key || key !== key.trim() || key.includes('/') ||
      ['__proto__', 'constructor', 'prototype'].includes(key)) ||
    !Object.hasOwn(apps, 'misebox-app') ||
    !['user', 'admin', 'dev'].includes(appUser?.role)) return []

  const grant = apps['misebox-app']
  const created = appUser?.created?.at
  const bound = grant?.membership_created_at
  const ids: unknown = grant?.ids
  if (!grant || typeof grant !== 'object' || Array.isArray(grant) ||
    Object.keys(grant).some(key => key !== 'ids' && key !== 'membership_created_at') ||
    !created || !bound ||
    !Number.isSafeInteger(created.seconds) ||
    !Number.isInteger(created.nanoseconds) ||
    created.nanoseconds < 0 || created.nanoseconds >= 1_000_000_000 ||
    created.seconds !== bound.seconds || created.nanoseconds !== bound.nanoseconds ||
    !Array.isArray(ids) || ids.length > 50 || new Set(ids).size !== ids.length ||
    !ids.every(id => typeof id === 'string' && id === id.trim() && isFirestoreDocumentId(id))) return []

  return ids as string[]
}

export async function readMiseboxKitchens(db: Firestore, kitchenIds: string[]) {
  if (!kitchenIds.length) return []
  const roots = await db.getAll(...kitchenIds.map(id => db.collection('kitchens').doc(id)))
  const needsPlace = roots.filter(snapshot => {
    const data = snapshot.data()
    return data?.identity?.source === 'place' && !data.name && !data.identity.name
  })
  const places = needsPlace.length
    ? await db.getAll(...needsPlace.map(snapshot => db.collection('places').doc(snapshot.id)))
    : []
  const placeNames = new Map(places.map(snapshot => [snapshot.id, snapshot.get('name')]))
  return roots.flatMap(snapshot => {
    const data = snapshot.data()
    if (!data || (data.id !== undefined && data.id !== snapshot.id)) return []
    const name = [data.name, data.identity?.name, placeNames.get(snapshot.id)]
      .find(value => typeof value === 'string' && value.trim())
    const description = data.description
    return [{
      id: snapshot.id,
      name: typeof name === 'string' ? name.trim() : snapshot.id,
      ...(typeof description === 'string' && { description }),
    }]
  })
}
