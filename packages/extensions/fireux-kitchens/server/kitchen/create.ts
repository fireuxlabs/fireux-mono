import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { KitchenDocument } from './kitchen.model'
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
  const document: KitchenDocument = identity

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
