// packages/extensions/fireux-kitchens/entities/Menu/server/read.ts
import type { CollectionReference } from 'firebase-admin/firestore'
import { isNativeMenu } from './manage'

const limit = 50

export async function readKitchenMenus(collection: CollectionReference) {
  const { docs } = await collection.limit(limit + 1).get()
  const rows = docs.slice(0, limit).map((snapshot) => {
    const data: Record<string, unknown> = snapshot.data()
    const { name, description, slug, status, format } = data
    const nativeMenu = isNativeMenu(data)
    return {
      id: snapshot.id,
      nativeMenu,
      name: typeof name === 'string' ? name : '',
      description: typeof description === 'string' && description.trim() ? description.trim() : undefined,
      itemCount: nativeMenu ? data.items.length : undefined,
      slug: typeof slug === 'string' ? slug : undefined,
      status: status === 'draft' || status === 'published' || status === 'archived' ? status : undefined,
      format: format === 'interactive' || format === 'document' ? format : undefined,
    } as const
  })

  return { rows, truncated: docs.length > limit }
}
