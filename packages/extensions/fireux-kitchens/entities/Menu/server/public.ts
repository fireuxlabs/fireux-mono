// packages/extensions/fireux-kitchens/entities/Menu/server/public.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function readPublicMenu(_db: Firestore, _kitchenId: string, _menuId: string) {
  throw createError({ statusCode: 503, statusMessage: 'Public Menu acquisition is unavailable.' })
}
