// packages/extensions/fireux-kitchens/entities/Menu/server/create.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import { createError } from 'h3'
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { readKitchenDetail } from '../../Kitchen/server/read'
import type { Menu } from '../shared/menu.model'
import { menuTheme, palettes } from '../shared/theme'

const defaultMenus = [
  { name: 'Food', colours: palettes.Terracotta },
  { name: 'Drinks', colours: palettes.Ocean },
  { name: 'Merchandise', colours: palettes.Linen },
] as const

export function createKitchenMenus(scope: WorkspaceEntityScope, input?: unknown) {
  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference } = await readKitchenDetail(scope, transaction)
    const menus = reference.collection('menus')
    if (input !== undefined) {
      const result = readWorkspaceChanges(input)
      if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
      const { name, description = '' } = result.changes
      if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter a Menu name.' })

      const target = menus.doc()
      const menu: Menu = { name, description, items: [], published: false, theme: menuTheme() }
      transaction.create(target, { ...menu, createdIndividually: true })
      return { id: target.id, ...menu }
    }

    // Previously stored Menus have no creation marker. Never seed over them.
    const existing = await transaction.get(menus.select('createdIndividually'))
    if (existing.docs.some(doc => doc.get('createdIndividually') !== true)) return { created: false }

    const { fonts } = menuTheme()
    for (const { name, colours } of defaultMenus) {
      const menu: Menu = { name, description: '', items: [], published: false, theme: { colours, fonts } }
      transaction.create(menus.doc(), menu)
    }
    return { created: true }
  })
}
