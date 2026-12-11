// packages/extensions/fireux-kitchens/entities/Kitchen/server/create.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { Kitchen } from './kitchen.model'
import { readKitchenAccess } from './access'

export async function createKitchen(db: Firestore, uid: string, input: unknown) {
  const body = input as { name?: unknown; description?: unknown } | null
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const description = typeof body?.description === 'string' ? body.description.trim() : undefined

  if (!name || name.length > 80) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a kitchen name of up to 80 characters.' })
  }
  if ((body?.description !== undefined && description === undefined) || (description?.length ?? 0) > 500) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description of up to 500 characters.' })
  }

  const profile = db.collection('users').doc(uid)
  const kitchen = db.collection('kitchens').doc()
  const identity = { name, description: description ?? '' }
  const document: Kitchen = identity

  await db.runTransaction(async (transaction) => {
    if (!(await readKitchenAccess(db, uid, 'misebox-app', transaction)).active) {
      throw createError({ statusCode: 403, statusMessage: 'Active Misebox membership is required.' })
    }
    if (!(await transaction.get(profile)).exists) {
      throw createError({ statusCode: 403, statusMessage: 'Create your FireUX profile before creating a kitchen.' })
    }
    transaction.create(kitchen, document)
  })

  return { id: kitchen.id, ...identity }
}

export async function createKitchenWorkspace(db: Firestore, uid: string) {
  const appId = 'misebox-app'
  const membership = db.collection('apps').doc(appId).collection('users').doc(uid)
  const kitchen = db.collection('kitchens').doc(uid)

  return db.runTransaction(async (transaction) => {
    const access = await readKitchenAccess(db, uid, appId, transaction)
    if (!access.active) {
      throw createError({ statusCode: 403, statusMessage: 'Active Misebox membership is required.' })
    }

    const member = await transaction.get(membership)
    const myWorkspaces = member.get('myWorkspaces')
    if (!Array.isArray(myWorkspaces)) {
      throw createError({ statusCode: 409, statusMessage: 'Invalid AppUser Workspace references.' })
    }
    if (myWorkspaces.length) return { created: false }

    if (member.get('primaryWorkspace') !== undefined || (await transaction.get(kitchen)).exists) {
      throw createError({ statusCode: 409, statusMessage: 'The initial Kitchen Workspace is unavailable.' })
    }

    const workspace = { type: 'kitchen', id: kitchen.id }
    const document: Kitchen = {
      name: `My Workspace ${uid.slice(0, 5)}`,
      description: '',
      owner_id: uid,
      manager_id: uid,
      visible: false,
    }
    transaction.create(kitchen, document)
    transaction.update(membership, { myWorkspaces: [workspace], primaryWorkspace: workspace })
    return { created: true }
  })
}
