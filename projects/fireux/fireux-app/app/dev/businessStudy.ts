// projects/fireux/fireux-app/app/dev/businessStudy.ts
import type { CustomerRead } from 'fireux-businesses/entities/Customer/shared/customer.model'
import type { EnquiryRead } from 'fireux-businesses/entities/Enquiry/shared/enquiry.model'

export const customers: CustomerRead[] = [
  { id: 'mira', name: 'Mira Jones', email: 'mira@example.test', phone: '+44 7700 900123' },
  { id: 'elm', name: 'Elm Works' },
  {
    id: 'river',
    name: 'River Lane Cooperative for Letterpress and Bookbinding',
    email: 'production.and.workshops@riverlane.example.test',
    phone: '+44 7700 900456',
  },
]

export const today = '2026-09-16'
export const enquiries: EnquiryRead[] = [
  {
    id: 'window', customer_id: 'mira', subject: 'Window lettering', stage: 'open',
    notes: 'The shop opens on Saturday. Check that the new lettering clears the brass handle when the door swings open.',
    next_action: 'Confirm the glass measurements with Mira.', follow_up_on: '2026-09-14',
  },
  {
    id: 'signs', customer_id: 'river', subject: 'Wayfinding signs for the print studio and binding room', stage: 'accepted',
    notes: 'The two workshops share an entrance. Visitors need to find the right room from the courtyard, even when the main shutter is down.\nKeep the original hand-painted lettering above the arch.',
    next_action: 'Arrange a site visit with the workshop leads.',
  },
  {
    id: 'archive', customer_id: 'elm', subject: 'Archive labels', stage: 'completed',
    notes: 'The team collected the final set of numbered drawer labels.', next_action: '',
  },
]
