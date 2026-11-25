import { getAuth } from 'firebase-admin/auth'
import { createError, defineEventHandler, getHeader, setResponseHeader } from 'h3'
import { readUserDetail } from '../../user/detail/read'
import { getRuntimeFirebase } from '../../utils/firebase-admin'
import { isFirestoreDocumentId } from '../../utils/firestore-document-id'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const token = /^Bearer ([^\s]+)$/i.exec(getHeader(event, 'authorization') ?? '')?.[1]
  if (!token) {
    throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })
  }

  const { app, db, emulator } = getRuntimeFirebase(event)
  const authEmulatorHost = process.env.FIREBASE_AUTH_EMULATOR_HOST
  const authEmulatorPort = Number(/^127\.0\.0\.1:(\d{1,5})$/.exec(authEmulatorHost ?? '')?.[1])
  if (emulator ? !(authEmulatorPort >= 1 && authEmulatorPort <= 65535) : authEmulatorHost !== undefined) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase Auth target does not match Firestore' })
  }

  const identity = await getAuth(app).verifyIdToken(token, true).catch((error: unknown) => {
    const code = (error as { code?: string } | null)?.code
    if (code === 'auth/argument-error' || code === 'auth/invalid-id-token' ||
      code === 'auth/id-token-expired' || code === 'auth/id-token-revoked' ||
      code === 'auth/user-disabled' || code === 'auth/user-not-found') {
      throw createError({ statusCode: 401, statusMessage: 'Invalid Firebase sign-in' })
    }
    throw createError({ statusCode: 503, statusMessage: 'Could not verify sign-in' })
  })

  if (!isFirestoreDocumentId(identity.uid)) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid Firebase identity' })
  }

  return readUserDetail(db, identity.uid)
})
