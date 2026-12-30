// packages/extensions/fireux-kitchens/entities/Menu/server/create.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import type { MenuCreate, MenuRead } from '../shared/menu.model'
import { menuTheme } from '../shared/theme'
import { kitchenMenus } from './read'

export async function createMenu(kitchen: DocumentReference, transaction: Transaction, input: MenuCreate): Promise<MenuRead> {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Menu name and description.' })
  }

  await requireKitchenParent(kitchen, transaction)
  const fields = { name: result.changes.name, description: result.changes.description ?? '', published: false, theme: menuTheme() }
  const reference = kitchenMenus(kitchen).doc()
  transaction.create(reference, { ...fields, items: [], sections: [] })
  return { id: reference.id, ...fields, itemCount: 0, sectionCount: 0 }
}
