// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/orders/index.get.ts
import { defineEventHandler } from 'h3'
import { requireKitchenDevelopmentWrite } from '../../../../kitchen/development-write'
import type { OrderSubmission } from '../../../../../src/runtime/kitchen/records/order-submission'
import { collectionServiceId } from '../../../../../shared/Kitchen/records/Service/collection'

export default defineEventHandler(async (event) => {
  const { reference } = await requireKitchenDevelopmentWrite(event)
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
