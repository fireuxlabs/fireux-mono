import type { App } from 'fireux-core/runtime/app/models/model'
import { readAppDocument } from 'fireux-core/runtime/app/utils/readApp'
import { PLATFORM_APP_TARGETS } from '../config/platform-directory-targets'
import { getFirestoreProjectDb } from './firebase-admin'

/** Read published Apps across configured databases. Counts require complete results. */
export async function readPlatformApps(
  options: { requireComplete?: boolean } = {}
): Promise<App[]> {
  const outcomes = await Promise.allSettled(
    PLATFORM_APP_TARGETS.map(async (target) => {
      const db = await getFirestoreProjectDb(
        target.projectId,
        target.databaseId
      )
      const snapshot = await db.collection('apps').get()
      return snapshot.docs.flatMap((document) => {
        const app = readAppDocument(document.data(), document.id)
        return app?.status === 'active' ? [app] : []
      })
    })
  )
  const collections = outcomes.flatMap((outcome) =>
    outcome.status === 'fulfilled' ? [outcome.value] : []
  )
  const failures = PLATFORM_APP_TARGETS.flatMap((target, index) => {
    const outcome = outcomes[index]
    return outcome?.status === 'rejected'
      ? [
          {
            target: target.key,
            reason:
              outcome.reason instanceof Error
                ? outcome.reason.message
                : String(outcome.reason),
          },
        ]
      : []
  })

  if (failures.length && (options.requireComplete || !collections.length)) {
    throw new AggregateError(
      outcomes.flatMap((outcome) =>
        outcome.status === 'rejected' ? [outcome.reason] : []
      ),
      collections.length
        ? 'Platform App results are incomplete.'
        : 'Every platform App source failed.'
    )
  }
  if (failures.length) {
    console.warn('[platform-apps] Some App sources were unavailable.', failures)
  }

  const apps = collections.flat()
  const ids = new Set<string>()
  for (const app of apps) {
    if (ids.has(app.id))
      throw new Error(`Duplicate canonical App id: ${app.id}`)
    ids.add(app.id)
  }
  return apps.sort((left, right) => left.id.localeCompare(right.id))
}

export async function readPlatformApp(appId: string): Promise<App | null> {
  const id = String(appId || '').trim()
  if (!id || id.includes('/')) return null
  const matches = await Promise.all(
    PLATFORM_APP_TARGETS.map(async (target) => {
      const db = await getFirestoreProjectDb(
        target.projectId,
        target.databaseId
      )
      const snapshot = await db.collection('apps').doc(id).get()
      return snapshot.exists
        ? readAppDocument(snapshot.data(), snapshot.id)
        : null
    })
  )
  const apps = matches.filter((app): app is App => Boolean(app))
  if (apps.length > 1) throw new Error(`Duplicate canonical App id: ${id}`)
  return apps[0]?.status === 'active' ? apps[0] : null
}
