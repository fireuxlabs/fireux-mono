// packages/extensions/fireux-jobs/entities/Job/shared/job.model.ts
export type Job = {
  name: string
  description: string
  category_id: string
  business_id: string
  place_id: string
  contract_type: 'temporary' | 'fixed_term' | 'permanent'
  management_mode: 'direct' | 'managed'
  openings_count: number
}

export type JobRead = Job & {
  id: string
}
