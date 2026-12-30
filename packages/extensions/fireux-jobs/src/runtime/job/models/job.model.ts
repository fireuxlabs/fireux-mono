// packages/extensions/fireux-jobs/src/runtime/job/models/job.model.ts
// Concurrent edit — 2026-07-21 12:25 CEST — Neutral Jobs migration seam: add categories and managed job type.
// Concurrent edit — 2026-07-21 15:26 CEST — Misebox Nitro startup fix: resolve server-loaded core model and Firebase type imports explicitly.
// Concurrent edit — 2026-07-22 12:37 CEST — Shared Job spine alignment: make Agent authority, Place identity, scheduling, and compensation explicit.

import type { Job as AuthoredJob } from '../../../../entities/Job/shared/job.model'

type FirebaseTimestamp = { seconds: number; nanoseconds: number }

/**
 * Current entity map: docs/concepts/entities.md
 *
 * Family: Domain Root
 * Storage: one canonical root in the owning App database
 * Root path: /jobs/<jobId>
 * Authority: the Agent/User named by `owner_id`; audit stamps never grant access
 */
export const JobStorage = {
  shape: 'root',
  path: 'jobs/{jobId}',
  collection: 'jobs',
  idParam: 'jobId',
} as const

export const JOB_STATUSES = ['open', 'closed'] as const
export type JobStatus = (typeof JOB_STATUSES)[number]

/** Contract duration. Platform management is a separate axis. */
export const JOB_CONTRACT_TYPES = [
  'temporary',
  'fixed_term',
  'permanent',
] as const
export type JobContractType = (typeof JOB_CONTRACT_TYPES)[number]

/** Whether the employer or the platform manages the placement. */
export const JOB_MANAGEMENT_MODES = ['direct', 'managed'] as const
export type JobManagementMode = (typeof JOB_MANAGEMENT_MODES)[number]

export const JOB_PAY_UNITS = ['hour', 'shift', 'day'] as const
export type JobPayUnit = (typeof JOB_PAY_UNITS)[number]

export type JobCompensation = NonNullable<AuthoredJob['compensation']>

export type JobVisibility = 'app' | 'public'

export type Job = AuthoredJob & {
  id: string
  source_app_id: string
  source_ecosystem_id: string
  owner_type: 'user'
  owner_id: string
  visibility: JobVisibility

  status: JobStatus

  created: {
    at: FirebaseTimestamp
    by: string
    app_id: string
  }
  updated: {
    at: FirebaseTimestamp
    by: string
  }
}

// Runtime defaults describe a newly created private Job. Trusted writers still
// derive identity, scope, authority, visibility, lifecycle, and stamps.
export const JobModel = {
  id: '',
  source_app_id: '',
  source_ecosystem_id: '',
  owner_type: 'user',
  owner_id: '',
  visibility: 'app',
  business_id: '',
  place_id: '',
  category_id: '',
  contract_type: 'permanent',
  management_mode: 'direct',
  openings_count: 1,
  compensation: null,
  start_at: null,
  end_at: null,
  title: '',
  description: '',
  status: 'open',
  created: {
    at: {} as FirebaseTimestamp,
    by: '',
    app_id: '',
  },
  updated: {
    at: {} as FirebaseTimestamp,
    by: '',
  },
} as const satisfies Job

export const Job = JobModel

export type {
  JobCreate as JobCreateInput,
  JobUpdate as JobUpdateInput,
} from '../../../../entities/Job/shared/job.model'
