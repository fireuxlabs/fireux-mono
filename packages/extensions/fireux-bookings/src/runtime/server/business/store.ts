// packages/extensions/fireux-bookings/src/runtime/server/business/store.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import type { BusinessBooking } from '../../models/business-bookings'
import { isBookingDayOpen, readBookingAvailability } from '../../utils/availability'
import { BookingError } from '../booking'

// The server supplies an authorised Business. Keys must never address a nested path.
export function createBusinessBookingStore(business: DocumentReference) {
  if (business.parent.path !== 'businesses') throw new Error('Invalid booking Business.')
  const db = business.firestore
  const settings = business.collection('booking-settings').doc('availability')

  function record(collection: 'bookings' | 'booking-locks', id: string) {
    if (typeof id !== 'string' || !id || id !== id.trim() || id.includes('/') || id === '.' || id === '..' || /^__.*__$/.test(id))
      throw new Error('Invalid booking key.')
    return business.collection(collection).doc(id)
  }

  async function requireBusiness(tx: Transaction) {
    if (!(await tx.get(business)).exists)
      throw new BookingError(503, 'business_unavailable', 'Booking business is not available.')
  }

  async function availability(tx: Transaction) {
    const [policy] = await Promise.all([tx.get(settings), requireBusiness(tx)])
    return readBookingAvailability(policy.data())
  }

  async function pending(tx: Transaction, key: string, bookingId: string) {
    const reservation = record('bookings', bookingId)
    const lock = record('booking-locks', key)
    const [booking, held] = await Promise.all([tx.get(reservation), tx.get(lock), requireBusiness(tx)])
    if (booking.get('status') === 'pending' && held.get('status') === 'pending' && held.get('booking_id') === bookingId)
      return { reservation, lock }
  }

  return {
    readAvailability: () => db.runTransaction(availability),
    async isReserved(key: string) {
      return (await record('booking-locks', key).get()).exists
    },
    async reserve(key: string, booking: BusinessBooking, expectedRevision: number) {
      const lock = record('booking-locks', key)
      const { id, ...fields } = booking
      const reservation = record('bookings', id)
      if (fields.status !== 'pending') throw new Error('Expected a pending reservation.')
      await db.runTransaction(async (tx) => {
        const [existing, policy] = await Promise.all([tx.get(lock), availability(tx)])
        if (existing.exists || policy.revision !== expectedRevision || !isBookingDayOpen(policy, fields.date))
          throw new BookingError(409, 'slot_unavailable', 'Availability changed. Choose an available date and try again.')
        tx.create(reservation, fields)
        tx.create(lock, { booking_id: id, date: fields.date, status: 'pending' })
      })
    },
    async confirm(key: string, bookingId: string, eventId: string) {
      if (!eventId?.trim()) throw new Error('Calendar confirmation is missing.')
      await db.runTransaction(async (tx) => {
        const held = await pending(tx, key, bookingId)
        if (!held) throw new Error('Pending reservation could not be finalized.')
        tx.update(held.reservation, { status: 'confirmed', calendar_event_id: eventId })
        tx.update(held.lock, { status: 'confirmed' })
      })
    },
    async release(key: string, bookingId: string) {
      await db.runTransaction(async (tx) => {
        const held = await pending(tx, key, bookingId)
        if (!held) return
        tx.update(held.reservation, { status: 'failed' })
        tx.delete(held.lock)
      })
    },
  }
}
