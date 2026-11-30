import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { requireKitchenRead } from '../kitchen/require-read'
import type { ItemDocument } from './item.model'

export function isItemEditingAvailable(event: H3Event) {
  const config = useRuntimeConfig(event)
  return config.public.fireux.appId === 'misebox-app' && config.kitchen.scope === 'owned' &&
    config.kitchen.id === '' && config.firebase.projectId === 'demo-misebox' && isProvisioningTarget(event)
}

export async function requireItemWrite(event: H3Event) {
  if (!isItemEditingAvailable(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Item editing requires the Misebox development emulator' })
  }
  const { db, kitchen, uid } = await requireKitchenRead(event)
  return { reference: db.collection('kitchens').doc(kitchen.id), uid }
}

function readIdentity(input: unknown): Pick<ItemDocument, 'name' | 'description'> {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
    Object.keys(input).some(key => key !== 'name' && key !== 'description')) {
    throw createError({ statusCode: 400, statusMessage: 'Provide the Item name and optional description.' })
  }
  const { name, description } = input as Record<string, unknown>
  if (typeof name !== 'string' || !name.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })
  }
  if (description !== undefined && typeof description !== 'string') {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description as text.' })
  }
  return { name: name.trim(), ...(description !== undefined && { description: description.trim() }) }
}

async function requireOwner(reference: DocumentReference, uid: string, transaction: Transaction) {
  if ((await transaction.get(reference)).get('owner_id') !== uid) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
}

export async function createItem(reference: DocumentReference, uid: string, input: unknown) {
  const { name, description } = readIdentity(input)
  const fields = { name, ...(description && { description }) }
  const item = reference.collection('items').doc()
  await reference.firestore.runTransaction(async (transaction) => {
    await requireOwner(reference, uid, transaction)
    transaction.create(item, fields)
  })
  return { id: item.id, ...fields }
}

export async function updateItem(reference: DocumentReference, uid: string, id: string, input: unknown) {
  const fields = readIdentity(input)
  const item = reference.collection('items').doc(id)
  return reference.firestore.runTransaction(async (transaction) => {
    await requireOwner(reference, uid, transaction)
    const existing = await transaction.get(item)
    if (!existing.exists) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
    const kitchenId: unknown = existing.get('kitchen_id')
    if (kitchenId != null && kitchenId !== reference.id) {
      throw createError({ statusCode: 409, statusMessage: 'The stored Item belongs to another Kitchen.' })
    }
    transaction.update(item, fields)
    const savedDescription: unknown = existing.get('description')
    return {
      id,
      name: fields.name,
      description: fields.description ?? (typeof savedDescription === 'string' ? savedDescription.trim() : undefined),
    }
  })
}
