// projects/fireux/go-qr/server/api/tools/text/index.post.ts
import { defineEventHandler, readBody } from 'h3'
import { setGoQrToolHeaders } from '../../../utils/goQrTools'
import { createToolConfig } from '../../../utils/tools/config-store'
import { normalizeTextToolConfig } from '../../../utils/tools/text'

export default defineEventHandler(async (event) => {
  setGoQrToolHeaders(event)

  const body = await readBody(event).catch(() => ({}))
  const config = normalizeTextToolConfig(body)

  return createToolConfig(event, 'text', config)
})
