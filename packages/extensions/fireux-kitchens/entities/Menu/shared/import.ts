// packages/extensions/fireux-kitchens/entities/Menu/shared/import.ts
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'

export class MenuReadError extends Error {}

export type ImportChoice = { name: string; price: string; description?: string }
export type ImportRow = {
  key: string
  name: string
  description: string
  category: 'food' | 'drink'
  link: string
  price: string
  options: ImportChoice[]
  extras: ImportChoice[]
}
export type ImportSection = { name: string; rows: ImportRow[] }
export type MenuImport = {
  name: string
  description: string
  currency: string
  source: string
  sections: ImportSection[]
  food: string
  drink: string
}

export function matchName(name: string) {
  return name.trim().toLowerCase().normalize('NFD').replace(/\p{Mark}/gu, '').replace(/\s+/g, ' ')
}

export function blankRow(section: string, name: string): ImportRow {
  return {
    key: crypto.randomUUID(), name, description: '', link: '', price: '', options: [], extras: [],
    category: /\b(?:drinks?|wines?|beers?|spirits?|coffee|cocktails?|beverages?|juices?|bebidas|vinos|cervezas)\b/i.test(section) ? 'drink' : 'food',
  }
}

export function suggestItems(sections: ImportSection[], catalogue: KitchenItem[]) {
  const prior: ImportRow[] = []
  for (const row of sections.flatMap(section => section.rows)) {
    const name = matchName(row.name)
    const matches = catalogue.filter(item => matchName(item.name) === name)
    const base = prior.find(item => row.category === item.category &&
      (matchName(item.name) === name || (row.description && row.description === item.description &&
        name.startsWith(matchName(item.name) + ' '))))
    if (matches.length === 1 && matches[0]!.category === row.category) row.link = 'item:' + matches[0]!.id
    else if (!matches.length && base) row.link = base.link || 'row:' + base.key
    prior.push(row)
  }
}
