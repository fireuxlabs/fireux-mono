import { defineEventHandler, setResponseHeader } from 'h3'
import { readEcosystemDetail } from '../../../entities/Ecosystem/server/read'
import { getRuntimeFirebase } from '../../utils/firebase-admin'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const ecosystemId = useRuntimeConfig(event).fireux.ecosystemId.trim()
  const { db } = getRuntimeFirebase(event)
  return readEcosystemDetail(db, ecosystemId)
})
