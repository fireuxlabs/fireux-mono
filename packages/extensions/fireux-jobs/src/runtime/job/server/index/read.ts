// packages/extensions/fireux-jobs/src/runtime/job/server/index/read.ts
import { isJobDirectoryCandidate } from '../../../../../entities/Job/server/scope'
import { FieldPath } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { getRuntimeFirestore } from 'fireux-core/runtime/server/utils/getRuntimeFirestore'
import { isFirestoreDocumentId } from 'fireux-core/runtime/server/utils/ids/path'
import { BusinessStorage } from 'fireux-businesses/entities/Business/shared/business.entity'
import {
  JOB_DIRECTORY_MAX_PAGE_SIZE,
  JOB_DIRECTORY_MAX_SCAN_SIZE,
  JOB_DIRECTORY_PAGE_SIZE,
  JOB_DIRECTORY_SCAN_BATCH_SIZE,
  type JobDirectoryPage,
} from '../../models/job-collection.model.ts'
import {
  projectJobDirectoryEntry,
  readJobReadScope,
} from '../identity/read.ts'

const text = (value: unknown) => String(value ?? '').trim()

const pageSize = (value: unknown) => {
  const size = Number(value)
  return Number.isInteger(size) && size > 0
    ? Math.min(size, JOB_DIRECTORY_MAX_PAGE_SIZE)
    : JOB_DIRECTORY_PAGE_SIZE
}

const encodeCursor = (value: string) =>
  Buffer.from(value, 'utf8').toString('base64url')

const decodeCursor = (value: unknown) => {
  const cursor = text(value)
  if (!cursor || !/^[A-Za-z0-9_-]+$/.test(cursor)) return ''

  try {
    const id = Buffer.from(cursor, 'base64url').toString('utf8')
    return isFirestoreDocumentId(id) && encodeCursor(id) === cursor ? id : ''
  } catch {
    return ''
  }
}

/**
 * Canonical bounded Job directory reader shared by JSON and sitemap transport.
 * No caller may discover Job ids through a weaker visibility-only query.
 */
export async function readJobDirectoryPage(
  event: H3Event,
  input: { cursor?: unknown; limit?: unknown } = {}
): Promise<JobDirectoryPage> {
  const scope = readJobReadScope(event)
  if (scope.categoryScope === 'allowlist' && !scope.categories.size) {
    return { items: [] }
  }

  const limit = pageSize(input.limit)
  const requestedCursor = text(input.cursor)
  const cursor = decodeCursor(requestedCursor)
  if (requestedCursor && !cursor) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Job cursor is invalid.',
    })
  }

  const db = getRuntimeFirestore()
  const items: JobDirectoryPage['items'] = []
  let afterId = cursor
  let scanned = 0
  let nextCursor = ''
  let exhausted = false

  while (
    items.length < limit &&
    scanned < JOB_DIRECTORY_MAX_SCAN_SIZE &&
    !exhausted
  ) {
    const scanLimit = Math.min(
      JOB_DIRECTORY_SCAN_BATCH_SIZE,
      JOB_DIRECTORY_MAX_SCAN_SIZE - scanned
    )
    let jobsQuery = db
      .collection('jobs')
      .orderBy(FieldPath.documentId())
      .limit(scanLimit)
    if (afterId) jobsQuery = jobsQuery.startAfter(afterId)

    const snapshot = await jobsQuery.get().catch(() => {
      throw createError({
        statusCode: 503,
        statusMessage: 'Job directory could not be read.',
      })
    })
    if (snapshot.empty) {
      exhausted = true
      break
    }

    const candidates = snapshot.docs.filter((document) =>
      isJobDirectoryCandidate(document.id, document.data() || {}, scope)
    )
    const businessIds = Array.from(
      new Set(
        candidates
          .map((document) => text(document.data()?.business_id))
          .filter(isFirestoreDocumentId)
      )
    )
    const placeIds = Array.from(
      new Set([
        ...candidates
          .map((document) => text(document.data()?.place_id))
          .filter(isFirestoreDocumentId),
      ])
    )
    const sourceAppIds = Array.from(
      new Set(
        candidates
          .map((document) => text(document.data()?.source_app_id))
          .filter(isFirestoreDocumentId)
      )
    )
    const [businesses, places, sourceApps] = await Promise.all([
      businessIds.length
        ? db.getAll(
            ...businessIds.map((id) =>
              db.collection(BusinessStorage.collection).doc(id)
            )
          )
        : Promise.resolve([]),
      placeIds.length
        ? db.getAll(
            ...placeIds.map((id) =>
              db.collection('places').doc(id)
            )
          )
        : Promise.resolve([]),
      sourceAppIds.length
        ? db.getAll(
            ...sourceAppIds.map((id) =>
              db.collection('apps').doc(id)
            )
          )
        : Promise.resolve([]),
    ]).catch(() => {
      throw createError({
        statusCode: 503,
        statusMessage: 'Job directory relationships could not be read.',
      })
    })
    const businessesById = new Map(
      businesses.map((document) => [document.id, document])
    )
    const placesById = new Map(
      places.map((document) => [document.id, document])
    )
    const sourceAppsById = new Map(
      sourceApps.map((document) => [document.id, document])
    )

    for (const [index, document] of snapshot.docs.entries()) {
      scanned += 1
      afterId = document.id
      const data = document.data() || {}
      const businessId = text(data.business_id)
      const placeId = text(data.place_id)
      const sourceAppId = text(data.source_app_id)
      let item: JobDirectoryPage['items'][number] | null = null
      try {
        item = projectJobDirectoryEntry(document.id, data, scope, {
          business: businessesById.get(businessId)?.data() || {},
          place: placesById.get(placeId)?.data() || {},
          sourceApp: sourceAppsById.get(sourceAppId)?.data() || {},
        })
      } catch {
        throw createError({
          statusCode: 503,
          statusMessage: 'The Job directory contains an invalid published Job.',
        })
      }
      if (item) items.push(item)

      if (items.length >= limit) {
        const unprocessedInBatch = index < snapshot.docs.length - 1
        if (unprocessedInBatch || snapshot.docs.length === scanLimit) {
          nextCursor = encodeCursor(afterId)
        } else {
          nextCursor = ''
          exhausted = true
        }
        break
      }
    }

    if (items.length >= limit) break
    if (snapshot.docs.length < scanLimit) {
      exhausted = true
    } else {
      nextCursor = encodeCursor(afterId)
    }
  }

  return {
    items,
    ...(!exhausted && nextCursor ? { nextCursor } : {}),
  }
}
