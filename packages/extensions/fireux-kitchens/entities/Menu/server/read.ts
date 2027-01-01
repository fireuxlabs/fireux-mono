// packages/extensions/fireux-kitchens/entities/Menu/server/read.ts
import type { DocumentData, DocumentReference, DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import { readKitchenCurrency } from '../../Kitchen/server/currency'
import { itemFields, readScopedItem } from '../../Item/server/read'
import { readMenuItemFields } from './input'
import { readMenuTheme } from '../shared/theme'
import { createError } from 'h3'
import type { Menu, MenuRead, MenuDetail, MenuItem, MenuSection } from '../shared/menu.model'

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

export async function readMenuDetail(kitchen: DocumentReference, transaction: Transaction, id: string): Promise<MenuDetail> {
  const { snapshot, menu, currency, draft } = await readScopedMenu(kitchen, id, transaction)
  const ids = [...new Set(menu.items.map(row => row.item_id))]
  const refs = ids.map(itemId => kitchen.collection('items').doc(itemId))
  const docs = refs.length ? await transaction.getAll(...refs, { fieldMask: itemFields }) : []
  const catalogue = docs.map(doc => readScopedItem(doc, kitchen.id)).filter(item => item !== null)
  const sources = snapshot.get('sourceFiles')
  return {
    ...menu, currency, catalogue, draft,
    itemCount: menu.items.length,
    sectionCount: menu.sections?.length ?? 0,
    sourceFileCount: Array.isArray(sources) ? sources.length : 0,
  }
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

export async function readItemMenus(kitchen: DocumentReference, transaction: Transaction, itemId: string) {
  const { docs } = await transaction.get(kitchenMenus(kitchen).select('name', 'description', 'items', 'sections'))
  return docs.flatMap(doc => {
    if (!isFirestoreDocumentId(doc.id)) return []
    const menu = projectMenu(doc.id, doc.data())
    if (!menu?.items.some(row => row.item_id === itemId)) return []
    return { id: menu.id, name: menu.name }
  })
}

async function readScopedMenu(kitchen: DocumentReference, id: string, transaction: Transaction) {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  const currency = await readKitchenCurrency(kitchen, transaction)
  const [snapshot] = await transaction.getAll(kitchenMenus(kitchen).doc(id), { fieldMask: [...menuFields, 'sourceFiles'] })
  const menu = snapshot && projectMenu(id, snapshot.data())
  if (!snapshot || !menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })
  const draft = !menu.published && snapshot.get('published') === false
  return { snapshot, menu, kitchen, currency, draft }
}

export async function readMenuDraft(kitchen: DocumentReference, id: string, transaction: Transaction) {
  const result = await readScopedMenu(kitchen, id, transaction)
  if (!result.draft) throw createError({ statusCode: 409, statusMessage: 'Only drafts can be edited here.' })
  return result
}
