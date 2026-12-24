// packages/extensions/fireux-kitchens/server/api/public-menu/index.get.ts
import { defineEventHandler } from 'h3'
import { readDiscoverableMenus, requireMenuHost } from '../../../entities/Menu/server/public'

export default defineEventHandler((event) => {
  requireMenuHost(event)
  return readDiscoverableMenus(event)
})
