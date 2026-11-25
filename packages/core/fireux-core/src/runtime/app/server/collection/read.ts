import { FieldPath, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { isFirestoreDocumentId } from '../../../utils/firestore-document-id'
import { readAppDocument } from '../../utils/readApp'

export async function readAppCollection(
  db: Firestore,
  ecosystemId: string,
  input: { limit?: unknown; cursor?: unknown },
) {
  const limit = typeof input.limit === 'string' && /^[0-9]+$/.test(input.limit)
    ? Number(input.limit)
    : input.limit === undefined ? 24 : NaN
  const cursor = input.cursor
  if (!Number.isInteger(limit) || limit < 1 || limit > 100 ||
    (cursor !== undefined && (typeof cursor !== 'string' || !isFirestoreDocumentId(cursor)))) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid App page request' })
  }

  const query = db.collection('apps')
    .where('ecosystem_id', '==', ecosystemId)
    .where('status', '==', 'active')
    .orderBy(FieldPath.documentId())
    .limit(limit + 1)
  const snapshot = await (cursor === undefined ? query : query.startAfter(cursor)).get()
  const items = snapshot.docs.slice(0, limit).map(document => {
    const app = readAppDocument(document.data(), document.id)
    if (!app) throw createError({ statusCode: 409, statusMessage: 'Invalid stored App' })
    return app
  })

  return {
    ok: true as const,
    items,
    nextCursor: snapshot.size > limit ? items.at(-1)!.id : null,
  }
}
