// projects/fireux/go-qr/server/api/tools/doc/[id].get.ts
import {
  defineEventHandler,
  createError,
  getRouterParam,
} from 'h3'

import { setGoQrToolHeaders } from '../../../utils/goQrTools'
import {
  type GoQrDocToolConfig,
  hasDocToolStorageEndpoints,
  normalizeDocToolConfig,
} from '../../../utils/tools/doc'
import { readToolConfig } from '../../../utils/tools/config-store'

export default defineEventHandler(async (event) => {
  setGoQrToolHeaders(event)

  const { id, config: rawConfig } = await readToolConfig(
    event,
    'doc',
    getRouterParam(event, 'id')
  )
  if (!hasDocToolStorageEndpoints(rawConfig)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Doc tool config is missing consumer storage endpoints.',
    })
  }

  const config = normalizeDocToolConfig(rawConfig) satisfies GoQrDocToolConfig

  return {
    ok: true,
    tool: 'doc',
    id,
    config,
  }
})
