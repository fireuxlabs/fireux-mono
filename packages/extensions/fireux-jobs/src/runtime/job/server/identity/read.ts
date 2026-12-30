// packages/extensions/fireux-jobs/src/runtime/job/server/identity/read.ts
import { isJobDirectoryCandidate, jobReadScope, type JobReadScope } from '../../../../../entities/Job/server/scope'
import type { DocumentSnapshot } from 'firebase-admin/firestore'
// Concurrent edit — 2026-07-21 13:09 CEST — Job reads: enforce source App and category scope.
// Concurrent edit — 2026-07-22 12:37 CEST — Shared Job spine alignment: exact-validate Jobs and join bounded Business/Place display truth.
// Concurrent edit — 2026-07-22 12:56 CEST — Job category scope: project every valid neutral category for explicit all-category Apps.
// Concurrent edit — 2026-07-22 13:06 CEST — Job category scope hardening: fail closed when runtime role or tenant identity is invalid.
import { useRuntimeConfig } from '#imports'
import { createError, type H3Event } from 'h3'
import { getRuntimeFirestore } from 'fireux-core/runtime/server/utils/getRuntimeFirestore'
import { requireFirestoreDocumentId } from 'fireux-core/runtime/server/utils/ids/path'
import { BusinessStorage } from 'fireux-businesses/entities/Business/shared/business.entity'
import { normalizeBusiness } from 'fireux-businesses/entities/Business/shared/normalize-business'
import { normalizePlace } from 'fireux-places/runtime/place/utils/normalize-place'
import type {
  JobDetailResponse,
  JobDirectoryEntry,
} from '../../models/job-collection.model.ts'
import type { Job } from '../../models/job.model.ts'
import { canonicalJobRoot } from '../core/validation.ts'
import { projectSourceAppDoorway } from '../core/source-app-doorway.ts'

const text = (value: unknown, maxLength: number) =>
  typeof value === 'string' && value.trim().length <= maxLength
    ? value.trim()
    : ''

export type JobLinkedRoots = {
  business: Record<string, unknown>
  place: Record<string, unknown>
  sourceApp: Record<string, unknown>
}

export function readJobReadScope(event: H3Event): JobReadScope {
  const runtime = useRuntimeConfig(event)
  const fireux = (runtime.public?.fireux ?? {}) as Record<string, unknown>
  const jobs = (fireux.jobs ?? {}) as Record<string, unknown>
  const role = text(fireux.role, 40)
  const appId = text(fireux.id, 1_500)
  return jobReadScope(role, appId, jobs)
}

function projectApplicationDoorway(
  jobId: string,
  sourceAppId: string,
  scope: JobReadScope,
  sourceApp: Record<string, unknown>
) {
  if (scope.tenantAppId === sourceAppId) return null
  return projectSourceAppDoorway(jobId, sourceApp)
}

function timestampIso(value: Job['start_at']): string | null {
  if (!value) return null
  const stamp = value as unknown as {
    toDate?: () => Date
    seconds?: number
    nanoseconds?: number
    _seconds?: number
    _nanoseconds?: number
  }
  if (typeof stamp.toDate === 'function') {
    const date = stamp.toDate()
    if (Number.isFinite(date.getTime())) return date.toISOString()
  }
  const seconds = stamp.seconds ?? stamp._seconds
  const nanoseconds = stamp.nanoseconds ?? stamp._nanoseconds ?? 0
  if (
    typeof seconds !== 'number' ||
    !Number.isInteger(seconds) ||
    typeof nanoseconds !== 'number' ||
    !Number.isInteger(nanoseconds)
  ) {
    throw new Error('Canonical Job schedule contains an invalid timestamp.')
  }
  return new Date(
    seconds * 1_000 + Math.floor(nanoseconds / 1_000_000)
  ).toISOString()
}

export function projectJobDirectoryEntry(
  id: string,
  data: Record<string, unknown>,
  scope: JobReadScope,
  linked: JobLinkedRoots
): JobDirectoryEntry | null {
  if (!isJobDirectoryCandidate(id, data, scope)) return null

  const job = canonicalJobRoot(id, data)
  const applicationDoorway = projectApplicationDoorway(
    job.id,
    job.source_app_id,
    scope,
    linked.sourceApp
  )
  const business = normalizeBusiness(job.business_id, linked.business)
  const place = normalizePlace(job.place_id, linked.place)
  if (!business || !place) {
    throw new Error(
      'Canonical Job has an invalid Business or Place relationship.'
    )
  }

  return {
    id: job.id,
    category_id: job.category_id,
    business_id: job.business_id,
    place_id: job.place_id,
    visibility: 'public',
    status: 'open',
    business: {
      name: business.name,
    },
    place: {
      name: place.name,
      ...(place.short_name ? { short_name: place.short_name } : {}),
      ...(place.short_address ? { short_address: place.short_address } : {}),
      ...(place.image_url ? { image_url: place.image_url } : {}),
    },
    contract_type: job.contract_type,
    management_mode: job.management_mode,
    openings_count: job.openings_count,
    compensation: job.compensation,
    start_at: timestampIso(job.start_at),
    end_at: timestampIso(job.end_at),
    title: job.title,
    description: job.description,
    ...(applicationDoorway ? { application_doorway: applicationDoorway } : {}),
  }
}

export async function readJobDetail(
  event: H3Event,
  idValue: unknown
): Promise<JobDetailResponse> {
  const id = requireFirestoreDocumentId(idValue, 'Job id')
  const scope = readJobReadScope(event)
  if (scope.categoryScope === 'allowlist' && !scope.categories.size) {
    throw createError({ statusCode: 404, statusMessage: 'Job not found' })
  }

  const db = getRuntimeFirestore()
  const snapshot = await db
    .collection('jobs')
    .doc(id)
    .get()
    .catch(() => {
      throw createError({
        statusCode: 503,
        statusMessage: 'Job could not be read.',
      })
    })
  if (!snapshot.exists) {
    throw createError({ statusCode: 404, statusMessage: 'Job not found' })
  }

  const data = snapshot.data() || {}
  if (!isJobDirectoryCandidate(snapshot.id, data, scope)) {
    throw createError({ statusCode: 404, statusMessage: 'Job not found' })
  }

  let job: Job
  try {
    job = canonicalJobRoot(snapshot.id, data)
  } catch {
    throw createError({
      statusCode: 503,
      statusMessage: 'The published Job is not canonical.',
    })
  }

  const [businessSnapshot, placeSnapshot, sourceApp] =
    (await db
      .getAll(
        db.collection(BusinessStorage.collection).doc(job.business_id),
        db.collection('places').doc(job.place_id),
        db.collection('apps').doc(job.source_app_id)
      )
      .catch(() => {
        throw createError({
          statusCode: 503,
          statusMessage: 'Job relationships could not be read.',
        })
      })) as [
      DocumentSnapshot,
      DocumentSnapshot,
      DocumentSnapshot,
    ]

  if (
    !businessSnapshot.exists ||
    !placeSnapshot.exists ||
    !sourceApp.exists
  ) {
    throw createError({
      statusCode: 503,
      statusMessage: 'The published Job has unavailable relationships.',
    })
  }

  const business = normalizeBusiness(
    businessSnapshot.id,
    businessSnapshot.data()
  )
  const place = normalizePlace(placeSnapshot.id, placeSnapshot.data() || {})
  if (!business || !place) {
    throw createError({
      statusCode: 503,
      statusMessage: 'The published Job has invalid relationships.',
    })
  }

  const applicationDoorway = projectApplicationDoorway(
    job.id,
    job.source_app_id,
    scope,
    sourceApp.data() || {}
  )

  return {
    job,
    business,
    place,
    ...(applicationDoorway ? { applicationDoorway } : {}),
  }
}
