// packages/extensions/fireux-businesses/entities/Enquiry/shared/enquiry.model.ts
export const enquiryStages = ['open', 'accepted', 'completed', 'declined'] as const
export type EnquiryStage = typeof enquiryStages[number]

export type Enquiry = {
  customer_id: string
  subject: string
  notes: string
  next_action: string
  follow_up_on?: string
  stage: EnquiryStage
}

export type EnquiryCreate = {
  customer_id: string
  subject: string
  notes?: string
  next_action?: string
  follow_up_on?: string
}

export type EnquiryRead = Enquiry & { id: string }
export type EnquiryUpdate = Partial<Omit<Enquiry, 'follow_up_on'>> & { follow_up_on?: string | null }

export function isActiveEnquiry(stage: EnquiryStage) {
  return stage === 'open' || stage === 'accepted'
}
