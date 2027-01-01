// packages/extensions/fireux-kitchens/entities/Menu/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { MenuRead, MenuUpdate } from '../shared/menu.model'
import { readMenuDraft } from './read'

export async function updateMenu(kitchen: DocumentReference, transaction: Transaction, id: string, input: MenuUpdate): Promise<MenuRead> {
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  const { snapshot, menu } = await readMenuDraft(kitchen, id, transaction)
  transaction.update(snapshot.ref, result.changes, { lastUpdateTime: snapshot.updateTime })
  const { items, sections, ...header } = menu
  return { ...header, ...result.changes, itemCount: items.length, sectionCount: sections?.length ?? 0 }
}
