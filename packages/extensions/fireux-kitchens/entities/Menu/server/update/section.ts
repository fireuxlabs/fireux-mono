// packages/extensions/fireux-kitchens/entities/Menu/server/update/section.ts
import { randomUUID } from 'node:crypto'
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { menuGroups } from '../../shared/sections'
import type { Menu, MenuItem, MenuSection } from '../../shared/menu.model'

export function sectionChanges(snapshot: DocumentSnapshot, input: Record<string, unknown>) {
  const { action, sectionId, direction } = input
  const sections: MenuSection[] = snapshot.get('sections') ?? []
  const index = sections.findIndex(section => section.id === sectionId)
  if (action !== 'createSection' && index < 0) {
    throw createError({ statusCode: 409, statusMessage: 'This section no longer exists.' })
  }
  if (action === 'removeSection') {
    sections.splice(index, 1)
    return { sections }
  }
  if (action === 'moveSection') {
    const target = index + (direction === 'up' ? -1 : 1)
    if ((direction !== 'up' && direction !== 'down') || !sections[target]) {
      throw createError({ statusCode: 400, statusMessage: 'Choose a valid section position.' })
    }
    sections.splice(target, 0, sections.splice(index, 1)[0]!)
  } else {
    const name = typeof input.name === 'string' && input.name.trim()
    if (!name || name.length > 80) {
      throw createError({ statusCode: 400, statusMessage: 'Enter a section name of up to 80 characters.' })
    }
    if (input.description !== undefined && (typeof input.description !== 'string' || input.description.length > 500)) {
      throw createError({ statusCode: 400, statusMessage: 'Use up to 500 characters for the description.' })
    }
    const section: MenuSection = action === 'createSection'
      ? { id: randomUUID(), name, menuItemIds: [] }
      : sections[index]!
    section.name = name
    if (typeof input.description === 'string') {
      if (input.description.trim()) section.description = input.description.trim()
      else delete section.description
    }
    if (action === 'createSection') sections.push(section)
  }
  return { sections }
}

export function placeOffering(sections: MenuSection[], id: string, targets: unknown) {
  if (!Array.isArray(targets) || new Set(targets).size !== targets.length ||
    targets.some(target => !sections.some(section => section.id === target))) {
    throw createError({ statusCode: 409, statusMessage: 'Choose existing sections.' })
  }
  for (const section of sections) {
    const index = section.menuItemIds.indexOf(id)
    if (targets.includes(section.id)) {
      if (index < 0) section.menuItemIds.push(id)
    } else if (index >= 0) section.menuItemIds.splice(index, 1)
  }
}

export function moveOffering(
  menu: Menu, items: MenuItem[], sections: MenuSection[], row: MenuItem, input: Record<string, unknown>,
) {
  const group = menuGroups(menu).find(entry => (entry.section?.id ?? null) === input.sectionId)
  const index = group?.items.findIndex(entry => entry.id === row.id) ?? -1
  if (!group || index < 0 || (input.direction !== 'up' && input.direction !== 'down')) {
    throw createError({ statusCode: 409, statusMessage: 'Choose an offering in this section.' })
  }
  const other = group.items[index + (input.direction === 'up' ? -1 : 1)]
  if (!other) return null
  if (group.section) {
    const ids = sections.find(section => section.id === input.sectionId)!.menuItemIds
    const a = ids.indexOf(row.id)
    const b = ids.indexOf(other.id)
    ids[a] = other.id
    ids[b] = row.id
    return { sections }
  }

  // Pin only the moved prefix of Unassigned. Dormant and assigned rows retain their slots.
  const positions = new Map(items.map((item, i) => [item.id, i]))
  for (const item of group.items) {
    if (!positions.has(item.id)) positions.set(item.id, items.push(item) - 1)
    if (positions.has(row.id) && positions.has(other.id)) break
  }
  const a = positions.get(row.id)!
  const b = positions.get(other.id)!
  const moved = items[a]!
  items[a] = items[b]!
  items[b] = moved
  return { items }
}
