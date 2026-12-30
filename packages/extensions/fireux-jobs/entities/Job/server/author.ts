// packages/extensions/fireux-jobs/entities/Job/server/author.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { toBusinessRead } from 'fireux-businesses/entities/Business/server/read'
import { toPlaceRead } from 'fireux-places/entities/Place/server/read'
import type { JobCreate } from '../shared/job.model'
import type { JobReadScope } from './scope'

export type JobAuthor = Pick<JobReadScope, 'categoryScope' | 'categories'> & {
  uid: string
  appId: string
  ecosystemId: string
}

export function checkJobAuthor(actor: JobAuthor) {
  if (!isFirestoreDocumentId(actor.uid) || !isFirestoreDocumentId(actor.appId) ||
    (actor.ecosystemId !== '' && !isFirestoreDocumentId(actor.ecosystemId))) {
    throw createError({ statusCode: 400 })
  }
}

export async function checkJobReferences(db: Firestore, transaction: Transaction, job: JobCreate) {
  const [business, place] = await transaction.getAll(
    db.collection('businesses').doc(job.business_id),
    db.collection('places').doc(job.place_id),
  )
  if (!business || !place || !toBusinessRead(business) || !toPlaceRead(place)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Job Business or Place' })
  }
}
