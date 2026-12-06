import { DocumentReference } from 'firebase-admin/firestore'
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { isMiseboxKitchenInspection, readMiseboxKitchenIds } from '../../kitchen/misebox-inspection'
import { getDesignatedKitchenId } from '../../kitchen/read-scope'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!import.meta.dev || !isMiseboxKitchenInspection(event)) {
    throw createError({ statusCode: 404 })
  }

  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }

  const designatedId = getDesignatedKitchenId(event)
  const grantedIds = await readMiseboxKitchenIds(event, db, uid) ?? []
  const ids = designatedId === null ? grantedIds : grantedIds.filter(id => id === designatedId)
  const snapshots = ids.length ? await db.getAll(...ids.map(id => db.collection('kitchens').doc(id))) : []
  const documents = snapshots.flatMap((snapshot) => {
    const data = snapshot.data()
    return data ? [{ documentId: snapshot.id, data }] : []
  })

  // Encode Firestore references as paths so the SDK client never enters the JSON.
  return { json: JSON.stringify(documents, (_, value) => value instanceof DocumentReference ? value.path : value, 2) }
})
