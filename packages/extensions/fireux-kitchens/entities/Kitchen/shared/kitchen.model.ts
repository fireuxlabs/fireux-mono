// packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts
export type Kitchen = {
  name: string
  description: string
  identity?: KitchenIdentity

  // Capabilities
  menus?: { settings: { translation: boolean } }
}

export type KitchenCreate = {
  name: string
  description?: string
}

export type KitchenRead = {
  id: string
  name: string
  description: string
}

export type KitchenUpdate = {
  name?: string
  description?: string
}

export type KitchenIdentity = {
  logo?: string
  currency?: string
  visible?: boolean
}
