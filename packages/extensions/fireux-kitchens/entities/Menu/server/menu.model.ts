// packages/extensions/fireux-kitchens/entities/Menu/server/menu.model.ts
export type MenuPlacement = {
  item_id: string
  price?: number
}

export type Menu = {
  name: string
  description: string
  items: MenuPlacement[]
  public_menu_enabled: boolean
}

export type MenuIdentityChanges = Partial<Pick<Menu, 'name' | 'description'>>

export type MenuChanges =
  | { action: 'publish' | 'withdraw' }
  | ({ action: 'edit' } & MenuIdentityChanges)
  | { action: 'add' | 'remove'; itemId: string }
  | { action: 'move'; itemId: string; direction: 'up' | 'down' }
  | { action: 'price'; itemId: string; price: number | null }
