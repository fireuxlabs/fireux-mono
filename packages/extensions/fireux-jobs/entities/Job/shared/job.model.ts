// packages/extensions/fireux-jobs/entities/Job/shared/job.model.ts
import type { FinancialMoney } from 'fireux-finance/runtime/models/money.model'

type FirebaseTimestamp = { seconds: number; nanoseconds: number }

export type Job = {
  title: string
  description: string
  business_id: string
  place_id: string
  category_id: string
  contract_type: 'temporary' | 'fixed_term' | 'permanent'
  management_mode: 'direct' | 'managed'
  openings_count: number
  /** Null means compensation is not publicly disclosed. */
  compensation: (FinancialMoney & { unit: 'hour' | 'shift' | 'day' }) | null
  /** Fixed-term Jobs require both dates. */
  start_at: FirebaseTimestamp | null
  end_at: FirebaseTimestamp | null
}

export type JobCreate = Job

export type JobRead = {
  id: string
  name: Job['title']
  description: string
  category_id: string
  business_id: string
  place_id: string
  contract_type: Job['contract_type']
  management_mode: Job['management_mode']
  openings_count: number
}

export type JobUpdate = Partial<Job & { status: 'open' | 'closed' }>
