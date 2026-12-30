// packages/extensions/fireux-jobs/entities/Job/server/read.ts
import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { JobRead } from '../shared/job.model'
import { isJobDirectoryCandidate, type JobReadScope } from './scope'

const fields = [
  'title', 'description', 'status', 'visibility', 'category_id', 'source_app_id',
  'business_id', 'place_id', 'contract_type', 'management_mode', 'openings_count',
]

function toJobRead(doc: DocumentSnapshot, scope: JobReadScope): JobRead | undefined {
  const data = doc.data()
  if (!data || !isJobDirectoryCandidate(doc.id, data, scope)) return
  const { title, description, category_id, business_id, place_id, contract_type, management_mode, openings_count } = data
  if (typeof title !== 'string' || !title.trim() || typeof description !== 'string' ||
    !isFirestoreDocumentId(business_id) || !isFirestoreDocumentId(place_id) ||
    !['temporary', 'fixed_term', 'permanent'].includes(contract_type) ||
    !['direct', 'managed'].includes(management_mode) ||
    !Number.isSafeInteger(openings_count) || openings_count < 1) return

  return { id: doc.id, name: title, description, category_id, business_id, place_id, contract_type, management_mode, openings_count }
}

export async function readJobCollection(db: Firestore, scope: JobReadScope) {
  if (scope.categoryScope === 'allowlist' && !scope.categories.size) return []
  const jobs = db.collection('jobs').where('status', '==', 'open').where('visibility', '==', 'public')
  const query = scope.tenantAppId ? jobs.where('source_app_id', '==', scope.tenantAppId) : jobs
  const { docs } = await query.select(...fields).limit(240).get()
  return docs.map(doc => toJobRead(doc, scope)).filter(record => record !== undefined).slice(0, 24)
}

export async function readJobDetail(db: Firestore, id: string, scope: JobReadScope) {
  const [doc] = await db.getAll(db.collection('jobs').doc(id), { fieldMask: fields })
  const record = doc && toJobRead(doc, scope)
  if (!record) throw createError({ statusCode: 404 })
  return record
}
