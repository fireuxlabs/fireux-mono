// packages/extensions/fireux-workspace/server/create.ts
import type { Transaction } from 'firebase-admin/firestore'
import { createAppUser } from 'fireux-core/server/app-user/create'
import { createError, type H3Event } from 'h3'
import { readWorkspace, requireWorkspaceBinding } from './read'

export function prepareCreation(event: H3Event, uid: string, type: string) {
  const binding = requireWorkspaceBinding(event)
  if (binding.type !== type || !binding.canCreate) throw createError({ statusCode: 403 })

  return async (transaction: Transaction, input: unknown) => {
    const { app, member, refs } = await readWorkspace(event, uid, transaction)
    let fields
    if (input === undefined) {
      // A second first-use request sees the committed reference when Firestore retries.
      if (refs.length) return
      fields = { name: 'My ' + type[0]!.toUpperCase() + type.slice(1), description: '' }
    } else {
      // Only Project already supports additional named records for participants.
      if (type !== 'project') throw createError({ statusCode: 400 })
      const body = input as { name?: unknown; description?: unknown } | null
      if (!body?.name) throw createError({ statusCode: 400 })
      if (!member) throw createError({ statusCode: 403 })
      fields = { name: body.name, description: body.description ?? '' }
    }

    return {
      input: fields,
      attach(id: string) {
        const myWorkspaces = [...refs, { type, id }]
        if (member) transaction.update(member.ref, { myWorkspaces })
        else createAppUser(transaction, app, uid, { myWorkspaces })
      },
    }
  }
}
