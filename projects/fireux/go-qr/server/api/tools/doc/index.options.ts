// projects/fireux/go-qr/server/api/tools/doc/index.options.ts
import {
  defineEventHandler,
  setResponseStatus,
} from 'h3'
import { setGoQrToolHeaders } from '../../../utils/goQrTools'

export default defineEventHandler((event) => {
  setGoQrToolHeaders(event)
  setResponseStatus(event, 204)
  return null
})
