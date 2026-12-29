// projects/fireux/go-qr/server/api/tools/doc/index.post.ts
import {
  createError,
  defineEventHandler,
  readBody,
} from 'h3'
import { setGoQrToolHeaders } from '../../../utils/goQrTools'
import {
  hasDocToolStorageEndpoints,
  normalizeDocToolConfig,
} from '../../../utils/tools/doc'
import { createToolConfig } from '../../../utils/tools/config-store'

export default defineEventHandler(async (event) => {
  setGoQrToolHeaders(event)

  const body = await readBody(event).catch(() => ({}))
  if (!hasDocToolStorageEndpoints(body)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Doc tool consumers must provide their own create and availability endpoints.',
    })
  }

  const config = normalizeDocToolConfig(body)
  return createToolConfig(event, 'doc', config)
})
