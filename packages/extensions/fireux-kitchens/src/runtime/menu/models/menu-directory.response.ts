type MenuKind = 'menu' | 'doc'
type MenuSource = { app_id: string; kitchen_id: string; menu_id: string }

export const MENU_DIRECTORY_PAGE_SIZE = 24
export const MENU_DIRECTORY_MAX_PAGE_SIZE = 50

export type MenuDirectoryScope =
  | { kind: 'root' }
  | { kind: 'tenant'; kitchenSlug: string }
  | { kind: 'directory'; kitchenSlug: string }

export type MenuDirectoryKitchen = {
  name: string
  description?: string
  logo_image_url?: string
  image_url?: string
  image_shade?: 'light' | 'dark' | 'none'
}

export type MenuDirectoryEntry = {
  id: string
  slug?: string
  kind?: MenuKind
  file_kind?: 'photo' | 'pdf' | 'document'
  name: string
  description?: string
  matching_dishes?: Array<{ id: string; name: string }>
  status: 'published'
  sort_order?: number
  kitchen?: MenuDirectoryKitchen
  source?: MenuSource & {
    menu_slug?: string
    kitchen_slug?: string
    kitchen_name?: string
  }
}

export type MenuDirectoryPage = {
  scope: MenuDirectoryScope
  items: MenuDirectoryEntry[]
  nextCursor: string | null
}
