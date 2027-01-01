import type { normalizeBusiness } from './normalize-business'
import type { Place } from 'fireux-places/runtime/place/models/place.model'

type BusinessDirectoryEntry = NonNullable<ReturnType<typeof normalizeBusiness>>

export const BUSINESS_DIRECTORY_PAGE_SIZE = 24
export const BUSINESS_DIRECTORY_MAX_PAGE_SIZE = 50
export const BUSINESS_DIRECTORY_SCAN_BATCH_SIZE = 50
export const BUSINESS_DIRECTORY_MAX_SCAN_SIZE = 200

export type BusinessDirectoryPage = {
  businesses: BusinessDirectoryEntry[]
  places: Place[]
  nextCursor?: string
}

export type BusinessDetailResponse = {
  business: BusinessDirectoryEntry
  place: Place | null
}
