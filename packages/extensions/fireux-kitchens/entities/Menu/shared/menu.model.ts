// packages/extensions/fireux-kitchens/entities/Menu/shared/menu.model.ts
import type { MenuItem } from './records/Item/item.model'

export type { MenuItem } from './records/Item/item.model'

export type Menu = {
  id: string
  name: string
  description: string
  visible: boolean
  items: MenuItem[]
}

export type MenuDocument = Omit<Menu, 'id'>

export type MenuChange =
  | { action: 'publish' | 'unpublish' }
  | { action: 'add' | 'remove'; itemId: string }
  | { action: 'move'; itemId: string; direction: 'up' | 'down' }
  | { action: 'price'; itemId: string; price: number | null }
