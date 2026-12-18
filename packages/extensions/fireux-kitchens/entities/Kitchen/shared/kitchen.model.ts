// packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts
export type Kitchen = {
  name: string
  description: string
  readonly logo_image?: string
  currency?: string
  visible: boolean
}

export type KitchenChanges = Partial<Pick<Kitchen, 'name' | 'description' | 'currency' | 'visible'>>
