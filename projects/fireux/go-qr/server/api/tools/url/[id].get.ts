// projects/fireux/go-qr/server/api/tools/url/[id].get.ts
import { defineEventHandler, getRouterParam } from 'h3'

import { setGoQrToolHeaders } from '../../../utils/goQrTools'
import { readToolConfig } from '../../../utils/tools/config-store'
import {
  type GoQrUrlToolConfig,
  normalizeUrlToolConfig,
} from '../../../utils/tools/url'

export default defineEventHandler(async (event) => {
  setGoQrToolHeaders(event)

  const { id, config: rawConfig } = await readToolConfig(
    event,
    'url',
    getRouterParam(event, 'id')
  )
  const config = normalizeUrlToolConfig(rawConfig) satisfies GoQrUrlToolConfig

  return {
    ok: true,
    tool: 'url',
    id,
    config,
  }
})
