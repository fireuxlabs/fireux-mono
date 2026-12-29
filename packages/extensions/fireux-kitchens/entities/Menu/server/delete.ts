// packages/extensions/fireux-kitchens/entities/Menu/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readScopedMenu } from './read'

export async function deleteMenu(kitchenRef: DocumentReference, transaction: Transaction, id: string) {
  const { snapshot: doc } = await readScopedMenu(kitchenRef, id, transaction)
  const items = doc.get('items')
  const sections = doc.get('sections') ?? []
  if (doc.get('published') !== false || !Array.isArray(items) || items.length || !Array.isArray(sections) || sections.length) {
    throw createError({ statusCode: 409, statusMessage: 'Menu is in use.' })
  }
  transaction.delete(doc.ref)
}
