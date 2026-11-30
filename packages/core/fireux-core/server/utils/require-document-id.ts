import { createError, getRouterParam, type H3Event } from 'h3'
import { isFirestoreDocumentId } from './firestore-document-id'

export function requireDocumentId(event: H3Event, statusMessage: string, param = 'id') {
  let id = ''
  try {
    id = decodeURIComponent(getRouterParam(event, param) ?? '')
  } catch {
    throw createError({ statusCode: 400, statusMessage })
  }
  if (id !== id.trim() || !isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage })
  }
  return id
}
