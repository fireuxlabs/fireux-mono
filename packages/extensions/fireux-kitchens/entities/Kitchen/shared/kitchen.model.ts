// packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts
import type { WorkspaceEntity } from 'fireux-workspace/entity'

export type Kitchen = WorkspaceEntity & {
  identity?: KitchenIdentity
}

export type KitchenIdentity = {
  logo?: string
  currency?: string
  visible: boolean
}

export type KitchenChanges = Partial<WorkspaceEntity & Pick<KitchenIdentity, 'currency' | 'visible'>>
