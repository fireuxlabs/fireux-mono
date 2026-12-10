// packages/core/fireux-core/server/utils/require-firebase-user.ts
import { getAuth } from 'firebase-admin/auth'
import { createError, getHeader, type H3Event } from 'h3'
import { getFirebaseAdminApp } from './firebase-admin'
import { isFirestoreDocumentId } from './firestore-document-id'

const invalidSignInCodes = [
  'auth/argument-error',
  'auth/invalid-id-token',
  'auth/id-token-expired',
  'auth/id-token-revoked',
  'auth/user-disabled',
  'auth/user-not-found',
]

export async function requireFirebaseUser(event: H3Event) {
  const token = /^Bearer ([^\s]+)$/i.exec(getHeader(event, 'authorization') ?? '')?.[1]
  if (!token) {
    throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })
  }

  const app = getFirebaseAdminApp(event)

  const identity = await getAuth(app).verifyIdToken(token, true).catch((error: unknown) => {
    const code = (error as { code?: string } | null)?.code
    if (typeof code === 'string' && invalidSignInCodes.includes(code)) {
      throw createError({ statusCode: 401, statusMessage: 'Invalid Firebase sign-in' })
    }
    const sdkCode = typeof code === 'string' && /^[a-z][a-z0-9-]{0,31}\/[a-z][a-z0-9-]{0,63}$/.test(code)
      ? code
      : 'unknown'
    console.error('[Firebase Auth] verifyIdToken failed', { code: sdkCode })
    throw createError({ statusCode: 503, statusMessage: 'Could not verify sign-in' })
  })

  if (!isFirestoreDocumentId(identity.uid)) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid Firebase identity' })
  }

  return { uid: identity.uid, signInProvider: identity.firebase.sign_in_provider }
}
