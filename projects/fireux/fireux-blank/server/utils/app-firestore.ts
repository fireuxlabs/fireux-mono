import { getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'

export function appFirestore(event: H3Event) {
  const { appRead, public: { fireux } } = useRuntimeConfig(event)
  const { projectId, databaseId } = appRead
  const ecosystemId = fireux.ecosystemId.trim()
  const port = Number(/^127\.0\.0\.1:(\d{1,5})$/.exec(process.env.FIRESTORE_EMULATOR_HOST ?? '')?.[1])

  if (projectId !== 'demo-fireux-blank' ||
    !/^(\(default\)|[a-z][a-z0-9-]{2,62})$/.test(databaseId) ||
    !Number.isInteger(port) || port < 1 || port > 65535 ||
    !ecosystemId) {
    throw createError({ statusCode: 503, statusMessage: 'App read emulator is not configured' })
  }

  const name = 'blank-app-read'
  const app = getApps().find(app => app.name === name) ?? initializeApp({ projectId }, name)
  const db = databaseId === '(default)' ? getFirestore(app) : getFirestore(app, databaseId)
  return { db, ecosystemId }
}
