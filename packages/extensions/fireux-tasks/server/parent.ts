// packages/extensions/fireux-tasks/server/parent.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError, getRouterParam, type H3Event } from 'h3'

export function taskParent(event: H3Event, db: Firestore) {
  const { workspace: type, workspaceCollection } = useAppConfig().app
  const id = getRouterParam(event, 'id', { decode: true })
  if (type !== getRouterParam(event, 'type') || !isFirestoreDocumentId(workspaceCollection) || !isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 404 })
  }
  return { type, parent: db.collection(workspaceCollection).doc(id) }
}
