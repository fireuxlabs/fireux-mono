// packages/core/fireux-core/server/utils/firebase.ts
import { getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'
import { createError, getHeader, type H3Event } from 'h3'
import { isFirestoreDocumentId } from '../../shared/utils/firestore-document-id'

export function getFirebaseAdminApp(event: H3Event) {
  const projectId = useRuntimeConfig(event).firebase?.projectId
  if (typeof projectId !== 'string' || !/^[^\s/\\?#]+$/.test(projectId)) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase project is not configured' })
  }

  const name = `fireux-admin:${projectId}`
  return getApps().find(app => app.name === name) ?? initializeApp({ projectId }, name)
}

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

export function useFirestoreServer(event: H3Event) {
  const databaseId = useRuntimeConfig(event).firebase?.databaseId
  if (typeof databaseId !== 'string' || !/^[^\s/\\?#]+$/.test(databaseId)) {
    throw createError({ statusCode: 503, statusMessage: 'Firestore database is not configured' })
  }
  return getFirestore(getFirebaseAdminApp(event), databaseId)
}
