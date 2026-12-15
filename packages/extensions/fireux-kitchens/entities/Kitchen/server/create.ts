// packages/extensions/fireux-kitchens/entities/Kitchen/server/create.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { createDefaultMenus } from '../../Menu/server/create'
import type { Kitchen } from './kitchen.model'

export async function createKitchenWorkspace(db: Firestore, uid: string) {
  const appId = 'misebox-app'
  const membership = db.collection('apps').doc(appId).collection('users').doc(uid)
  const kitchen = db.collection('kitchens').doc(uid)

  return db.runTransaction(async (transaction) => {
    const member = await transaction.get(membership)
    if (!member.exists) {
      throw createError({ statusCode: 403, statusMessage: 'Misebox membership is required.' })
    }

    const myWorkspaces = member.get('myWorkspaces')
    if (!Array.isArray(myWorkspaces)) {
      throw createError({ statusCode: 409, statusMessage: 'Invalid AppUser Workspace references.' })
    }
    if (myWorkspaces.length) return { created: false }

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
