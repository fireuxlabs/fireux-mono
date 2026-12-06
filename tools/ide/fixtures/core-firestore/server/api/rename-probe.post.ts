import { getAuth } from 'firebase-admin/auth'
import { createError, defineEventHandler, getHeader } from 'h3'

export default defineEventHandler(async (event) => {
  const { projectId, databaseId } = useRuntimeConfig(event).firebase
  if (projectId !== 'demo-fireux-foundation' || databaseId !== 'foundation' ||
    process.env.FIRESTORE_EMULATOR_HOST !== '127.0.0.1:18754' ||
    process.env.FIREBASE_AUTH_EMULATOR_HOST !== '127.0.0.1:19098') {
    throw createError({ statusCode: 503, statusMessage: 'Fixture emulators required' })
  }

  const { app, db } = getFixtureFirestore(event)
  const token = /^Bearer ([^\s]+)$/i.exec(getHeader(event, 'authorization') ?? '')?.[1]
  if (!token) throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })
  const { uid } = await getAuth(app).verifyIdToken(token, true)
  const privateProbe = db.collection('server-probes').doc()
  try {
    await privateProbe.create({ value: 'created' })
    if ((await privateProbe.get()).get('value') !== 'created') throw new Error('Admin create/read failed')
    await privateProbe.update({ value: 'updated' })
    if ((await privateProbe.get()).get('value') !== 'updated') throw new Error('Admin update failed')
  } finally {
    await privateProbe.delete()
  }
  if ((await privateProbe.get()).exists) throw new Error('Admin delete failed')

  await db.doc(`accounts/${uid}/records/probe`).update({ value: 'updated by Nitro' })
  return { uid }
})
