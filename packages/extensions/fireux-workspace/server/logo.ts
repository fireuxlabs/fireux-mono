// packages/extensions/fireux-workspace/server/logo.ts
import { randomUUID } from 'node:crypto'
import { FieldValue, type Transaction } from 'firebase-admin/firestore'
import { getStorage } from 'firebase-admin/storage'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { createError, getHeader, getQuery, getRouterParam, readRawBody, setResponseHeader, type H3Event } from 'h3'
import type { WorkspaceLogo } from '../shared/entity'

function logoBucket(event: H3Event) {
  requireFirebaseEmulators(event)
  const host = '127.0.0.1:28193'
  const { FIREBASE_STORAGE_EMULATOR_HOST, STORAGE_EMULATOR_HOST } = process.env
  const config = useRuntimeConfig(event).firebase
  const name = `${config.projectId}.firebasestorage.app`
  if (FIREBASE_STORAGE_EMULATOR_HOST !== host ||
    (STORAGE_EMULATOR_HOST !== undefined && STORAGE_EMULATOR_HOST !== `http://${host}`) ||
    ('storageBucket' in config && config.storageBucket !== name)) throw createError({ statusCode: 503 })

  const app = getFirebaseAdminApp(event)
  if (app.options.storageBucket && app.options.storageBucket !== name) throw createError({ statusCode: 503 })
  const bucket = getStorage(app).bucket(name)
  if (bucket.storage.apiEndpoint !== `http://${host}`) throw createError({ statusCode: 503 })
  return bucket
}

async function readPng(event: H3Event) {
  if (getHeader(event, 'content-type') !== 'image/png') throw createError({ statusCode: 415 })
  const size = Number(getHeader(event, 'content-length'))
  if (!Number.isInteger(size) || size < 45 || size > 1024 * 1024) throw createError({ statusCode: 413 })
  const input = await readRawBody(event, false)
  if (input?.length !== size || input.subarray(0, 16).toString('hex') !== '89504e470d0a1a0a0000000d49484452' ||
    input.subarray(-12).toString('hex') !== '0000000049454e44ae426082') throw createError({ statusCode: 400 })
  const width = input.readUInt32BE(16)
  const height = input.readUInt32BE(20)
  if (!width || !height || width > 1024 || height > 1024) throw createError({ statusCode: 400 })

  // Decode only bounded PNGs and keep the pixels, never embedded files or metadata.
  const { createCanvas, loadImage } = await import('@napi-rs/canvas')
  const image = await loadImage(input).catch(() => { throw createError({ statusCode: 400 }) })
  if (image.width !== width || image.height !== height) throw createError({ statusCode: 400 })
  const canvas = createCanvas(width, height)
  canvas.getContext('2d').drawImage(image, 0, 0)
  const png = await canvas.encode('png')
  if (png.length > 1024 * 1024) throw createError({ statusCode: 413 })
  return png
}

export async function workspaceLogo(event: H3Event, type: 'client' | 'kitchen' | 'portfolio' | 'project' | 'property'): Promise<WorkspaceLogo> {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const bucket = logoBucket(event)
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const db = useFirestoreServer(event)
  const collection = type === 'property' ? 'properties' : `${type}s`
  const reference = db.collection(collection).doc(id)
  const prefix = `${encodeURIComponent(db.databaseId)}/${collection}/${encodeURIComponent(id)}/identity/`

  async function current(transaction: Transaction) {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === type && ref.id === id)) throw createError({ statusCode: 404 })
    const record = await transaction.get(reference)
    if (!record.exists) throw createError({ statusCode: 404 })
    const identity = record.get('identity')
    if (record.get('logo_image') != null || (identity !== undefined && identity?.constructor !== Object)) {
      throw createError({ statusCode: 409 })
    }
    const path = identity?.logo
    if (path === undefined) return 'none'
    // Historical URLs and objects outside this exact record are read-only.
    if (typeof path !== 'string' || !path.startsWith(prefix) ||
      !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\.png$/.test(path.slice(prefix.length))) {
      throw createError({ statusCode: 409 })
    }
    return path.slice(prefix.length)
  }

  const revision = await db.runTransaction(current)
  const previous = revision === 'none' ? undefined : bucket.file(prefix + revision)
  if (event.method === 'GET' || event.method === 'HEAD') {
    if (!previous) return { revision }
    const [png] = await previous.download()
    return { revision, image: `data:image/png;base64,${png.toString('base64')}` }
  }
  if (event.method !== 'POST' && event.method !== 'DELETE') throw createError({ statusCode: 405 })
  if (getQuery(event).revision !== revision) throw createError({ statusCode: 409 })
  if (event.method === 'DELETE' && !previous) throw createError({ statusCode: 404 })
  const png = event.method === 'POST' ? await readPng(event) : undefined
  const next = png ? `${randomUUID()}.png` : 'none'
  const upload = png ? bucket.file(prefix + next) : undefined
  try {
    if (upload && png) {
      await upload.save(png, {
        resumable: false, preconditionOpts: { ifGenerationMatch: 0 },
        metadata: { contentType: 'image/png', cacheControl: 'private, no-store' },
      })
    }
    await db.runTransaction(async transaction => {
      if (await current(transaction) !== revision) throw createError({ statusCode: 409 })
      transaction.update(reference, { 'identity.logo': upload?.name ?? FieldValue.delete() })
    })
  } catch (cause) {
    // A lost commit response can still mean success. Never discard an attached revision.
    const collision = cause instanceof Error && 'code' in cause && cause.code === 412
    if (upload && !collision && (await reference.get()).get('identity.logo') !== upload.name) {
      await upload.delete({ ignoreNotFound: true })
    }
    throw cause
  }
  await previous?.delete({ ignoreNotFound: true })
  return { revision: next, image: png && `data:image/png;base64,${png.toString('base64')}` }
}
