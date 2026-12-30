// packages/extensions/fireux-places/entities/Place/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import type { PlaceRead } from '../shared/place.model'

const fields = ['name', 'about', 'place_type', 'slug', 'short_name', 'short_address', 'tagline']

export function toPlaceRead(doc: DocumentSnapshot): PlaceRead | undefined {
  const { name, about, place_type, slug, short_name, short_address, tagline } = doc.data() ?? {}
  if (!isFirestoreDocumentId(doc.id) || typeof name !== 'string' || !name.trim() ||
    (place_type !== 'physical' && place_type !== 'non_physical')) return

  return {
    id: doc.id,
    name: name.trim(),
    description: typeof about === 'string' ? about.trim() : '',
    place_type,
    ...(typeof slug === 'string' && { slug }),
    ...(typeof short_name === 'string' && { short_name }),
    ...(typeof short_address === 'string' && { short_address }),
    ...(typeof tagline === 'string' && { tagline }),
  }
}

export const {
  readCollection: readPlaceCollection,
  readDetail: readPlaceDetail,
} = createEntityReader('places', fields, toPlaceRead)
