// packages/extensions/fireux-jobs/src/runtime/job/utils/job-hiring-policy.ts
import type {
  JobApplicationAction,
  JobApplicationStatus,
} from '../models/job-application.model.ts'

export type HiringActor = 'candidate' | 'employer'

export function nextApplicationStatus(
  current: JobApplicationStatus,
  action: JobApplicationAction,
  actor: HiringActor
): JobApplicationStatus | null {
  if (
    actor === 'employer' &&
    action === 'offer' &&
    (current === 'submitted' || current === 'offered')
  ) {
    return 'offered'
  }
  if (
    actor === 'employer' &&
    action === 'reject' &&
    (current === 'submitted' || current === 'offered')
  ) {
    return 'rejected'
  }
  if (
    actor === 'candidate' &&
    action === 'withdraw' &&
    (current === 'submitted' || current === 'offered')
  ) {
    return 'withdrawn'
  }
  return null
}
