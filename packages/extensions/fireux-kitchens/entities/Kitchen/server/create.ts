// packages/extensions/fireux-kitchens/entities/Kitchen/server/create.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { KitchenCreate, KitchenRead } from '../shared/kitchen.model'

export async function createKitchen(db: Firestore, input: KitchenCreate): Promise<KitchenRead> {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Kitchen name and description.' })
  }
  const document = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = await db.collection('kitchens').add(document)
  return { id: reference.id, ...document }
}
