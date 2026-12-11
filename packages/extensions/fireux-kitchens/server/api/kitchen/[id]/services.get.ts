// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/services.get.ts
import { createError, defineEventHandler } from 'h3'
import { hasMiseboxKitchenWorkspace } from '../../../../entities/Kitchen/server/read-scope'
import { requireKitchenRead } from '../../../../entities/Kitchen/server/require-read'

export default defineEventHandler(async (event) => {
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen Services are unavailable for this App' })
  }

  const { reference, kitchen } = await requireKitchenRead(event)
  const offerings = await reference.collection('offerings')
    .select('kind', 'enabled', 'menu_ids', 'interactions')
    .get()
  const rows = offerings.docs.map((offering) => {
    const { kind, enabled, menu_ids, interactions } = offering.data()
    return {
      id: offering.id,
      kind: typeof kind === 'string' ? kind : undefined,
      enabled: enabled === true,
      menuIds: Array.isArray(menu_ids) ? menu_ids.filter(isFirestoreDocumentId) : [],
      interactions: Array.isArray(interactions)
        ? interactions.flatMap((entry: unknown) => {
            if (!entry || typeof entry !== 'object' || !('type' in entry) || typeof entry.type !== 'string') return []
            return [{ type: entry.type, enabled: 'enabled' in entry && entry.enabled === true }]
          })
        : [],
    }
  })

  const menuIds = [...new Set(rows.flatMap(service => service.menuIds))]
  const menus = reference.collection('menus')
  const snapshots = menuIds.length ? await reference.firestore.getAll(...menuIds.map(id => menus.doc(id))) : []
  const linkedMenus = snapshots.flatMap((snapshot) => {
    const name = snapshot.get('name')
    return typeof name === 'string' && name.trim() ? [{ id: snapshot.id, name }] : []
  })
  return { kitchenName: kitchen.name, rows, linkedMenus }
})
