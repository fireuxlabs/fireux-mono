// packages/core/fireux-core/server/utils/firebase-read.ts
import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import { createError, getRequestHeaders, getRequestProtocol, setResponseHeaders, type H3Event } from 'h3'
import { isFirestoreDocumentId } from '../../shared/utils/firestore-document-id'
import { useFirestoreServer } from './firebase'

export function useFirestoreRead(event: H3Event, scope?: 'app-user') {
  const appUsersOnly = scope === 'app-user'
  const { firebase, firebaseRead, public: { fireux } } = useRuntimeConfig(event)
  const appId = fireux?.appId
  const target = `${appId}/${firebase?.projectId}/${firebase?.databaseId}`
  const { host, origin } = getRequestHeaders(event)
  const requestOrigin = `${getRequestProtocol(event, { xForwardedProto: false })}://${host}`

  if (!appId || !firebase?.projectId || !firebase.databaseId || (appUsersOnly && !isFirestoreDocumentId(appId)) ||
    firebaseRead?.target !== (appUsersOnly ? `${target}/apps/${appId}/users` : target) ||
    !host || !Array.isArray(firebaseRead.origins) || !firebaseRead.origins.includes(requestOrigin) ||
    (origin && origin !== requestOrigin)) throw createError({ statusCode: 404 })

  setResponseHeaders(event, { 'Cache-Control': 'private, no-store', 'Cross-Origin-Resource-Policy': 'same-origin' })
  return { appId, db: useFirestoreServer(event) }
}

export function createEntityReader<T extends { id: string }>(
  collection: string,
  fields: readonly string[],
  map: (doc: DocumentSnapshot) => T | undefined,
) {
  return {
    async readCollection(db: Firestore): Promise<T[]> {
      const { docs } = await db.collection(collection).select(...fields).get()
      return docs.map(map).filter((record): record is T => isFirestoreDocumentId(record?.id))
    },

    async readDetail(db: Firestore, id: string): Promise<T> {
      const reference = db.collection(collection).doc(id)
      const [doc] = await db.getAll(reference, { fieldMask: [...fields] })
      const record = doc && map(doc)
      if (record === undefined) throw createError({ statusCode: 404 })
      return record
    },
  }
}
