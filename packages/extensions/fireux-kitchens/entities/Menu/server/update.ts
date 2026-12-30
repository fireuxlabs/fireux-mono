// packages/extensions/fireux-kitchens/entities/Menu/server/update.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import type { MenuRead, MenuUpdate } from '../shared/menu.model'
import { kitchenMenus, projectMenu, readMenuDetail } from './read'

export async function updateMenu(kitchen: DocumentReference, id: string, input: MenuUpdate): Promise<MenuRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  await requireKitchenParent(kitchen)
  const reference = kitchenMenus(kitchen).doc(id)
  const snapshot = await reference.get()
  if (!projectMenu(id, snapshot.data())) throw createError({ statusCode: 404, statusMessage: 'Menu not found' })

  await reference.update(result.changes, { lastUpdateTime: snapshot.updateTime })
  return readMenuDetail(kitchen, id)
}
