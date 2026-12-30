// packages/extensions/fireux-jobs/src/runtime/job/server/hiring/application.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import type { H3Event } from 'h3'
import { requireFirebaseBearerUser } from 'fireux-core/runtime/server/utils/auth/bearer'
import {
  getRuntimeFirestore,
  getRuntimeIdentityFirestore,
} from 'fireux-core/runtime/server/utils/getRuntimeFirestore'
import { requireFirestoreDocumentId } from 'fireux-core/runtime/server/utils/ids/path'
import { serverAuditStamp } from 'fireux-core/runtime/server/utils/records/stamps'
import { JobApplicationStorage } from '../../models/job-application.model.ts'
import type { JobApplicationResponse } from '../../models/job-hiring.model.ts'
import { JobStorage } from '../../models/job.model.ts'
import { ProfessionalStorage } from '../../../user/utils/profiles/Professional/professional.ts'
import { nextApplicationStatus } from '../../utils/job-hiring-policy.ts'
import { readJobServerScope } from '../core/runtime.ts'
import {
  applicationAction,
  applicationDocumentId,
  appRef,
  assertAppUserSession,
  canonicalApplication,
  canonicalJob,
  fail,
  hasProfile,
  membershipRef,
  normalizeMessage,
  userProfileRef,
} from './records.ts'
import { viewResponse } from './views.ts'

export async function createJobApplication(
  event: H3Event,
  rawJobId: unknown,
  input: unknown
): Promise<JobApplicationResponse> {
  const { uid } = await requireFirebaseBearerUser(event)
  const scope = readJobServerScope(event)
  if (!scope.profiles.has('professional')) {
    fail(403, 'Professional profiles are not enabled for this App.')
  }
  const jobId = requireFirestoreDocumentId(rawJobId, 'Job id')
  const message = normalizeMessage(input)
  const db = getRuntimeFirestore(scope.databaseId)
  const identityDb = getRuntimeIdentityFirestore(scope.identityDatabaseId)
  const rootProfessional = await identityDb
    .doc(`users/${uid}/profiles/${ProfessionalStorage.document}`)
    .get()
  if (!rootProfessional.exists) {
    fail(403, 'Complete your Professional profile before applying.')
  }
  const id = applicationDocumentId(jobId, uid)
  const applicationRef = db.collection(JobApplicationStorage.collection).doc(id)
  const jobRef = db.collection(JobStorage.collection).doc(jobId)
  const currentAppRef = appRef(db, scope.appId)
  const currentMembershipRef = membershipRef(db, scope.appId, uid)

  await db.runTransaction(async (transaction) => {
    const [appSnapshot, membershipSnapshot, jobSnapshot, existingApplication] =
      (await transaction.getAll(
        currentAppRef,
        currentMembershipRef,
        jobRef,
        applicationRef
      )) as [
        DocumentSnapshot,
        DocumentSnapshot,
        DocumentSnapshot,
        DocumentSnapshot,
      ]
    assertAppUserSession(appSnapshot, membershipSnapshot)
    if (existingApplication.exists) {
      fail(409, 'You have already applied for this job.')
    }
    const job = canonicalJob(jobSnapshot)
    if (
      job.source_app_id !== scope.appId ||
      job.visibility !== 'public' ||
      job.status !== 'open'
    ) {
      fail(404, 'Job not found.')
    }
    if (job.owner_id === uid) fail(400, 'You cannot apply to your own job.')
    transaction.create(applicationRef, {
      source_app_id: scope.appId,
      source_ecosystem_id: scope.ecosystemId,
      job_id: job.id,
      employer_user_id: job.owner_id,
      candidate_user_id: uid,
      business_id: job.business_id,
      place_id: job.place_id,
      message,
      status: 'submitted',
      offer_job_updated_at: null,
      direct_employment_terms_version: null,
      direct_employment_terms_accepted_at: null,
      created: serverAuditStamp({ by: uid, appId: scope.appId }),
      updated: serverAuditStamp({ by: uid }),
    })
  })
  return viewResponse(
    scope,
    canonicalApplication(await applicationRef.get()),
    false
  )
}

export async function mutateJobApplication(
  event: H3Event,
  rawApplicationId: unknown,
  input: unknown
): Promise<JobApplicationResponse> {
  const { uid } = await requireFirebaseBearerUser(event)
  const scope = readJobServerScope(event)
  const applicationId = requireFirestoreDocumentId(
    rawApplicationId,
    'Application id'
  )
  const action = applicationAction(input)
  const db = getRuntimeFirestore(scope.databaseId)
  if (action === 'offer' || action === 'reject') {
    const identityDb = getRuntimeIdentityFirestore(scope.identityDatabaseId)
    const agentProfile = await userProfileRef(identityDb, uid, 'agent').get()
    if (!hasProfile(agentProfile)) {
      fail(403, 'An active Agent profile is required.')
    }
  }
  const applicationRef = db
    .collection(JobApplicationStorage.collection)
    .doc(applicationId)

  await db.runTransaction(async (transaction) => {
    const applicationSnapshot = await transaction.get(applicationRef)
    const application = canonicalApplication(applicationSnapshot)
    if (application.source_app_id !== scope.appId) {
      fail(404, 'Application not found.')
    }
    const isEmployer = application.employer_user_id === uid
    const isCandidate = application.candidate_user_id === uid
    if (!isEmployer && !isCandidate) fail(404, 'Application not found.')

    if (action === 'offer' || action === 'reject') {
      if (!isEmployer) fail(403, 'Only the employer can perform this action.')
      const jobRef = db
        .collection(JobStorage.collection)
        .doc(application.job_id)
      const [appSnapshot, membershipSnapshot, jobSnapshot] =
        (await transaction.getAll(
          appRef(db, scope.appId),
          membershipRef(db, scope.appId, uid),
          jobRef
        )) as [DocumentSnapshot, DocumentSnapshot, DocumentSnapshot]
      assertAppUserSession(appSnapshot, membershipSnapshot)
      const nextStatus = nextApplicationStatus(
        application.status,
        action,
        'employer'
      )
      if (!nextStatus) {
        fail(409, 'This Application can no longer be changed that way.')
      }
      const job = canonicalJob(jobSnapshot)
      if (
        job.source_app_id !== scope.appId ||
        job.owner_id !== uid ||
        job.business_id !== application.business_id ||
        job.place_id !== application.place_id
      ) {
        fail(409, 'The Job no longer matches this Application.')
      }
      transaction.update(applicationRef, {
        status: nextStatus,
        ...(action === 'offer'
          ? { offer_job_updated_at: job.updated.at }
          : {}),
        updated: serverAuditStamp({ by: uid }),
      })
      return
    }

    if (action === 'withdraw') {
      if (!isCandidate) fail(403, 'Only the candidate can withdraw.')
      const nextStatus = nextApplicationStatus(
        application.status,
        action,
        'candidate'
      )
      if (!nextStatus) {
        fail(409, 'This Application can no longer be withdrawn.')
      }
      transaction.update(applicationRef, {
        status: nextStatus,
        updated: serverAuditStamp({ by: uid }),
      })
      return
    }
  })
  return viewResponse(
    scope,
    canonicalApplication(await applicationRef.get()),
    false
  )
}
