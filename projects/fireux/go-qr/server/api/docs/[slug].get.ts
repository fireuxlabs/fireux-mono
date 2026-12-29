// projects/fireux/go-qr/server/api/docs/[slug].get.ts
import {
  defineEventHandler,
  setResponseHeader,
  createError,
  getRouterParam,
} from 'h3'

import { readGoQrDocRecord, serializeGoQrDocRecord } from '../../utils/goQrDocs'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')

  const record = await readGoQrDocRecord(event, getRouterParam(event, 'slug') || '')

  if (!record) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Go QR document not found.',
    })
  }

  return serializeGoQrDocRecord(record)
})
