// packages/extensions/fireux-kitchens/entities/Menu/server/create.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readKitchenDetail } from '../../Kitchen/server/read'
import type { Menu } from '../shared/menu.model'
import { menuTheme } from '../shared/theme'

export async function createMenu(kitchenRef: DocumentReference, transaction: Transaction, input: unknown) {
  const { reference } = await readKitchenDetail(kitchenRef, transaction)
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  const { name, description = '' } = result.changes
  if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter a Menu name.' })

  const target = reference.collection('menus').doc()
  const menu: Menu = { name, description, items: [], published: false, theme: menuTheme() }
  transaction.create(target, menu)
  return { id: target.id, ...menu }
}
