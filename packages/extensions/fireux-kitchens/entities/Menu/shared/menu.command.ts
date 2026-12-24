// packages/extensions/fireux-kitchens/entities/Menu/shared/menu.command.ts
import type { Menu, MenuItemFields } from './menu.model'

export type MenuChanges = Partial<Pick<Menu, 'name' | 'description' | 'theme'>>

export type MenuCommand =
  | ({ action: 'edit' } & MenuChanges)
  | { action: 'publish' | 'withdraw' }
  | SectionCommand
  | ItemCommand

type SectionCommand =
  | { action: 'createSection'; name: string; description?: string }
  | { action: 'renameSection'; sectionId: string; name: string; description?: string }
  | { action: 'moveSection'; sectionId: string; direction: 'up' | 'down' }
  | { action: 'removeSection'; sectionId: string }

type ItemCommand =
  | { action: 'add'; itemId: string }
  | { action: 'editMenuItem'; menuItemId: string; expected?: Omit<MenuItemFields, 'name'>; changes: { name?: string | null; price?: number | null; options?: MenuItemFields['options'] | null; extras?: MenuItemFields['extras'] | null; sectionIds?: string[] } }
  | { action: 'addMenuItem' | 'editMenuItem'; menuItemId: string; fields: MenuItemFields; sectionIds: string[] }
  | { action: 'remove'; menuItemId: string }
  | { action: 'move'; menuItemId: string; sectionId: string | null; direction: 'up' | 'down' }
  | { action: 'price'; menuItemId: string; price: number | null }
