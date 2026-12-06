// packages/core/fireux-core/server/utils/require-firebase-user.ts
import { getAuth } from 'firebase-admin/auth'
import { createError, getHeader, type H3Event } from 'h3'
import { getFirebaseAdminApp } from './firebase-admin'
import { requireFirebaseTarget } from './firebase-access'
import { isFirestoreDocumentId } from './firestore-document-id'

export async function requireFirebaseUser(event: H3Event) {
  const token = /^Bearer ([^\s]+)$/i.exec(getHeader(event, 'authorization') ?? '')?.[1]
  if (!token) {
    throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })
  }

  const { projectId } = requireFirebaseTarget(event, true)
  const app = getFirebaseAdminApp(projectId)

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

  return { uid: identity.uid, signInProvider: identity.firebase.sign_in_provider }
}
