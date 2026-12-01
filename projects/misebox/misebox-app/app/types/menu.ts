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
  description?: string
  items: MenuItem[]
}
