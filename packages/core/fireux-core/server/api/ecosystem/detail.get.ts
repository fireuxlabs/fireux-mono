import { defineEventHandler, setResponseHeader } from 'h3'
import { readEcosystemDetail } from '../../../entities/Ecosystem/server/read'
import { useFirestoreServer } from '../../utils/useFirestoreServer'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const ecosystemId = useRuntimeConfig(event).fireux?.ecosystemId?.trim() ?? ''
  const db = useFirestoreServer(event)
  return readEcosystemDetail(db, ecosystemId)
})
