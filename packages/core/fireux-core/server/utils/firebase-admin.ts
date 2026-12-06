// packages/core/fireux-core/server/utils/firebase-admin.ts
import { getApps, initializeApp } from 'firebase-admin/app'

export function getFirebaseAdminApp(projectId: string) {
  const name = `fireux-admin:${projectId}`
  return getApps().find(app => app.name === name) ?? initializeApp({ projectId }, name)
}
