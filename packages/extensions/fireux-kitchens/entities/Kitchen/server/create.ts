// packages/extensions/fireux-kitchens/entities/Kitchen/server/create.ts
import { requireActiveApp } from 'fireux-core/server/app'
import { readAppUser } from 'fireux-core/server/app-user'
import { readWorkspaceRefs } from 'fireux-workspace/server/read'
import { createError, type H3Event } from 'h3'
import { createDefaultMenus } from '../../Menu/server/create'
import type { Kitchen } from '../shared/kitchen.model'
import { requireKitchenAccount } from './require-read'

export async function createKitchenWorkspace(event: H3Event) {
  const { db, uid } = await requireKitchenAccount(event)
  const kitchen = db.collection('kitchens').doc()

  return db.runTransaction(async (transaction) => {
    const app = await requireActiveApp(event, transaction)
    const member = await readAppUser(app, uid, transaction)
    if (!member) {
      throw createError({ statusCode: 403, statusMessage: 'Misebox membership is required.' })
    }
    if (readWorkspaceRefs(member.get('myWorkspaces')).length) return { created: false }

    const workspace = { type: 'kitchen', id: kitchen.id }
    const document: Kitchen = {
      name: 'My Kitchen',
      description: '',
      visible: false,
    }
    transaction.create(kitchen, document)
    createDefaultMenus(transaction, kitchen)
    transaction.update(member.ref, { myWorkspaces: [workspace] })
    return { created: true }
  })
}
