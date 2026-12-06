// tools/ide/fixtures/core-firestore/server/api/routing-probe.get.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(async (event) => {
  if (useRuntimeConfig(event).firebase.projectId !== 'demo-fireux-foundation' ||
    process.env.FIRESTORE_EMULATOR_HOST !== '127.0.0.1:18754') {
    throw createError({ statusCode: 503, statusMessage: 'Fixture emulator required' })
  }

  const { db } = getFixtureFirestore(event)
  const record = await db.doc('routing/probe').get()
  return { value: record.get('value') }
})
