// packages/extensions/fireux-kitchens/entities/Menu/server/update/index.ts
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { createError } from 'h3'
import { readKitchenDetail } from '../../../Kitchen/server/read'
import type { MenuChanges } from '../../shared/menu.command'
import { readMenuTheme } from '../../shared/theme'
import { menuHeader, projectMenu } from '../read'
import { menuItemChanges } from './items'
import { publicationChanges } from './publication'
import { sectionChanges } from './sections'

export async function updateMenu(scope: WorkspaceEntityScope, id: string, input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
  }
  const change = input as Record<string, unknown>

  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference: kitchen, kitchen: venue } = await readKitchenDetail(scope, transaction)
    const reference = kitchen.collection('menus').doc(id)
    const snapshot = await transaction.get(reference)
    const fields = snapshot.data()

    if (change.action === 'edit') {
      const header = menuHeader(id, fields)
      if (!header) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })
      const changes = readMenuChanges(change)
      transaction.set(reference, changes, { merge: true })
      return { id, name: header.name, description: header.description, ...changes }
    }

    const menu = projectMenu(id, fields)
    if (!menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })
    if (change.action === 'publish' || change.action === 'withdraw') {
      const { published } = await publicationChanges(transaction, kitchen, menu, change, venue.identity.currency, scope.signInProvider)
      transaction.update(reference, { published })
      return { id, published }
    }

    let changes
    if (typeof change.action === 'string' && ['createSection', 'renameSection', 'moveSection', 'removeSection'].includes(change.action)) {
      changes = sectionChanges(snapshot, change)
    } else {
      changes = await menuItemChanges(transaction, kitchen, snapshot, change, venue.identity.currency)
      if (!changes) return menu
    }

    const updated = projectMenu(id, { ...fields, ...changes })
    if (!updated) throw createError({ statusCode: 409, statusMessage: 'Check the MenuItems and sections.' })
    if (updated.published && !updated.items.length) {
      throw createError({ statusCode: 409, statusMessage: 'Withdraw the Menu before removing its last MenuItem.' })
    }
    transaction.update(reference, changes)
    return updated
  })
}

function readMenuChanges(input: Record<string, unknown>): MenuChanges {
  if (Object.keys(input).some(field => !['action', 'name', 'description', 'theme'].includes(field))) {
    throw createError({ statusCode: 400, statusMessage: 'Provide Menu identity changes.' })
  }
  const name = typeof input.name === 'string' ? input.name.trim() : undefined
  const description = typeof input.description === 'string' ? input.description.trim() : undefined
  if ('name' in input && (!name || name.length > 80)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a Menu name of up to 80 characters.' })
  }
  if ('description' in input && (description === undefined || description.length > 500)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description of up to 500 characters.' })
  }

  const changes: MenuChanges = {}
  if (name !== undefined) changes.name = name
  if (description !== undefined) changes.description = description
  if ('theme' in input) {
    const theme = readMenuTheme(input.theme, 'input')
    if (!theme) throw createError({ statusCode: 400, statusMessage: 'Choose a supported Menu appearance.' })
    changes.theme = theme
  }
  if (!Object.keys(changes).length) throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
  return changes
}
