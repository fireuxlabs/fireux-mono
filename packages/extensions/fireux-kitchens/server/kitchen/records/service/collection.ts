// packages/extensions/fireux-kitchens/server/kitchen/records/service/collection.ts
import type { DocumentReference, Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { collectionServiceId, type CollectionSettings } from '../../../../shared/Kitchen/records/Service/collection'
import { isNativeMenu } from '../../../menu/manage'
import { requireKitchenOwner } from '../../require-owner'

const menuLimit = 50

export function collectionReference(kitchen: DocumentReference) {
  return kitchen.collection('offerings').doc(collectionServiceId)
}

function menuIdsValid(ids: unknown): ids is string[] {
  return Array.isArray(ids) && ids.length <= menuLimit &&
    ids.every(id => typeof id === 'string' && isFirestoreDocumentId(id)) &&
    new Set(ids).size === ids.length
}

export function readCollectionSettings(data?: Record<string, unknown>): CollectionSettings | undefined {
  if (data?.kind === 'collection' && typeof data.enabled === 'boolean' && menuIdsValid(data.menu_ids)) {
    return { enabled: data.enabled, menuIds: data.menu_ids }
  }
}

function publishedMenu(id: string, data: unknown) {
  if (isNativeMenu(data) && data.visible) return { id, name: data.name }
}

function requireSettings(data?: Record<string, unknown>) {
  if (!data) return { enabled: false, menuIds: [] }
  const settings = readCollectionSettings(data)
  if (!settings) throw createError({ statusCode: 409, statusMessage: 'The saved Collection setup needs review.' })
  return settings
}

export async function readCollectionSetup(kitchen: DocumentReference) {
  const menus = kitchen.collection('menus')
  const [offering, available] = await Promise.all([
    collectionReference(kitchen).get(),
    menus.where('status', '==', 'published').where('visible', '==', true).limit(menuLimit + 1).get(),
  ])
  const settings = requireSettings(offering.data())
  const choices = available.docs.slice(0, menuLimit).flatMap((menu) => {
    const choice = publishedMenu(menu.id, menu.data())
    return choice ? [{ ...choice, published: true }] : []
  })
  const missed = settings.menuIds.filter(id => !choices.some(menu => menu.id === id))
  if (missed.length) {
    for (const menu of await kitchen.firestore.getAll(...missed.map(id => menus.doc(id)))) {
      const data = menu.data()
      const choice = publishedMenu(menu.id, data)
      choices.push({
        id: menu.id,
        name: typeof data?.name === 'string' ? data.name : 'Saved Menu',
        published: Boolean(choice),
      })
    }
  }
  return { settings, choices, truncated: available.size > menuLimit }
}

export async function saveCollectionSetup(kitchen: DocumentReference, uid: string, input: unknown) {
  const { enabled, menuIds } = (input ?? {}) as Record<string, unknown>
  if (typeof enabled !== 'boolean' || !menuIdsValid(menuIds)) {
    throw createError({ statusCode: 400, statusMessage: 'Choose valid Menus and a Collection status.' })
  }
  if (enabled && !menuIds.length) {
    throw createError({ statusCode: 400, statusMessage: 'Link at least one published Menu to enable Collection.' })
  }

  const offering = collectionReference(kitchen)
  return kitchen.firestore.runTransaction(async (transaction) => {
    await requireKitchenOwner(kitchen, uid, transaction)
    const previous = requireSettings((await transaction.get(offering)).data())
    const toCheck = menuIds.filter(id => enabled || !previous.menuIds.includes(id))
    if (toCheck.length) {
      const menus = await transaction.getAll(...toCheck.map(id => kitchen.collection('menus').doc(id)))
      if (menus.some(menu => !publishedMenu(menu.id, menu.data()))) {
        throw createError({ statusCode: 409, statusMessage: 'Link only published Menus from this Kitchen.' })
      }
    }

    transaction.set(offering, {
      kind: 'collection',
      name: 'Collection',
      enabled,
      menu_ids: menuIds,
      interactions: [],
    }, { merge: true })
    return { enabled, menuIds }
  })
}

export async function readPublicCollection(db: Firestore, kitchenId: string) {
  const kitchen = db.collection('kitchens').doc(kitchenId)
  const [identity, offering] = await db.getAll(kitchen, collectionReference(kitchen))
  const settings = readCollectionSettings(offering?.data())
  const name: unknown = identity?.get('name')
  if (!settings?.enabled || !settings.menuIds.length || typeof name !== 'string') {
    throw createError({ statusCode: 404, statusMessage: 'Collection unavailable' })
  }

  const snapshots = await db.getAll(...settings.menuIds.map(id => kitchen.collection('menus').doc(id)))
  const menus = snapshots.flatMap((menu) => {
    const choice = publishedMenu(menu.id, menu.data())
    return choice ? [choice] : []
  })
  if (!menus.length) throw createError({ statusCode: 404, statusMessage: 'Collection unavailable' })

  return { kitchenName: name, menus }
}
