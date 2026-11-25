import { defineEventHandler, getRouterParam, setResponseHeader } from 'h3'
import { readAppDetail } from 'fireux-core/runtime/app/server/detail/read'
import { appFirestore } from '../../utils/app-firestore'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const { db, ecosystemId } = appFirestore(event)
  const item = await readAppDetail(db, ecosystemId, getRouterParam(event, 'id', { decode: true }))
  return { ok: true, generatedAt: new Date().toISOString(), item }
})
