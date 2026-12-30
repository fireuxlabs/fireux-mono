// packages/extensions/fireux-jobs/src/runtime/job/server/hiring/records.ts
import { createHash } from 'node:crypto'
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import { createError, setHeader, type H3Event } from 'h3'
import {
  JOB_APPLICATION_STATUSES,
  type JobApplication,
  type JobApplicationAction,
  type JobApplicationStatus,
} from '../../models/job-application.model.ts'
import type { Job } from '../../models/job.model.ts'
import { canonicalJobRoot } from '../core/validation.ts'

export const APPLICATION_LIMIT = 100
const APPLICATION_MESSAGE_LIMIT = 2_000
const applicationStatuses = new Set<string>(JOB_APPLICATION_STATUSES)

export const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}

export const text = (value: unknown): string => String(value ?? '').trim()

export function fail(statusCode: number, statusMessage: string): never {
  throw createError({ statusCode, statusMessage })
}

function exactKeys(
  value: Record<string, unknown>,
  allowed: readonly string[],
  label: string
): void {
  const allowlist = new Set(allowed)
  const unsupported = Object.keys(value).find((key) => !allowlist.has(key))
  if (unsupported) {
    fail(400, `${label} contains unsupported field ${unsupported}.`)
  }
}

export function markPrivateRead(event: H3Event): void {
  setHeader(event, 'Cache-Control', 'private, no-store')
  setHeader(event, 'Vary', 'Authorization')
}

export function membershipRef(
  db: FirebaseFirestore.Firestore,
  appId: string,
  uid: string
) {
  return db.doc(`apps/${appId}/users/${uid}`)
}

export function appRef(db: FirebaseFirestore.Firestore, appId: string) {
  return db.doc(`apps/${appId}`)
}

export function userProfileRef(
  db: FirebaseFirestore.Firestore,
  uid: string,
  kind: 'agent' | 'professional'
) {
  return db.doc(`users/${uid}/profiles/${kind}`)
}

export function isCurrentMembership(snapshot: DocumentSnapshot): boolean {
  if (!snapshot.exists) return false
  return ['user', 'admin', 'dev'].includes(text(snapshot.data()?.role))
}

export function hasProfile(snapshot: DocumentSnapshot): boolean {
  return snapshot.exists
}

export function assertAppUserSession(
  appSnapshot: DocumentSnapshot,
  membershipSnapshot: DocumentSnapshot
): void {
  if (!appSnapshot.exists) fail(503, 'The current App is unavailable.')
  if (!isCurrentMembership(membershipSnapshot)) {
    fail(403, 'Current App membership is required.')
  }
}

export function applicationDocumentId(
  jobId: string,
  candidateUid: string
): string {
  return createHash('sha256')
    .update(`${jobId}\u0000${candidateUid}`)
    .digest('hex')
}

export function stampMillis(value: unknown): number {
  const at = record(value).at as
    | { toMillis?: () => number; seconds?: number }
    | undefined
  if (at && typeof at.toMillis === 'function') return at.toMillis()
  return typeof at?.seconds === 'number' ? at.seconds * 1_000 : 0
}

export function canonicalJob(snapshot: DocumentSnapshot): Job {
  if (!snapshot.exists) fail(404, 'Job not found.')
  try {
    return canonicalJobRoot(snapshot.id, snapshot.data())
  } catch {
    return fail(503, 'The stored Job is not canonical.')
  }
}

function requiredText(
  source: Record<string, unknown>,
  key: string,
  maximum = 1_500
): string {
  const value = text(source[key])
  if (!value || value.length > maximum) {
    fail(503, `Stored ${key} is invalid.`)
  }
  return value
}

function optionalTimestamp(value: unknown) {
  if (value == null) return null
  const candidate = value as { toMillis?: () => number }
  if (typeof candidate.toMillis !== 'function') {
    fail(503, 'The stored Application timestamp is invalid.')
  }
  return value as JobApplication['offer_job_updated_at']
}

export function canonicalApplication(
  snapshot: DocumentSnapshot
): JobApplication {
  if (!snapshot.exists) fail(404, 'Application not found.')
  const source = record(snapshot.data())
  const status = text(source.status)
  if (!applicationStatuses.has(status)) {
    fail(503, 'The stored Application is not canonical.')
  }
  const message =
    typeof source.message === 'string' ? source.message.trim() : ''
  if (message.length > APPLICATION_MESSAGE_LIMIT) {
    fail(503, 'The stored Application is not canonical.')
  }
  const termsVersion =
    source.direct_employment_terms_version === null
      ? null
      : text(source.direct_employment_terms_version)
  const termsAcceptedAt =
    source.direct_employment_terms_accepted_at === null
      ? null
      : source.direct_employment_terms_accepted_at
  if (
    (termsVersion !== null && !termsVersion) ||
    (termsAcceptedAt !== null &&
      typeof (termsAcceptedAt as { toMillis?: unknown }).toMillis !==
        'function') ||
    (termsVersion === null) !== (termsAcceptedAt === null)
  ) {
    fail(503, 'The stored Application is not canonical.')
  }
  return {
    id: snapshot.id,
    source_app_id: requiredText(source, 'source_app_id'),
    source_ecosystem_id: requiredText(source, 'source_ecosystem_id', 120),
    job_id: requiredText(source, 'job_id'),
    employer_user_id: requiredText(source, 'employer_user_id'),
    candidate_user_id: requiredText(source, 'candidate_user_id'),
    business_id: requiredText(source, 'business_id'),
    place_id: requiredText(source, 'place_id'),
    message,
    status: status as JobApplicationStatus,
    offer_job_updated_at: optionalTimestamp(source.offer_job_updated_at),
    direct_employment_terms_version: termsVersion,
    direct_employment_terms_accepted_at:
      termsAcceptedAt as JobApplication['direct_employment_terms_accepted_at'],
    created: source.created as JobApplication['created'],
    updated: source.updated as JobApplication['updated'],
  }
}

export function normalizeMessage(input: unknown): string {
  const source = record(input)
  exactKeys(source, ['message'], 'Application')
  const message =
    typeof source.message === 'string' ? source.message.trim() : ''
  if (message.length > APPLICATION_MESSAGE_LIMIT) {
    fail(
      400,
      `Application message must be ${APPLICATION_MESSAGE_LIMIT} characters or less.`
    )
  }
  return message
}

export function applicationAction(input: unknown): JobApplicationAction {
  const source = record(input)
  exactKeys(source, ['action'], 'Application action')
  const action = text(source.action)
  if (action !== 'offer' && action !== 'reject' && action !== 'withdraw') {
    fail(400, 'Application action is invalid.')
  }
  return action
}
