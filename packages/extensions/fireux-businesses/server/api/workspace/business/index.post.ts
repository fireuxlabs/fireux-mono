import { completeBusinessOnboarding } from '../../../../entities/Business/server/create'
export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  return completeBusinessOnboarding(event, await readBody(event))
})
