// packages/extensions/fireux-kitchens/entities/Kitchen/server/create.ts
import { readAppUser, requireAppUserScope } from 'fireux-core/server/app-user'
import { createError, type H3Event } from 'h3'
import { createDefaultMenus } from '../../Menu/server/create'
import type { Kitchen } from '../shared/kitchen.model'

export async function createKitchenWorkspace(event: H3Event) {
  const scope = await requireAppUserScope(event)
  const { membership } = scope
  const db = membership.firestore
  const uid = membership.id
  const kitchen = db.collection('kitchens').doc(uid)

  return db.runTransaction(async (transaction) => {
    const member = await readAppUser(scope, transaction)
    if (!member) {
      throw createError({ statusCode: 403, statusMessage: 'Misebox membership is required.' })
    }
    if (member.myWorkspaces.length) return { created: false }

    if ((await transaction.get(kitchen)).exists) {
      throw createError({ statusCode: 409, statusMessage: 'The initial Kitchen Workspace is unavailable.' })
    }

    const workspace = { type: 'kitchen', id: kitchen.id }
    const document: Kitchen = {
      name: `My Workspace ${uid.slice(0, 5)}`,
      description: '',
      visible: false,
    }
    transaction.create(kitchen, document)
    createDefaultMenus(transaction, kitchen)
    transaction.update(membership, { myWorkspaces: [workspace] })
    return { created: true }
  })
}
