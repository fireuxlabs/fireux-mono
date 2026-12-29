// projects/slap/interlaken-bike-tours/server/utils/tour-booking-runtime.ts
import { createError } from 'h3'
import { getLocalTourBookingWorkflow } from './tour-booking-local'
import { InterlakenTourBookingError } from './tour-booking'

export function getInterlakenTourBookingWorkflow() {
  if (import.meta.dev && process.env.BOOKINGS_LOCAL_TEST === 'true')
    return getLocalTourBookingWorkflow()

  // Live Business admission and Calendar are deliberately disconnected.
  throw createError({ statusCode: 503, statusMessage: 'Contact the guide to confirm availability.' })
}

export function asInterlakenBookingHttpError(error: unknown) {
  if (error instanceof InterlakenTourBookingError) {
    return createError({
      statusCode: error.statusCode,
      statusMessage: error.message,
    })
  }
  return createError({
    statusCode: 503,
    statusMessage: 'The booking service is temporarily unavailable.',
  })
}
