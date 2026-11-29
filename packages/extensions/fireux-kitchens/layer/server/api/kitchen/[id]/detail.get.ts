import { defineEventHandler } from 'h3'
import { requireKitchenRead } from '../../../kitchen/require-read'

export default defineEventHandler(async (event) => {
  const { kitchen } = await requireKitchenRead(event)
  return kitchen
})
