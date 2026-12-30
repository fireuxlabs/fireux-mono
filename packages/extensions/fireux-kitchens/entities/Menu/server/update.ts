// packages/extensions/fireux-kitchens/entities/Menu/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import type { MenuRead, MenuUpdate } from '../shared/menu.model'
import { kitchenMenus, projectMenu } from './read'

export async function updateMenu(kitchen: DocumentReference, transaction: Transaction, id: string, input: MenuUpdate): Promise<MenuRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  await requireKitchenParent(kitchen, transaction)
  const reference = kitchenMenus(kitchen).doc(id)
  const snapshot = await transaction.get(reference)
  const menu = projectMenu(id, snapshot.data())
  if (!menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found' })

  transaction.update(reference, result.changes, { lastUpdateTime: snapshot.updateTime })
  const { items, sections, ...header } = menu
  return { ...header, ...result.changes, itemCount: items.length, sectionCount: sections?.length ?? 0 }
}
