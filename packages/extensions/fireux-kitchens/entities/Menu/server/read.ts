// packages/extensions/fireux-kitchens/entities/Menu/server/read.ts
import type { DocumentData, DocumentReference, DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import { readKitchenSettings } from '../../Kitchen/server/parked'
import { readMenuItemFields } from './input'
import { readMenuTheme } from '../shared/theme'
import { createError } from 'h3'
import type { Menu, MenuRead, MenuItem, MenuSection } from '../shared/menu.model'

export function menuHeader(id: string, fields: DocumentData | undefined) {
  if (!fields) return null
  const { name, description, items, sections } = fields
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string' ||
    !Array.isArray(items) || (sections !== undefined && !Array.isArray(sections))) return null

  const theme = readMenuTheme(fields.theme, 'stored')
  const published = Object.hasOwn(fields, 'published') ? fields.published === true : fields.public_menu_enabled === true
  return { id, name, description, published, ...(theme && { theme }) }
}

export function kitchenMenus(kitchen: DocumentReference) {
  return kitchen.collection('menus')
}

export const menuFields = ['name', 'description', 'published', 'public_menu_enabled', 'theme', 'items', 'sections']

export function toMenuRead(doc: DocumentSnapshot): MenuRead | undefined {
  const fields = doc.data()
  if (!fields || !isFirestoreDocumentId(doc.id)) return
  const header = menuHeader(doc.id, fields)
  if (!header) return
  return { ...header, itemCount: fields.items.length, sectionCount: fields.sections?.length ?? 0 }
}

export async function readMenuCollection(kitchen: DocumentReference, transaction: Transaction): Promise<MenuRead[]> {
  await requireKitchenParent(kitchen, transaction)
  const { docs } = await transaction.get(kitchenMenus(kitchen).select(...menuFields))
  return docs.map(toMenuRead).filter(menu => menu !== undefined)
}

export async function readMenuDetail(kitchen: DocumentReference, transaction: Transaction, id: string): Promise<MenuRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  await requireKitchenParent(kitchen, transaction)
  const [snapshot] = await transaction.getAll(kitchenMenus(kitchen).doc(id), { fieldMask: menuFields })
  const menu = snapshot && toMenuRead(snapshot)
  if (!menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found' })
  return menu
}

export function projectMenu(id: string, fields: DocumentData | undefined): (Menu & { id: string }) | null {
  if (!fields) return null
  const header = menuHeader(id, fields)
  if (!header) return null

  const items: MenuItem[] = []
  const knownMenuItemIds = new Set<string>()
  for (const row of fields.items) {
    const { id, item_id } = row ?? {}
    if (!isFirestoreDocumentId(id) || knownMenuItemIds.has(id) || !isFirestoreDocumentId(item_id) || 'section_id' in row) return null
    const details = readMenuItemFields(row)
    if (!details) return null
    knownMenuItemIds.add(id)
    items.push({ id, item_id, ...details })
  }

  const sections: MenuSection[] = []
  const sectionIds = new Set<string>()
  for (const section of fields.sections ?? []) {
    const { id, name, description, menuItemIds } = section ?? {}
    if (!isFirestoreDocumentId(id) || sectionIds.has(id) || typeof name !== 'string' || !name.trim() ||
      (description !== undefined && typeof description !== 'string') ||
      !Array.isArray(menuItemIds) || new Set(menuItemIds).size !== menuItemIds.length ||
      menuItemIds.some(ref => !knownMenuItemIds.has(ref))) return null
    sectionIds.add(id)
    sections.push({ id, name, menuItemIds, ...(description && { description }) })
  }

  return { ...header, sections, items }
}

export async function readItemMenus(kitchen: DocumentReference, itemId: string) {
  const { docs } = await kitchenMenus(kitchen).select('name', 'items').get()
  return docs.flatMap((doc) => {
    const { name, items } = doc.data()
    if (typeof name !== 'string' || !name.trim() || !Array.isArray(items)) return []
    return items.flatMap((row) => {
      const menuItemId: unknown = row?.id
      if (row?.item_id !== itemId || !isFirestoreDocumentId(menuItemId)) return []
      const fields = readMenuItemFields(row)
      if (!fields) return []
      const { name: menuItemName, ...pricing } = fields
      return { id: doc.id, name, menuItemId, menuItemName, ...pricing }
    })
  })
}

export async function readScopedMenu(kitchenRef: DocumentReference, id: string, transaction: Transaction) {
  const { reference: kitchen, kitchen: venue } = await readKitchenSettings(kitchenRef, transaction)
  const snapshot = await transaction.get(kitchenMenus(kitchen).doc(id))
  const menu = projectMenu(id, snapshot.data())
  if (!menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })
  return { snapshot, menu, kitchen, venue }
}
