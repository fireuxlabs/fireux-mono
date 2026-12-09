// packages/extensions/fireux-kitchens/entities/Kitchen/records/Order/server/submit-collection.ts
import { createHash } from 'node:crypto'
import type { Firestore } from 'firebase-admin/firestore'
import { FieldValue } from 'firebase-admin/firestore'
import { isItemPrice } from 'fireux-core/item'
import { createError } from 'h3'
import { collectionServiceId } from '../../Service/shared/collection'
import { collectionReference } from '../../Service/server/collection'
import { readCollectionOrderInput } from './collection-input'
import { eligibleKitchenItem } from '../../Item/server/read'
import { requireCollectionMenu } from './collection-menu'

export type CollectionOrderSubmission = {
  order: {
    id: string
    number: string
    channel: 'website'
    fulfilment: 'collection'
    lines: Array<{ id: string; item: { id: string; name: string }; quantity: number; unit_code: string }>
    customer: ReturnType<typeof readCollectionOrderInput>['customer']
  }
  state: 'received' | 'accepted' | 'declined' | 'preparing' | 'ready' | 'completed'
  revision: number
  message: string
  estimate_minutes: number | null
  pricing?: {
    currency: string
    total: number
    lines: Array<{ line_id: string; unit_price: number; total: number }>
  }
}

export async function submitCollectionOrder(db: Firestore, kitchenId: string, input: unknown) {
  const { requestId, menuId, currency, customer, items } = readCollectionOrderInput(input)
  const fingerprint = createHash('sha256').update(JSON.stringify({ menuId, currency, customer, items })).digest('hex')
  const kitchen = db.collection('kitchens').doc(kitchenId)
  const id = `collection-${requestId}`
  const reference = kitchen.collection('submitted-orders').doc(id)
  const counter = kitchen.collection('order-counters').doc('sequence')

  return db.runTransaction(async (tx) => {
    const existing = await tx.get(reference)
    if (existing.exists) {
      if (existing.get('fingerprint') !== fingerprint || existing.get('service_id') !== collectionServiceId) {
        throw createError({ statusCode: 409, statusMessage: 'This order reference has already been used.' })
      }
      return { number: String(existing.get('order.number')) }
    }

    const [root, offering, menuDoc, sequence, ...records] = await tx.getAll(
      kitchen, collectionReference(kitchen), kitchen.collection('menus').doc(menuId), counter,
      ...items.map(item => kitchen.collection('items').doc(item.itemId)),
    )
    const menu = requireCollectionMenu(root?.data(), offering?.data(), menuId, menuDoc?.data())
    if (root?.get('currency') !== currency) {
      throw createError({ statusCode: 409, statusMessage: 'The Menu currency changed. Refresh and review your basket.' })
    }

    let totalCents = 0
    const pricingLines: NonNullable<CollectionOrderSubmission['pricing']>['lines'] = []
    const lines = items.map(({ itemId, quantity, price }, index) => {
      const placement = menu.items.find(item => item.item_id === itemId)
      if (!placement || placement.status === 'archived' || typeof placement.name !== 'string' || !placement.name.trim() ||
        !isItemPrice(placement.price) || !eligibleKitchenItem(records[index]?.data(), kitchenId)) {
        throw createError({ statusCode: 409, statusMessage: 'An Item is no longer available. Refresh and review your basket.' })
      }
      if (placement.price !== price) {
        throw createError({ statusCode: 409, statusMessage: 'A Menu price changed. Refresh and review your basket.' })
      }
      const lineCents = Math.round(placement.price * 100) * quantity
      totalCents += lineCents
      if (!Number.isSafeInteger(totalCents)) throw createError({ statusCode: 400, statusMessage: 'The order total is too large.' })
      pricingLines.push({ line_id: itemId, unit_price: placement.price, total: lineCents / 100 })
      return { id: itemId, item: { id: itemId, name: placement.name }, quantity, unit_code: 'EA' }
    })

    const next = sequence?.exists ? Number(sequence.get('value')) + 1 : 1
    if (!Number.isSafeInteger(next) || next < 1) {
      throw createError({ statusCode: 409, statusMessage: 'Order numbering is unavailable.' })
    }
    const number = String(next)
    const submission: CollectionOrderSubmission = {
      order: { id, number, channel: 'website', fulfilment: 'collection', lines, customer },
      state: 'received',
      revision: 1,
      message: '',
      estimate_minutes: null,
      pricing: { currency, total: totalCents / 100, lines: pricingLines },
    }
    tx.set(counter, { value: next }, { merge: true })
    tx.create(reference, {
      ...submission,
      kitchen_id: kitchenId,
      source_app_id: 'misebox-app',
      service_id: collectionServiceId,
      menu_id: menuId,
      timing: 'asap',
      payment: 'on_collection',
      fingerprint,
      created: { at: FieldValue.serverTimestamp() },
    })
    return { number }
  })
}
