// projects/fireux/go-qr/server/api/tools/url/index.post.ts
import { defineEventHandler, readBody } from 'h3'
import { setGoQrToolHeaders } from '../../../utils/goQrTools'
import { createToolConfig } from '../../../utils/tools/config-store'
import { normalizeUrlToolConfig } from '../../../utils/tools/url'

export default defineEventHandler(async (event) => {
  setGoQrToolHeaders(event)

  const body = await readBody(event).catch(() => ({}))
  const config = normalizeUrlToolConfig(body)

  return createToolConfig(event, 'url', config)
})
