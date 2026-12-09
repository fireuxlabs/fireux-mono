import { readBusinessWorkspace } from '../../../../entities/Business/server/workspace'
export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  return readBusinessWorkspace(event)
})
