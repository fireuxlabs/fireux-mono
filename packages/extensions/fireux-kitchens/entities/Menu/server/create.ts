// packages/extensions/fireux-kitchens/entities/Menu/server/create.ts
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { readKitchenDetail } from '../../Kitchen/server/read'
import type { Menu } from '../shared/menu.model'
import { menuTheme, palettes } from '../shared/theme'

const defaultMenus = [
  { name: 'Food', colours: palettes.Terracotta },
  { name: 'Drinks', colours: palettes.Ocean },
  { name: 'Merchandise', colours: palettes.Linen },
] as const

export function createKitchenMenus(scope: WorkspaceEntityScope) {
  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference } = await readKitchenDetail(scope, transaction)
    const menus = reference.collection('menus')
    const existing = await transaction.get(menus.select().limit(1))
    if (!existing.empty) return { created: false }

    const { fonts } = menuTheme()
    for (const { name, colours } of defaultMenus) {
      const menu: Menu = { name, description: '', items: [], published: false, theme: { colours, fonts } }
      transaction.create(menus.doc(), menu)
    }
    return { created: true }
  })
}
