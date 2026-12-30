// packages/extensions/fireux-jobs/entities/Job/server/update.ts
import { FieldValue, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import {
  canonicalJobRoot, jobCreateFields, normalizeJobCreateIntent, normalizeJobPatchIntent,
} from '../../../src/runtime/job/server/core/validation'
import type { JobUpdate } from '../shared/job.model'
import { checkJobAuthor, checkJobReferences, type JobAuthor } from './author'

export async function updateJob(db: Firestore, actor: JobAuthor, id: string, input: JobUpdate) {
  checkJobAuthor(actor)
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const patch = normalizeJobPatchIntent(input, actor)
  const reference = db.collection('jobs').doc(id)

  return db.runTransaction(async transaction => {
    const stored = (await transaction.get(reference)).data()
    if (stored?.source_app_id !== actor.appId || stored.source_ecosystem_id !== actor.ecosystemId ||
      stored.owner_type !== 'user' || stored.owner_id !== actor.uid || stored.visibility !== 'app') {
      throw createError({ statusCode: 404 })
    }
    const current = canonicalJobRoot(id, stored)
    const fields = normalizeJobCreateIntent(jobCreateFields({ ...current, ...patch }), actor)
    await checkJobReferences(db, transaction, fields)
    transaction.update(reference, { ...patch, updated: { by: actor.uid, at: FieldValue.serverTimestamp() } })
    return { id, ...fields, status: patch.status ?? current.status, visibility: 'app' as const }
  })
}
