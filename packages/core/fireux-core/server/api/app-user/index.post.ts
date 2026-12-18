// packages/core/fireux-core/server/api/app-user/index.post.ts
import { defineEventHandler, setResponseHeader } from 'h3'
import { createAppUser } from '../../../entities/AppUser/server/create'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  return createAppUser(event)
})
