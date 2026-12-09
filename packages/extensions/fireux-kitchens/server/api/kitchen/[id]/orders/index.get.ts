// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/orders/index.get.ts
import { defineEventHandler } from 'h3'
import { requireManagedKitchen } from '../../../../../entities/Kitchen/server/require-read'
import type { CollectionOrderSubmission } from '../../../../../entities/Kitchen/records/Order/server/submit-collection'
import { collectionServiceId } from '../../../../../entities/Kitchen/records/Service/shared/collection'

export default defineEventHandler(async (event) => {
  const { reference } = await requireManagedKitchen(event)
  const submitted = await reference.collection('submitted-orders').orderBy('created.at', 'desc').limit(51).get()
  return {
    orders: submitted.docs.slice(0, 50).flatMap((row) => {
      const record = row.data()
      if (record.service_id !== collectionServiceId || record.kitchen_id !== reference.id) return []
      const { order, pricing, state } = record as CollectionOrderSubmission
      return [{ order, pricing, state, receivedAt: row.get('created.at')?.toDate().toISOString() as string | undefined }]
    }),
    truncated: submitted.size > 50,
  }
})
