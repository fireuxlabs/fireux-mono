// packages/extensions/fireux-businesses/entities/Business/server/update.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { BusinessRead, BusinessUpdate } from '../shared/business.model'
import { readBusinessChanges } from './input'
import { readBusinessDetail, toBusinessRead } from './read'

export async function updateBusiness(db: Firestore, id: string, input: BusinessUpdate): Promise<BusinessRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const changes = readBusinessChanges(input)
  const reference = db.collection('businesses').doc(id)
  const snapshot = await reference.get()
  if (!toBusinessRead(snapshot)) throw createError({ statusCode: 404 })

  await reference.update(changes, { lastUpdateTime: snapshot.updateTime })
  return readBusinessDetail(db, id)
}
