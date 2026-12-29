// projects/fireux/go-qr/server/api/tools/text/[id].get.ts
import { defineEventHandler, getRouterParam } from 'h3'

import { setGoQrToolHeaders } from '../../../utils/goQrTools'
import { readToolConfig } from '../../../utils/tools/config-store'
import {
  type GoQrTextToolConfig,
  normalizeTextToolConfig,
} from '../../../utils/tools/text'

export default defineEventHandler(async (event) => {
  setGoQrToolHeaders(event)

  const { id, config: rawConfig } = await readToolConfig(
    event,
    'text',
    getRouterParam(event, 'id')
  )
  const config = normalizeTextToolConfig(rawConfig) satisfies GoQrTextToolConfig

  return {
    ok: true,
    tool: 'text',
    id,
    config,
  }
})
