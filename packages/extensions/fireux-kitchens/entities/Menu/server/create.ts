// packages/extensions/fireux-kitchens/entities/Menu/server/create.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readKitchen } from '../../Kitchen/server/read'
import type { Menu } from './menu.model'
import { readMenuIdentity } from './validation'

export async function createMenu(kitchen: DocumentReference, uid: string, input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
    Object.keys(input).some(field => field !== 'name' && field !== 'description')) {
    throw createError({ statusCode: 400, statusMessage: 'Provide a Menu name and description.' })
  }

  const { name, description = '' } = readMenuIdentity(input as Record<string, unknown>)
  if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter a Menu name.' })

  const reference = kitchen.collection('menus').doc()
  const menu: Menu = { name, description, items: [], public_menu_enabled: false }
  await kitchen.firestore.runTransaction(async (transaction) => {
    await readKitchen(kitchen, uid, transaction)
    transaction.create(reference, menu)
  })
  return { id: reference.id, ...menu }
}
