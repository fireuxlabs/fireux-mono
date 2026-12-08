// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/orders/index.get.ts
import { defineEventHandler } from 'h3'
import { requireManagedKitchen } from '../../../../kitchen/require-read'
import type { OrderSubmission } from '../../../../../src/runtime/kitchen/records/order-submission'
import { collectionServiceId } from '../../../../../shared/Kitchen/records/Service/collection'

export default defineEventHandler(async (event) => {
  const { reference } = await requireManagedKitchen(event)
  const submitted = await reference.collection('submitted-orders').orderBy('created.at', 'desc').limit(51).get()
  return {
    orders: submitted.docs.slice(0, 50).flatMap((row) => {
      const record = row.data()
      if (record.service_id !== collectionServiceId || record.kitchen_id !== reference.id) return []
      const { order, pricing, state } = record as OrderSubmission
      return [{ order, pricing, state, receivedAt: row.get('created.at')?.toDate().toISOString() as string | undefined }]
    }),
    truncated: submitted.size > 50,
  }
})
