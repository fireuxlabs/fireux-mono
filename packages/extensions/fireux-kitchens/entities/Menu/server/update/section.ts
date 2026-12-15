// packages/extensions/fireux-kitchens/entities/Menu/server/update/section.ts
import { randomUUID } from 'node:crypto'
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { MenuPlacement, MenuSection } from '../../shared/menu.model'

export function sectionChanges(snapshot: DocumentSnapshot, input: Record<string, unknown>) {
  const { action, sectionId, direction } = input
  const sections: MenuSection[] = snapshot.get('sections') ?? []
  const index = sections.findIndex(section => section.id === sectionId)
  if (action !== 'createSection' && index < 0) {
    throw createError({ statusCode: 409, statusMessage: 'This section no longer exists.' })
  }
  if (action === 'removeSection') {
    sections.splice(index, 1)
    // Clear dormant placements too, without touching prices or other metadata.
    const items: MenuPlacement[] = snapshot.get('items')
    for (const row of items) {
      if (row.section_id === sectionId) delete row.section_id
    }
    return { sections, items }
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
    if (action === 'createSection') sections.push({ id: randomUUID(), name })
    else sections[index]!.name = name
  }
  return { sections }
}
