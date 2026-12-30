// packages/extensions/fireux-jobs/entities/Job/server/read.ts
import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import { toBusinessRead } from 'fireux-businesses/entities/Business/server/read'
import { toPlaceRead } from 'fireux-places/entities/Place/server/read'
import { createError } from 'h3'
import type { JobRead } from '../shared/job.model'
import { isJobDirectoryCandidate, type JobReadScope } from './scope'

type DirectoryScope = JobReadScope & { ecosystemId: string }

const fields = [
  'title', 'description', 'status', 'visibility', 'category_id', 'source_app_id', 'source_ecosystem_id',
  'business_id', 'place_id', 'contract_type', 'management_mode', 'openings_count',
]

function candidate(doc: DocumentSnapshot, scope: DirectoryScope) {
  const data = doc.data()
  if (!data || data.source_ecosystem_id !== scope.ecosystemId || !isJobDirectoryCandidate(doc.id, data, scope)) return
  const { title, description, category_id, business_id, place_id, contract_type, management_mode, openings_count } = data
  if (typeof title !== 'string' || !title.trim() || typeof description !== 'string' ||
    !isFirestoreDocumentId(business_id) || !isFirestoreDocumentId(place_id) ||
    !['temporary', 'fixed_term', 'permanent'].includes(contract_type) ||
    !['direct', 'managed'].includes(management_mode) ||
    !Number.isSafeInteger(openings_count) || openings_count < 1) return

  const job: JobRead = {
    id: doc.id, name: title, description, category_id, business_id, place_id, contract_type, management_mode, openings_count,
  }
  return { job, sourceAppId: data.source_app_id }
}

async function eligibleJobs(db: Firestore, docs: DocumentSnapshot[], scope: DirectoryScope): Promise<JobRead[]> {
  const candidates = docs.map(doc => candidate(doc, scope)).filter(row => row !== undefined)
  if (!candidates.length) return []

  function linked(collection: string, ids: string[], fieldMask: string[]) {
    const refs = Array.from(new Set(ids), id => db.collection(collection).doc(id))
    return db.getAll(...refs, { fieldMask })
  }

  const [businesses, places, apps] = await Promise.all([
    linked('businesses', candidates.map(({ job }) => job.business_id), ['name', 'description']),
    linked('places', candidates.map(({ job }) => job.place_id), ['name', 'place_type']),
    linked('apps', candidates.map(row => row.sourceAppId), ['ecosystem_id']),
  ])
  const businessIds = new Set(businesses.filter(toBusinessRead).map(doc => doc.id))
  const placeIds = new Set(places.filter(toPlaceRead).map(doc => doc.id))
  const appIds = new Set(apps.filter(doc => doc.data()?.ecosystem_id === scope.ecosystemId).map(doc => doc.id))
  return candidates
    .filter(({ job, sourceAppId }) => businessIds.has(job.business_id) && placeIds.has(job.place_id) && appIds.has(sourceAppId))
    .map(({ job }) => job)
}

export async function readJobCollection(db: Firestore, scope: DirectoryScope) {
  if (scope.categoryScope === 'allowlist' && !scope.categories.size) return []
  const jobs = db.collection('jobs').where('status', '==', 'open').where('visibility', '==', 'public')
  const query = scope.tenantAppId ? jobs.where('source_app_id', '==', scope.tenantAppId) : jobs
  const { docs } = await query.select(...fields).limit(240).get()
  return (await eligibleJobs(db, docs, scope)).slice(0, 24)
}

export async function readJobDetail(db: Firestore, id: string, scope: DirectoryScope) {
  if (scope.categoryScope === 'allowlist' && !scope.categories.size) throw createError({ statusCode: 404 })
  const docs = await db.getAll(db.collection('jobs').doc(id), { fieldMask: fields })
  const [record] = await eligibleJobs(db, docs, scope)
  if (!record) throw createError({ statusCode: 404 })
  return record
}
