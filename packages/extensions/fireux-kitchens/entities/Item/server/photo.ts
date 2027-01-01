// packages/extensions/fireux-kitchens/entities/Item/server/photo.ts
import { randomUUID } from 'node:crypto'
import type { DocumentReference } from 'firebase-admin/firestore'
import { decodePng } from 'fireux-workspace/server/image'
import { createError, type H3Event } from 'h3'
import { itemPortrait, type ItemPhoto, type ItemRead, type ItemUpdate } from '../shared/item.model'

function portrait(event: H3Event, item: DocumentReference, revision: string) {
  requireFirebaseEmulators(event)
  const path = [item.firestore.databaseId, ...item.path.split('/')].map(encodeURIComponent).join('/')
  return useStorageBucket(event).file(`${path}/${revision}.webp`)
}

export async function readPortrait(event: H3Event, item: DocumentReference, revision: string) {
  const [bytes] = await portrait(event, item, revision).download()
  return `data:image/webp;base64,${bytes.toString('base64')}`
}

export async function saveItemPhoto(
  event: H3Event, item: DocumentReference, current: ItemRead, photo: NonNullable<ItemUpdate['photo']>,
  commit: (image: ItemPhoto | null) => Promise<ItemRead>,
) {
  if (!photo || typeof photo !== 'object' || Object.keys(photo).length !== 2) throw createError({ statusCode: 400 })
  if (photo.expected !== (current.imageRevision ?? current.image ?? null)) throw createError({ statusCode: 409 })
  const previous = current.imageRevision && portrait(event, item, current.imageRevision)
  let image: ItemPhoto | null = null
  let bytes: Buffer | undefined
  if (photo.png !== null) {
    if (typeof photo.png !== 'string' || photo.png.length > 8 * 1024 * 1024) throw createError({ statusCode: 400 })
    const { width, height } = itemPortrait
    const { canvas, createCanvas } = await decodePng(Buffer.from(photo.png, 'base64'), width, height)
    if (canvas.width !== width || canvas.height !== height) throw createError({ statusCode: 400 })
    const small = createCanvas(192, 240)
    small.getContext('2d').drawImage(canvas, 0, 0, small.width, small.height)
    const thumbnail = `data:image/webp;base64,${(await small.encode('webp', 72)).toString('base64')}`
    if (thumbnail.length > 32768) throw createError({ statusCode: 413 })
    image = { revision: randomUUID(), thumbnail }
    bytes = await canvas.encode('webp', 90)
  } else if (!current.image) throw createError({ statusCode: 409 })

  const upload = image && portrait(event, item, image.revision)
  let saved
  try {
    if (upload && bytes) {
      await upload.save(bytes, {
        resumable: false, preconditionOpts: { ifGenerationMatch: 0 },
        metadata: { contentType: 'image/webp', cacheControl: 'private, no-store' },
      })
    }
    saved = await commit(image)
  } catch (cause) {
    // Retain a revision if the transaction succeeded but its response was lost.
    const collision = cause instanceof Error && 'code' in cause && cause.code === 412
    if (upload && !collision && (await item.get()).get('image.revision') !== image?.revision) {
      await upload.delete({ ignoreNotFound: true })
    }
    throw cause
  }
  if (previous) {
    try {
      await previous.delete({ ignoreNotFound: true })
    } catch (error) {
      const code = error instanceof Error && 'code' in error ? error.code : undefined
      console.warn('[Item] Previous photo cleanup failed after save', typeof code === 'number' ? code : 'unknown')
    }
  }
  return saved
}
