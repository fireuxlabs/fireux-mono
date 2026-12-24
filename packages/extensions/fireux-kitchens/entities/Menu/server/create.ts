// packages/extensions/fireux-kitchens/entities/Menu/server/create.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import { createError } from 'h3'
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { readKitchenDetail } from '../../Kitchen/server/read'
import type { Menu } from '../shared/menu.model'
import { menuTheme } from '../shared/theme'

export function createMenu(scope: WorkspaceEntityScope, input: unknown) {
  return scope.collection.firestore.runTransaction(async transaction => {
    const { reference } = await readKitchenDetail(scope, transaction)
    const result = readWorkspaceChanges(input)
    if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
    const { name, description = '' } = result.changes
    if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter a Menu name.' })

    const target = reference.collection('menus').doc()
    const menu: Menu = { name, description, items: [], published: false, theme: menuTheme() }
    transaction.create(target, menu)
    return { id: target.id, ...menu }
  })
}
