// packages/extensions/fireux-kitchens/entities/Menu/shared/menu.command.ts
import type { ItemCreate } from '../../Item/shared/item.model'
import type { Menu, MenuItemFields } from './menu.model'

export type MenuCommand =
  | { action: 'appearance'; theme: NonNullable<Menu['theme']> }
  | { action: 'publish' | 'withdraw' }
  | MenuComposition

export type MenuComposition = SectionCommand | ItemCommand

type SectionCommand =
  | { action: 'createSection'; name: string; description?: string }
  | { action: 'renameSection'; sectionId: string; name: string; description?: string }
  | { action: 'moveSection'; sectionId: string; direction: 'up' | 'down' }
  | { action: 'removeSection'; sectionId: string }

type ItemCommand =
  | { action: 'add'; itemId: string }
  | { action: 'createItem'; fields: ItemCreate }
  | { action: 'editMenuItem'; menuItemId: string; expected?: Omit<MenuItemFields, 'name'>; changes: { name?: string | null; price?: number | null; options?: MenuItemFields['options'] | null; extras?: MenuItemFields['extras'] | null; sectionIds?: string[] } }
  | { action: 'addMenuItem'; menuItemId: string; fields: MenuItemFields; sectionIds: string[] }
  | { action: 'remove'; menuItemId: string }
  | { action: 'move'; menuItemId: string; sectionId: string | null; direction: 'up' | 'down' }
