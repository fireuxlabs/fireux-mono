// packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts
import type { WorkspaceEntity } from 'fireux-workspace/entity'
import type { KitchenMenus } from '../../Menu/shared/menu.model'

export type Kitchen = WorkspaceEntity & {
  identity?: KitchenIdentity
  menus?: KitchenMenus
  items?: KitchenItems
}

export type KitchenIdentity = {
  logo?: string
  currency?: string
  visible: boolean
}

export type KitchenItems = Record<string, never>

export type KitchenChanges = Partial<WorkspaceEntity & Pick<KitchenIdentity, 'currency' | 'visible'> & { translation: boolean }>
