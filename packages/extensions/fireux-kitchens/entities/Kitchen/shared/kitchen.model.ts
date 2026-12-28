// packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts
export type Kitchen = {
  name: string
  description: string
  identity?: KitchenIdentity
  menus?: { hello: string; translation: boolean }
  items?: KitchenItems
}

export type KitchenIdentity = {
  logo?: string
  currency?: string
  visible: boolean
}

export type KitchenItems = Record<string, never>

export type KitchenChanges = Partial<Pick<Kitchen, 'name' | 'description'> & Pick<KitchenIdentity, 'currency' | 'visible'> & { translation: boolean }>
