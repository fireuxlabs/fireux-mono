import { defineEventHandler, readBody, setResponseHeader } from 'h3'
import { portfolioContext } from '../../../../entities/Portfolio/server/context'
export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  return portfolioContext(event, await readBody(event), true)
})
