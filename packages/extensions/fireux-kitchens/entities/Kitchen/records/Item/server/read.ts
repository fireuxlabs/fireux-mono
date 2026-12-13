// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/read.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { projectItem } from '../shared/item.model'

export async function readItemCollection(reference: DocumentReference) {
  const items = await reference.collection('items').get()
  return {
    rows: items.docs.map(snapshot => projectItem(snapshot.id, snapshot.data())),
  }
}

export async function readItemDetail(reference: DocumentReference, id: string) {
  const item = await reference.collection('items').doc(id).get()
  const fields = item.data()
  return fields ? projectItem(item.id, fields) : null
}
