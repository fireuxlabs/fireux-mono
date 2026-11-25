import { defineEventHandler, setResponseHeader } from 'h3'
import { readEcosystemDetail } from '../ecosystem/detail/read'
import { getRuntimeFirestore } from '../utils/firebase-admin'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const ecosystemId = useRuntimeConfig(event).fireux.ecosystemId.trim()
  return readEcosystemDetail(getRuntimeFirestore(event), ecosystemId)
})
