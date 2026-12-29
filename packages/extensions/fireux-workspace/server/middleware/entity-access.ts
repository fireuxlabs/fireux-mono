// packages/extensions/fireux-workspace/server/middleware/entity-access.ts
import type { Transaction } from 'firebase-admin/firestore'
import { createError, defineEventHandler } from 'h3'
import { prepareCreation } from '../create'
import { readWorkspace, requireWorkspaceBinding } from '../read'

// Only explicit creation may establish a reference. Recheck existing access on every edit.
export default defineEventHandler((event) => {
  event.context.authorizeEntity = (uid: string, type: string, action: string) => {
    if (action === 'create') return prepareCreation(event, uid, type)
    if (action !== 'list' && action !== 'read' && action !== 'edit') throw createError({ statusCode: 403 })
    if (requireWorkspaceBinding(event).type !== type) throw createError({ statusCode: 404 })

    return async (transaction?: Transaction) => {
      const { refs } = await readWorkspace(event, uid, transaction)
      return [...new Set(refs.filter(ref => ref.type === type).map(ref => ref.id))]
    }
  }
})
