// packages/extensions/fireux-workspace/server/middleware/entity-access.ts
import type { Transaction } from 'firebase-admin/firestore'
import { createError, defineEventHandler } from 'h3'
import { readWorkspace, requireWorkspaceBinding } from '../read'

// Existing references admit reads and edits only. Recheck them inside each write.
export default defineEventHandler((event) => {
  event.context.authorizeEntity = (uid: string, type: string, action: string) => {
    if (action !== 'list' && action !== 'read' && action !== 'edit') throw createError({ statusCode: 403 })
    if (requireWorkspaceBinding(event).type !== type) throw createError({ statusCode: 404 })

    return async (transaction?: Transaction) => {
      const { refs } = await readWorkspace(event, uid, transaction)
      return [...new Set(refs.filter(ref => ref.type === type).map(ref => ref.id))]
    }
  }
})
