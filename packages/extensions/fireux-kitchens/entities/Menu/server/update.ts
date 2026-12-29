// packages/extensions/fireux-kitchens/entities/Menu/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { MenuChanges } from '../shared/menu.command'
import { readMenuTheme } from '../shared/theme'
import { projectMenu, readScopedMenu } from './read'
import { menuItemChanges } from './update/items'
import { publicationChanges } from './update/publication'
import { sectionChanges } from './update/sections'

export async function updateMenu(kitchenRef: DocumentReference, transaction: Transaction, id: string, input: unknown, signInProvider?: string) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
  }
  const change = input as Record<string, unknown>

  const { snapshot, menu, kitchen, venue } = await readScopedMenu(kitchenRef, id, transaction)
  const reference = snapshot.ref
  if (change.action === 'edit') {
    const changes = readMenuChanges(change)
    transaction.set(reference, changes, { merge: true })
    return { ...menu, ...changes }
  }

  if (change.action === 'publish' || change.action === 'withdraw') {
    const { published } = await publicationChanges(transaction, kitchen, menu, change, venue.identity.currency, signInProvider)
    transaction.update(reference, { published })
    return { ...menu, published }
  }

  let changes
  if (typeof change.action === 'string' && ['createSection', 'renameSection', 'moveSection', 'removeSection'].includes(change.action)) {
    changes = sectionChanges(snapshot, change)
  } else {
    changes = await menuItemChanges(transaction, kitchen, snapshot, change, venue.identity.currency)
    if (!changes) return menu
  }

  const updated = projectMenu(id, { ...snapshot.data(), ...changes })
  if (!updated) throw createError({ statusCode: 409, statusMessage: 'Check the offerings and sections.' })
  if (updated.published && !updated.items.length) {
    throw createError({ statusCode: 409, statusMessage: 'Withdraw the Menu before removing its last offering.' })
  }
  transaction.update(reference, changes)
  return updated
}

function readMenuChanges(input: Record<string, unknown>): MenuChanges {
  const { action: _action, theme: appearance, ...fields } = input
  const result = Object.keys(fields).length ? readEntityFields(fields) : { changes: {} }
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  const changes: MenuChanges = result.changes
  if ('theme' in input) {
    const theme = readMenuTheme(appearance, 'input')
    if (!theme) throw createError({ statusCode: 400, statusMessage: 'Choose a supported Menu appearance.' })
    changes.theme = theme
  }
  if (!Object.keys(changes).length) throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
  return changes
}
