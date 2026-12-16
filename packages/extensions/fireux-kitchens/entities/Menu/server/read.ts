// packages/extensions/fireux-kitchens/entities/Menu/server/read.ts
import type { DocumentReference, QueryDocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { isItemPrice } from 'fireux-core/item'
import { projectItem } from '../../Kitchen/records/Item/server/read'
import { itemCategories, isItemCategory, type ItemCategory, type KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import { readMenuTheme } from '../shared/theme'
import { defaultMenus, isDefaultMenu, menuOrder } from '../shared/defaults'
import { createError } from 'h3'
import type { Menu, MenuItem, MenuSection, MenuSummary } from '../shared/menu.model'

export function projectMenu(id: string, fields: Record<string, unknown> | undefined): (Menu & { id: string }) | null {
  if (!fields || typeof fields.name !== 'string' || !fields.name.trim() ||
    typeof fields.description !== 'string' || !Array.isArray(fields.items)) return null

  const sections: MenuSection[] = []
  const ids = new Set<string>()
  if (fields.sections !== undefined && !Array.isArray(fields.sections)) return null
  for (const section of fields.sections ?? []) {
    if (!isFirestoreDocumentId(section?.id) || ids.has(section.id) ||
      typeof section.name !== 'string' || !section.name.trim()) return null
    ids.add(section.id)
    sections.push({ id: section.id, name: section.name })
  }

  const items: MenuItem[] = []
  for (const placement of fields.items) {
    if (!placement || typeof placement !== 'object' || !isFirestoreDocumentId(placement.item_id)) return null
    items.push({
      item_id: placement.item_id,
      ...(ids.has(placement.section_id) && { section_id: placement.section_id }),
      ...(isItemPrice(placement.price) && { price: placement.price }),
    })
  }

  const theme = readMenuTheme(fields.theme)
  return {
    id, name: fields.name, description: fields.description, sections, items,
    ...(theme && { theme }),
    public_menu_enabled: fields.public_menu_enabled === true,
  }
}

export async function readDefaultItems(kitchen: DocumentReference, id: string, transaction?: Transaction) {
  const definition = defaultMenus.find(menu => menu.id === id)
  if (!definition) return

  const query = kitchen.collection('items').where('category', '==', definition.category)
  const { docs } = await (transaction ? transaction.get(query) : query.get())
  // Firestore returns matches in document ID order. Stored placements take precedence.
  return new Map(docs.map(doc => [doc.id, doc]))
}

export function effectivePlacements(stored: MenuItem[], matches: Map<string, QueryDocumentSnapshot>) {
  const remaining = new Set(matches.keys())
  const ordered = stored.filter(row => remaining.delete(row.item_id))
  for (const item_id of remaining) ordered.push({ item_id })
  return ordered
}

export function menuDetail(menu: Menu & { id: string }, matches: Map<string, QueryDocumentSnapshot> | undefined) {
  return {
    ...menu,
    items: matches ? effectivePlacements(menu.items, matches) : menu.items,
    catalogue: matches && Array.from(matches.values(), doc => projectItem(doc.id, doc.data())),
  }
}

async function readMenus(kitchen: DocumentReference) {
  const { docs } = await kitchen.collection('menus').get()
  return docs.flatMap(doc => projectMenu(doc.id, doc.data()) ?? [])
    .sort((a, b) => menuOrder(a.id) - menuOrder(b.id))
}

export async function readItemMenus(kitchen: DocumentReference, item: KitchenItem) {
  const menus = await readMenus(kitchen)
  return menus.flatMap(menu => {
    const automatic = defaultMenus.find(row => row.id === menu.id)
    const placement = menu.items.find(row => row.item_id === item.id)
    if (automatic ? automatic.category !== item.category : !placement) return []
    return [{ id: menu.id, name: menu.name, price: placement?.price }]
  })
}

export async function readMenuCollection(kitchen: DocumentReference): Promise<MenuSummary[]> {
  const menus = await readMenus(kitchen)
  const defaults = defaultMenus.filter(row => menus.some(menu => menu.id === row.id))
  const categories = new Map<string, ItemCategory>()
  const counts = new Map<ItemCategory, number>()
  const items = kitchen.collection('items')
  if (defaults.length) {
    const matches = await items.where('category', 'in', defaults.map(row => row.category)).select('category').get()
    for (const doc of matches.docs) {
      const category = doc.get('category')
      categories.set(doc.id, category)
      counts.set(category, (counts.get(category) ?? 0) + 1)
    }
  }

  // Custom placements can include categories without an automatic Menu in this Kitchen.
  if (defaults.length < itemCategories.length) {
    const ids = new Set(menus.filter(menu => !isDefaultMenu(menu.id))
      .flatMap(menu => menu.items.map(row => row.item_id)).filter(id => !categories.has(id)))
    if (ids.size) {
      const docs = await kitchen.firestore.getAll(...Array.from(ids, id => items.doc(id)), { fieldMask: ['category'] })
      for (const doc of docs) {
        const category = doc.get('category')
        if (isItemCategory(category)) categories.set(doc.id, category)
      }
    }
  }

  return menus.map(menu => {
    const category = defaults.find(row => row.id === menu.id)?.category
    const itemCount = category ? counts.get(category) ?? 0 : menu.items.length
    const contents = category
      ? (itemCount ? [category] : [])
      : itemCategories.map(row => row.value).filter(value => menu.items.some(row => categories.get(row.item_id) === value))
    return {
      id: menu.id, name: menu.name, itemCount, categories: contents,
      sectionCount: menu.sections?.length ?? 0,
      ...(menu.theme && { theme: menu.theme }),
      published: menu.public_menu_enabled,
    }
  })
}

export async function readMenuDetail(kitchen: DocumentReference, id: string) {
  const snapshot = await kitchen.collection('menus').doc(id).get()
  const menu = projectMenu(id, snapshot.data())
  if (!menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })
  return menuDetail(menu, await readDefaultItems(kitchen, id))
}
