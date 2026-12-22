// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/create.ts
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { createError } from 'h3'
import { projectMenu } from '../../../../Menu/server/read'
import { assignItem } from '../../../../Menu/server/update/items'
import { readKitchenDetail } from '../../../server/read'
import { readItemInput } from './input'

export async function createItem(
  scope: WorkspaceEntityScope,
  readInput: () => Promise<unknown>,
) {
  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference } = await readKitchenDetail(scope, transaction)

    const item = reference.collection('items').doc()
    const input = await readInput()
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      throw createError({ statusCode: 400, statusMessage: 'Provide an Item.' })
    }
    const { menuId, ...details } = input as Record<string, unknown>
    const { name, description = '', category, available = true } = readItemInput(details)
    if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })
    if (!category) throw createError({ statusCode: 400, statusMessage: 'Choose an Item category.' })

    if (menuId !== undefined) {
      if (!isFirestoreDocumentId(menuId)) throw createError({ statusCode: 400, statusMessage: 'Choose a valid Menu.' })
      const menu = reference.collection('menus').doc(menuId)
      const stored = (await transaction.get(menu)).data()
      if (!stored || !projectMenu(menuId, stored)) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })
      const changes = assignItem(stored.items, item.id)
      if (!changes) throw createError({ statusCode: 409, statusMessage: 'Item already assigned.' })
      transaction.update(menu, changes)
    }

    const fields = { name, description, category, available }
    transaction.create(item, fields)
    return { id: item.id, ...fields }
  })
}
