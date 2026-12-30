// packages/extensions/fireux-places/entities/Place/shared/place.model.ts
export type Place = {
  name: string
  description: string
  place_type: 'physical' | 'non_physical'
  slug?: string
  short_name?: string
  short_address?: string
  tagline?: string
}

export type PlaceUpdate = {
  name?: string
  description?: string
  short_name?: string
  tagline?: string
}

export type PlaceRead = Place & {
  id: string
}
