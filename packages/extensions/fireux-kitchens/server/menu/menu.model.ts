// packages/extensions/fireux-kitchens/server/menu/menu.model.ts
export type MenuItem = {
  item_id: string
  name: string
  description?: string
  price?: number
  image?: string
}

export type Menu = {
  id: string
  name: string
  description: string
  visible: boolean
  items: MenuItem[]
}

export type MenuDocument = Omit<Menu, 'id'>
