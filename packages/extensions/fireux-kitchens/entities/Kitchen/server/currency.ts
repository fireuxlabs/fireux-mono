// packages/extensions/fireux-kitchens/entities/Kitchen/server/currency.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { storedCurrency } from 'fireux-workspace/server/currency'
import { requireKitchenParent } from './parent'

export async function readKitchenCurrency(kitchen: DocumentReference, transaction: Transaction): Promise<string | undefined> {
  const parent = await requireKitchenParent(kitchen, transaction, ['identity', 'currency'])
  return storedCurrency(parent.data()!)
}

export async function checkKitchenAmounts(kitchen: DocumentReference, transaction: Transaction) {
  // An existing amount, even zero, must never acquire a denomination by accident.
  const menus = await transaction.get(kitchen.collection('menus').select('items'))
  for (const menu of menus.docs) {
    const rows = menu.get('items')
    if (!Array.isArray(rows) || rows.some(row => !row || typeof row !== 'object' || Array.isArray(row) ||
      'price' in row || 'options' in row || 'extras' in row)) {
      throw createError({ statusCode: 409, statusMessage: 'Check existing Menu prices before setting the Kitchen currency.' })
    }
  }
  const orders = await transaction.get(kitchen.collection('orders').select().limit(1))
  const finance = await transaction.get(kitchen.collection('shift-entries').where('book', '==', 'finance').select().limit(1))
  if (!orders.empty || !finance.empty) {
    throw createError({ statusCode: 409, statusMessage: 'Check existing orders and finance entries before setting the Kitchen currency.' })
  }
}
