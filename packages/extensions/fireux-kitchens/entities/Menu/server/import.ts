// packages/extensions/fireux-kitchens/entities/Menu/server/import.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { randomUUID } from 'node:crypto'
import { createError } from 'h3'
import { readKitchenSettings } from '../../Kitchen/server/parked'
import { readItemInput } from '../../Item/server/input'
import { projectMenu } from './read'
import { projectItem, readScopedItem } from '../../Item/server/read'
import { isPrice, parsePrice } from '../../Kitchen/shared/price'
import type { ImportChoice, MenuImport } from '../shared/import'
import type { Menu, MenuItem, MenuSection } from '../shared/menu.model'
import { menuTheme } from '../shared/theme'
import { readMenuItemFields } from './input'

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

// Retain accents and punctuation. Only a printed serving qualifier and identical
// description justify sharing a preparation under a different display name.
function normal(text: string) {
  return text.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase()
}

export async function importMenu(kitchenRef: DocumentReference, transaction: Transaction, input: MenuImport) {
  check(typeof input?.source === 'string' && /^[0-9a-f]{64}$/.test(input.source))
  check(!('kitchen_id' in input))
  const header = readEntityFields({ name: input.name, description: input.description })
  check('changes' in header && header.changes.name)
  const name = header.changes.name
  const description = header.changes.description ?? ''
  check(Array.isArray(input.sections) && input.sections.length && input.sections.length <= 40)
  for (const section of input.sections) {
    check(typeof section?.name === 'string' && section.name.trim() && section.name.length <= 80)
    check(Array.isArray(section.rows) && section.rows.length)
  }
  check(input.sections.reduce((count, section) => count + section.rows.length, 0) <= 150, 'Import up to 150 offerings at a time.')

  const { kitchen, reference } = await readKitchenSettings(kitchenRef, transaction)
  check(kitchen.identity.currency && kitchen.identity.currency === input.currency, 'Check the Kitchen currency.', 409)
  const menus = reference.collection('menus')
  const existing = await transaction.get(menus.select('importSource'))
  const previous = existing.docs.find(doc => doc.get('importSource') === input.source)
  if (previous) {
    const saved = await transaction.get(menus.doc(previous.id))
    check(isFirestoreDocumentId(previous.id) && projectMenu(previous.id, saved.data()), 'Check the existing Menu before importing.', 409)
    return { id: previous.id, existing: true }
  }

  const catalogue = reference.collection('items')
  const snapshot = await transaction.get(catalogue.select('name', 'description', 'category', 'kitchen_id'))
  const records = snapshot.docs.map(doc => projectItem(doc.id, doc.data())).filter(item => !!item)
  const stored = records.length
  const items: MenuItem[] = []
  const sections: MenuSection[] = []
  for (const section of input.sections) {
    const menuItemIds: string[] = []
    for (const row of section.rows) {
      check(row && typeof row.price === 'string' && !('link' in row), 'Reopen the Menu upload and try again.')
      const fields = readItemInput({ name: row.name, description: row.description, category: row.category })
      const { name, description, category } = fields
      check(name && name.length <= 80 && description !== undefined && description.length <= 500 && category)
      const label = normal(name)
      const base = description && label.replace(/ (?:to share|para compartir)$/, '')
      const candidates = records.filter(item => item.category === category && normal(item.name) === label)
      const matches = (candidates.length || !base || base === label ? candidates
        : records.filter(item => item.category === category && normal(item.name) === base))
        .filter(item => normal(item.description) === normal(description))
      let item = matches[0]
      const previousItem = item && snapshot.docs.find(doc => doc.id === item?.id)
      if (previousItem) check(readScopedItem(previousItem, reference.id), 'Check the matched Item in the Kitchen catalogue.', 409)
      const nameOnly = previousItem && !description
      if (nameOnly || matches.length > 1 || (!matches.length && candidates.some(item => !description || !item.description))) {
        throw createError({ statusCode: 409, statusMessage: 'Check the catalogue for ambiguous Items.', data: { item: name } })
      }
      if (!item) {
        item = { id: catalogue.doc().id, name, description, category, available: true }
        records.push(item)
      }

      const options = choices(row.options)
      const extras = choices(row.extras)
      check(!options.length || !row.price, 'Choose a fixed price or named options.')
      const commercial = readMenuItemFields({
        ...(name !== item.name && { name }),
        ...(row.price && { price: amount(row.price) }),
        ...(options.length && { options }),
        ...(extras.length && { extras }),
      })
      check(commercial)
      const id = randomUUID()
      items.push({ id, item_id: item.id, ...commercial })
      menuItemIds.push(id)
    }
    sections.push({ id: randomUUID(), name: section.name.trim(), menuItemIds })
  }

  const menu: Menu = { name, description, published: false, theme: menuTheme(), items, sections }
  const ref = menus.doc()
  for (const { id, ...fields } of records.slice(stored)) transaction.create(catalogue.doc(id), fields)
  transaction.create(ref, { ...menu, importSource: input.source })
  return { id: ref.id, existing: false, itemCount: new Set(items.map(item => item.item_id)).size }
}
