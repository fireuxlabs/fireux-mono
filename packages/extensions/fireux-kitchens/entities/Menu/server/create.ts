// packages/extensions/fireux-kitchens/entities/Menu/server/create.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { defaultMenus } from '../shared/defaults'
import type { Menu } from '../shared/menu.model'

export function createDefaultMenus(transaction: Transaction, kitchen: DocumentReference) {
  for (const { id, name } of defaultMenus) {
    const menu: Menu = { name, description: '', items: [], public_menu_enabled: false }
    transaction.create(kitchen.collection('menus').doc(id), menu)
  }
}
