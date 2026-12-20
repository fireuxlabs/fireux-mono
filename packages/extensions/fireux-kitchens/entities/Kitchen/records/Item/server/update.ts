// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/update.ts
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { createError } from 'h3'
import { readKitchenDetail } from '../../../server/read'
import { readItemInput } from './input'
import { projectItem } from './read'

export async function updateItem(
  scope: WorkspaceEntityScope,
  readInput: () => Promise<{ id: string; input: unknown }>,
) {
  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference } = await readKitchenDetail(scope, transaction)

    const { id, input } = await readInput()
    const changes = readItemInput(input)
    const item = reference.collection('items').doc(id)
    const stored = (await transaction.get(item)).data()
    if (!stored) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
    if (stored.kitchen_id != null && stored.kitchen_id !== reference.id) {
      throw createError({ statusCode: 409, statusMessage: 'The stored Item belongs to another Kitchen.' })
    }

    const updated = projectItem(id, { ...stored, ...changes })
    if (!updated) throw createError({ statusCode: 409, statusMessage: 'Check the Item name and description.' })
    transaction.update(item, changes)
    return updated
  })
}
