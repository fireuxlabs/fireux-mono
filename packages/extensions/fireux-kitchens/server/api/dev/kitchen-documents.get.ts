import { DocumentReference } from 'firebase-admin/firestore'
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { requireKitchenAccount } from '../../../entities/Kitchen/server/require-read'
import { getDesignatedKitchenId } from '../../../entities/Kitchen/server/read-scope'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const firebase = useRuntimeConfig(event).firebase
  if (!import.meta.dev || firebase?.projectId !== 'misebox-78f9c' || firebase.databaseId !== 'misebox') {
    throw createError({ statusCode: 404 })
  }

  const { db, access } = await requireKitchenAccount(event)
  const designatedId = getDesignatedKitchenId(event)
  const grantedIds = access.grantedIds
  const ids = designatedId === null ? grantedIds : grantedIds.filter(id => id === designatedId)
  const snapshots = ids.length ? await db.getAll(...ids.map(id => db.collection('kitchens').doc(id))) : []
  const documents = snapshots.flatMap((snapshot) => {
    const data = snapshot.data()
    return data ? [{ documentId: snapshot.id, data }] : []
  })

  // Encode Firestore references as paths so the SDK client never enters the JSON.
  return { json: JSON.stringify(documents, (_, value) => value instanceof DocumentReference ? value.path : value, 2) }
})
