// packages/extensions/fireux-jobs/entities/Job/server/create.ts
import { FieldValue, type Firestore } from 'firebase-admin/firestore'
import { normalizeJobCreateIntent } from '../../../src/runtime/job/server/core/validation'
import type { JobCreate } from '../shared/job.model'
import { checkJobAuthor, checkJobReferences, type JobAuthor } from './author'

export async function createJob(db: Firestore, actor: JobAuthor, input: JobCreate) {
  checkJobAuthor(actor)
  const fields = normalizeJobCreateIntent(input, actor)
  const reference = db.collection('jobs').doc()
  const job = { ...fields, status: 'open' as const, visibility: 'app' as const }

  await db.runTransaction(async transaction => {
    await checkJobReferences(db, transaction, fields)
    const stamp = { by: actor.uid, at: FieldValue.serverTimestamp() }
    transaction.create(reference, {
      ...job, source_app_id: actor.appId, source_ecosystem_id: actor.ecosystemId,
      owner_type: 'user', owner_id: actor.uid, created: { ...stamp, app_id: actor.appId }, updated: stamp,
    })
  })
  return { id: reference.id, ...job }
}
