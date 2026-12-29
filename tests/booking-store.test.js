// tests/booking-store.test.js
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { deleteApp } from 'firebase-admin/app'

test('Bike Tours allocates one date in the configured Business', async t => {
  const projectId = 'demo-fireux-bookings'
  assert.equal(process.env.GCLOUD_PROJECT, projectId)
  assert.equal(process.env.FIRESTORE_EMULATOR_HOST, '127.0.0.1:28192')
  process.env.METADATA_SERVER_DETECTION = 'none'
  const hooks = registerHooks({
    resolve(name, ctx, next) {
      return next(ctx.parentURL?.endsWith('.ts') && name.startsWith('.') && !name.endsWith('.ts')
        ? name + '.ts' : name, ctx)
    },
  })
  t.after(() => hooks.deregister())
  const { isFirestoreDocumentId } = await import('../packages/core/fireux-core/server/utils/firestore-document-id.ts')
  const { getFirebaseAdminApp, useFirestoreServer } = await import('../packages/core/fireux-core/server/utils/firebase.ts')
  const { createInterlakenTourBookingStore } = await import('../projects/slap/interlaken-bike-tours/server/utils/tour-booking-store.ts')
  const { createInterlakenTourBookingWorkflow } = await import('../projects/slap/interlaken-bike-tours/server/utils/tour-booking.ts')
  const firebase = { projectId, databaseId: 'bookings' }
  Object.assign(globalThis, { isFirestoreDocumentId, useFirestoreServer, useRuntimeConfig: () => ({ firebase }) })
  const event = {}
  const db = useFirestoreServer(event)
  const original = process.env.BOOKINGS_BUSINESS_ID
  t.after(async () => {
    if (original === undefined) delete process.env.BOOKINGS_BUSINESS_ID
    else process.env.BOOKINGS_BUSINESS_ID = original
    await db.terminate()
    await deleteApp(getFirebaseAdminApp(event))
    for (const key of ['isFirestoreDocumentId', 'useFirestoreServer', 'useRuntimeConfig']) delete globalThis[key]
  })

  delete process.env.BOOKINGS_BUSINESS_ID
  assert.throws(() => createInterlakenTourBookingStore(event), /not configured/)
  process.env.BOOKINGS_BUSINESS_ID = 'other/nested/id'
  assert.throws(() => createInterlakenTourBookingStore(event), /not configured/)
  const business = db.collection('businesses').doc(randomUUID())
  process.env.BOOKINGS_BUSINESS_ID = business.id
  const store = createInterlakenTourBookingStore(event)
  await assert.rejects(store.readAvailability(), { statusCode: 503 })
  await business.create({ name: 'Fictional Tours' })
  const date = '2099-06-13'
  const input = { tourSlug: 'giessbach-waterfalls', date, guestName: 'Test Guest', guestEmail: 'guest@example.test',
    groupSize: 2, availabilityRevision: 0 }
  const events = []
  const calendar = {
    readBusy: async () => [],
    async createEvent({ bookingReference }) {
      events.push(bookingReference)
      return { id: 'local-event' }
    },
  }
  const workflow = createInterlakenTourBookingWorkflow({ store, calendar })
  await assert.rejects(store.isDateReserved('bad/path/here'), /Invalid booking key/)
  const outcomes = await Promise.allSettled([workflow.book(input), workflow.book(input)])
  const winner = outcomes.find(x => x.status === 'fulfilled')?.value.booking
  assert.equal(outcomes.find(x => x.status === 'rejected')?.reason.statusCode, 409)
  assert.equal(winner.totalPriceChf, 518)
  assert.deepEqual(events, [winner.id])
  const bookings = business.collection('bookings')
  const locks = business.collection('booking-locks')
  assert.equal((await bookings.get()).size, 1)
  assert.equal((await bookings.doc(winner.id).get()).get('calendar_event_id'), 'local-event')
  await store.release(date, winner.id)
  assert.deepEqual((await locks.doc(date).get()).data(), { booking_id: winner.id, date, status: 'confirmed' })

  const settings = business.collection('booking-settings').doc('availability')
  const policy = await store.readAvailability()
  await settings.set({ ...policy, revision: 1 })
  const next = { ...input, date: '2099-06-14' }
  await assert.rejects(workflow.book(next), { statusCode: 409 })
  assert.equal(await store.isDateReserved(next.date), false)
  next.availabilityRevision = 1
  // Allow preflight, then fail the second check after acquiring the lock.
  let reads = 0
  calendar.readBusy = async () => {
    if (++reads === 2) throw new Error('Calendar read unavailable')
    return []
  }
  await assert.rejects(workflow.book(next))
  assert.equal(await store.isDateReserved(next.date), false)
  assert.equal((await bookings.where('status', '==', 'failed').get()).size, 1)
  calendar.readBusy = async () => []
  calendar.createEvent = async () => { throw new Error('Provider result unknown') }
  await assert.rejects(workflow.book(next))
  const pending = (await locks.doc(next.date).get()).data()
  assert.equal(pending.status, 'pending')
  await assert.rejects(store.confirm(date, pending.booking_id, 'wrong-lock'))
  await store.release(date, pending.booking_id)
  assert.equal((await bookings.doc(pending.booking_id).get()).get('status'), 'pending')
  assert.equal(await store.isDateReserved(next.date), true)
  process.env.BOOKINGS_BUSINESS_ID = randomUUID()
  const other = createInterlakenTourBookingStore(event)
  await db.collection('businesses').doc(process.env.BOOKINGS_BUSINESS_ID).create({ name: 'Second Tours' })
  assert.equal(await other.isDateReserved(date), false)
})
