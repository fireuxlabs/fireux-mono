// projects/fireux/go-qr/server/api/tools/doc/create.post.ts
import {
  createError,
  defineEventHandler,
  readMultipartFormData,
} from 'h3'
import { randomUUID } from 'node:crypto'
import { FieldValue } from 'firebase-admin/firestore'
import { getStorage, getDownloadURL } from 'firebase-admin/storage'
import {
  goQrDocQrUrl,
  goQrDocRef,
  goQrDocUrl,
  normalizeGoQrDocSlug,
  validateGoQrDocSlug,
} from '../../../utils/goQrDocs'

const maxFileSizeMb = 10
const extensionTypes: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx':
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

function titleFromSlug(slug: string) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ') || slug
}

export default defineEventHandler(async (event) => {
  // This historical route remains excluded. Never infer a bucket from a project or request.
  const app = getFirebaseAdminApp(event)
  const bucket = app.options.storageBucket
  if (!bucket) {
    throw createError({ statusCode: 503, statusMessage: 'Go QR document storage is unavailable.' })
  }
  const parts = await readMultipartFormData(event)
  const slug = normalizeGoQrDocSlug(parts?.find(part => part.name === 'slug')?.data.toString('utf8'))
  const validation = validateGoQrDocSlug(slug)

  if (!validation.isValid) {
    throw createError({
      statusCode: 400,
      statusMessage: validation.message || 'Doc path is not valid.',
    })
  }

  const file = parts?.find(part => part.name === 'file' && part.filename)
  if (!file?.filename || !file.data.length) {
    throw createError({ statusCode: 400, statusMessage: 'Doc file is required.' })
  }
  if (file.data.byteLength > maxFileSizeMb * 1024 * 1024) {
    throw createError({ statusCode: 413, statusMessage: 'Max file size is 10 MB.' })
  }
  const fileName = file.filename.replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '')
  const extension = fileName.toLowerCase().match(/\.[^.]+$/)?.[0] ?? ''
  const contentType = file.type && file.type !== 'application/octet-stream'
    ? file.type
    : extensionTypes[extension]
  if (!fileName || /^\.+$/.test(fileName) || !contentType ||
      !(Object.values(extensionTypes).includes(contentType) || contentType.startsWith('image/'))) {
    throw createError({ statusCode: 400, statusMessage: 'Upload a PDF, image, DOC, or DOCX file.' })
  }

  const docRef = goQrDocRef(event, slug)
  const existing = await docRef.get()
  if (existing.exists) {
    throw createError({
      statusCode: 409,
      statusMessage: 'This doc path is already taken.',
    })
  }

  const objectPath = `go-qr/docs/${slug}/${fileName}`
  const object = getStorage(app).bucket(bucket).file(objectPath)
  await object.save(file.data, {
    contentType,
    metadata: { metadata: { firebaseStorageDownloadTokens: randomUUID() } },
    preconditionOpts: { ifGenerationMatch: 0 },
  })
  const fileUrl = await getDownloadURL(object)
  const stamp = { by: 'anonymous', at: FieldValue.serverTimestamp() }
  const title = titleFromSlug(slug)

  await docRef.create({
    id: slug,
    slug,
    title,
    status: 'published',
    source_type: 'storage_file',
    storage_owner: 'go-qr',
    file_url: fileUrl,
    file_name: fileName,
    file_type: contentType,
    storage_path: objectPath,
    display_label: title,
    qr_centre_label: 'Q',
    created: stamp,
    updated: stamp,
  })

  return {
    ok: true,
    id: slug,
    slug,
    path: `/doc/${encodeURIComponent(slug)}`,
    qr_path: `/doc/${encodeURIComponent(slug)}/qr`,
    url: goQrDocUrl(slug),
    qr_url: goQrDocQrUrl(slug),
    file_name: fileName,
    file_type: contentType,
  }
})
