// packages/extensions/fireux-kitchens/entities/Menu/server/import.ts
import { randomUUID } from 'node:crypto'
import { createError } from 'h3'
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { readKitchenDetail } from '../../Kitchen/server/read'
import { readItemInput } from '../../Kitchen/records/Item/server/input'
import { projectItem } from '../../Kitchen/records/Item/server/read'
import { isPrice, parsePrice } from '../../Kitchen/shared/price'
import { matchName, type ImportChoice, type MenuImport } from '../shared/import'
import type { Menu, MenuItem, MenuSection } from '../shared/menu.model'
import { menuTheme } from '../shared/theme'
import { readMenuItemFields } from './input'
import { projectMenu } from './read'

function check(value: unknown, message = 'Check the Menu fields.', statusCode = 400): asserts value {
  if (!value) throw createError({ statusCode, statusMessage: message })
}

function amount(text: string) {
  const price = typeof text === 'string' && parsePrice(text)
  check(isPrice(price), 'Check each price and extra.')
  return price
}

function choices(list: ImportChoice[]) {
  check(Array.isArray(list) && list.length <= 30)
  return list.map(choice => ({
    id: randomUUID(), name: choice?.name, price: amount(choice?.price), description: choice?.description,
  }))
}

// Each destination owns its offering, section and choice IDs. Only Kitchen Items are shared.
function compose(sections: MenuImport['sections'], ids: Map<string, string>, category?: 'food' | 'drink') {
  const items: MenuItem[] = []
  const groups: MenuSection[] = []
  for (const section of sections) {
    const menuItemIds: string[] = []
    for (const row of section.rows) {
      if (category && row.category !== category) continue
      const id = randomUUID()
      const options = choices(row.options)
      const extras = choices(row.extras)
      check(!options.length || row.price === '', 'Choose a fixed price or named options.')
      const fields = readMenuItemFields({
        ...(row.link && { name: row.name.trim() }),
        ...(options.length ? { options } : { price: amount(row.price) }),
        ...(extras.length && { extras }),
      })
      check(fields)
      items.push({ id, item_id: ids.get(row.key)!, ...fields })
      menuItemIds.push(id)
    }
    if (menuItemIds.length) groups.push({ name: section.name.trim(), id: randomUUID(), menuItemIds })
  }
  return { items, sections: groups }
}

export async function importMenu(scope: WorkspaceEntityScope, input: MenuImport) {
  check(typeof input?.source === 'string' && /^[0-9a-f]{64}$/.test(input.source))
  const header = readWorkspaceChanges({ name: input.name, description: input.description })
  check('changes' in header && header.changes.name)
  const name = header.changes.name
  const description = header.changes.description ?? ''
  check(Array.isArray(input.sections) && input.sections.length && input.sections.length <= 40)
  for (const section of input.sections) {
    check(typeof section?.name === 'string' && section.name.trim() && section.name.length <= 80)
    check(Array.isArray(section.rows) && section.rows.length)
  }
  const rows = input.sections.flatMap(section => section.rows)
  check(rows.length <= 150, 'Import up to 150 offerings at a time.')
  check(typeof input.food === 'string' && typeof input.drink === 'string' && (!input.food || input.food !== input.drink))

  return scope.collection.firestore.runTransaction(async transaction => {
    const { kitchen, reference } = await readKitchenDetail(scope, transaction)
    check(kitchen.identity.currency && kitchen.identity.currency === input.currency, 'Check the Kitchen currency.', 409)
    const menus = reference.collection('menus')
    const existing = await transaction.get(menus.select('importSource'))
    const previous = existing.docs.find(doc => doc.get('importSource') === input.source)
    if (previous) return { id: previous.id, existing: true }

    const catalogue = reference.collection('items')
    const snapshot = await transaction.get(catalogue.select('name', 'description', 'category'))
    const records = snapshot.docs.map(doc => projectItem(doc.id, doc.data())).filter(item => !!item)
    const ids = new Map<string, string>()
    const categories = new Map<string, string>()
    const fresh = new Map<string, { name: string; description: string; category: string; available: boolean }>()
    for (const row of rows) {
      check(typeof row?.key === 'string' && row.key && !ids.has(row.key) && typeof row.link === 'string')
      const fields = readItemInput({ name: row.name, description: row.link ? '' : row.description, category: row.category })
      check(fields.name && fields.name.length <= 80 && fields.description !== undefined && fields.description.length <= 500)
      check(fields.category === 'food' || fields.category === 'drink')
      let id: string
      if (row.link.startsWith('item:')) {
        const found = records.find(item => item.id === row.link.slice(5))
        check(found && found.category === fields.category, 'Check the selected catalogue Item.', 409)
        id = found.id
      } else if (row.link.startsWith('row:')) {
        const key = row.link.slice(4)
        const linked = ids.get(key)
        check(linked && categories.get(key) === fields.category, 'Check the shared preparation.')
        id = linked
      } else {
        check(!row.link)
        const duplicate = [...records, ...fresh.values()].some(item =>
          item.category === fields.category && matchName(item.name) === matchName(fields.name!))
        check(!duplicate, 'This Item name already exists. Review the catalogue match.', 409)
        id = catalogue.doc().id
        fresh.set(id, { name: fields.name, description: fields.description, category: fields.category, available: true })
      }
      ids.set(row.key, id)
      categories.set(row.key, fields.category)
    }

    const copies = []
    for (const category of ['food', 'drink'] as const) {
      const id = input[category]
      if (!id) continue
      check(isFirestoreDocumentId(id))
      const ref = menus.doc(id)
      const target = projectMenu(id, (await transaction.get(ref)).data())
      const expected = category === 'food' ? 'food' : 'drinks'
      check(target && matchName(target.name) === expected && !target.published && !target.items.length, 'Choose an empty, unpublished destination.', 409)
      const copy = compose(input.sections, ids, category)
      if (!copy.items.length) continue
      const sections = target.sections ?? []
      for (const section of copy.sections) {
        const match = sections.find(s => matchName(s.name) === matchName(section.name))
        if (match) match.menuItemIds.push(...section.menuItemIds)
        else sections.push(section)
      }
      copies.push({ ref, data: { items: copy.items, sections } })
    }

    const menu: Menu = { name, description, published: false, theme: menuTheme(), ...compose(input.sections, ids) }
    const ref = menus.doc()
    for (const [id, item] of fresh) transaction.create(catalogue.doc(id), item)
    for (const copy of copies) transaction.update(copy.ref, copy.data)
    transaction.create(ref, { ...menu, createdIndividually: true, importSource: input.source })
    return { id: ref.id, existing: false }
  })
}
