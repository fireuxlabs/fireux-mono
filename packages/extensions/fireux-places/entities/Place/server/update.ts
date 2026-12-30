// packages/extensions/fireux-places/entities/Place/server/update.ts
import { FieldValue, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { PlaceRead, PlaceUpdate } from '../shared/place.model'
import { readPlaceDetail, toPlaceRead } from './read'

const limits = { name: 240, short_name: 120, tagline: 240, description: 10_000 }

export async function updatePlace(db: Firestore, id: string, input: PlaceUpdate): Promise<PlaceRead> {
  if (!isFirestoreDocumentId(id) || !input || typeof input !== 'object' || Array.isArray(input) || !Object.keys(input).length) {
    throw createError({ statusCode: 400 })
  }

  const changes: Record<string, string | FieldValue> = {}
  for (const [key, value] of Object.entries(input)) {
    if (!Object.hasOwn(limits, key) || typeof value !== 'string') throw createError({ statusCode: 400 })
    const text = value.trim()
    if ((key === 'name' && !text) || text.length > limits[key as keyof PlaceUpdate]) throw createError({ statusCode: 400 })
    changes[key === 'description' ? 'about' : key] = text || FieldValue.delete()
  }

  const reference = db.collection('places').doc(id)
  const snapshot = await reference.get()
  if (!toPlaceRead(snapshot)) throw createError({ statusCode: 404 })

  await reference.update(changes, { lastUpdateTime: snapshot.updateTime })
  return readPlaceDetail(db, id)
}
