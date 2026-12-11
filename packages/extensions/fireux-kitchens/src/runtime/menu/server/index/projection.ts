import { documentKindFromFile } from 'fireux-core/runtime/server/utils/files/document-kind'
import { readRecordString } from 'fireux-core/runtime/server/utils/records/read'
import type { MenuDirectoryEntry } from '../../models/menu-directory.response.ts'
import { menuSourceFromData } from '../payload/source'
import type { TenantMenuScope } from '../ownership/target-types'
import type { MenuDirectoryContext } from './context'

export type MenuDirectoryDocument = {
  id: string
  data: Record<string, unknown>
}

export function projectMenuDirectoryEntry(
  document: MenuDirectoryDocument,
  scopedKitchen?: TenantMenuScope | null,
  context: MenuDirectoryContext = {}
): MenuDirectoryEntry | null {
  const { id, data } = document
  if (readRecordString(data, 'status') !== 'published') return null
  if (data.audience !== undefined && data.audience !== 'public') return null
  if (!scopedKitchen) return null
  const source = menuSourceFromData(data, {
    kitchenAppId: scopedKitchen.appId,
    kitchenId: scopedKitchen.kitchenId,
    kitchenSlug: scopedKitchen.kitchenSlug,
    kitchenName: context.kitchenName,
    kitchenMenuId: id,
    kitchenMenuSlug: readRecordString(data, 'slug'),
  })
  const directorySource = {
    app_id: source.app_id || '',
    kitchen_id: scopedKitchen.kitchenId,
    menu_id: id,
    menu_slug: readRecordString(data, 'slug'),
    kitchen_slug: scopedKitchen.kitchenSlug,
    ...(context.kitchenName ? { kitchen_name: context.kitchenName } : {}),
  }
  const sortOrder = Number(data.sort_order)
  const attachment =
    data.doc && typeof data.doc === 'object'
      ? (data.doc as Record<string, unknown>)
      : {}
  const kind = data.format === 'document' ? 'doc' : 'menu'
  const fileKind =
    kind === 'doc'
      ? documentKindFromFile({
          fileName: readRecordString(attachment, 'name'),
          contentType: readRecordString(attachment, 'type'),
        })
      : undefined
  const description = readRecordString(data, 'description')
  return {
    id,
    slug: readRecordString(data, 'slug'),
    kind,
    ...(kind === 'doc' && fileKind ? { file_kind: fileKind } : {}),
    name: readRecordString(data, 'name') || id,
    ...(description ? { description } : {}),
    status: 'published',
    ...(Number.isFinite(sortOrder) ? { sort_order: sortOrder } : {}),
    ...(context.kitchen ? { kitchen: context.kitchen } : {}),
    ...(directorySource ? { source: directorySource } : {}),
  }
}
