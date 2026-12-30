// packages/extensions/fireux-products/entities/Product/server/read.ts
import type { DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError, setResponseHeader, type H3Event } from 'h3'
import { isCurrency } from 'fireux-core/currency'
import type { Product, ProductRead } from '../shared/product.model'

const productFields = [
  'source_app_id', 'status', 'kind', 'name', 'description',
  'category', 'image_url', 'image_alt', 'price', 'currency',
] satisfies (keyof Product)[]

function productImage(value: unknown) {
  if (typeof value !== 'string') return

  const base = 'https://product.invalid'
  const local = value.startsWith('/') && !value.startsWith('//')
  const url = local ? URL.parse(value, base) : URL.parse(value)
  if (!url || url.protocol !== 'https:' || url.username || url.password) return
  if (!local) return url.href
  if (url.origin === base && !url.pathname.startsWith('//')) {
    return url.pathname + url.search + url.hash
  }
}

function toProductRead(snapshot: DocumentSnapshot, appId: string) {
  if (!isFirestoreDocumentId(snapshot.id)) return null
  const product = snapshot.data() as Partial<Product> | undefined
  if (product?.source_app_id !== appId || product.status !== 'published' ||
    (product.kind !== 'concept' && product.kind !== 'product') ||
    typeof product.name !== 'string' || !product.name.trim()) return null

  const imageUrl = productImage(product.image_url)
  const { price, currency } = product
  return {
    id: snapshot.id,
    name: product.name.trim(),
    kind: product.kind,
    description: typeof product.description === 'string' ? product.description.trim() : '',
    ...(typeof product.category === 'string' && { category: product.category.trim() }),
    ...(imageUrl && {
      image_url: imageUrl,
      ...(typeof product.image_alt === 'string' && { image_alt: product.image_alt.trim() }),
    }),
    ...(typeof price === 'number' && Number.isFinite(price) && price >= 0 &&
      isCurrency(currency) && { price, currency }),
  } satisfies ProductRead
}

export function requireProductRead(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const appId = useRuntimeConfig(event).public.fireux?.appId
  if (!appId?.trim()) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }
  return { db: useFirestoreServer(event), appId }
}

export async function readProductCollection(db: Firestore, appId: string): Promise<ProductRead[]> {
  const { docs } = await db.collection('products')
    .where('source_app_id', '==', appId)
    .where('status', '==', 'published')
    .select(...productFields)
    .get()

  return docs.flatMap((snapshot) => {
    const product = toProductRead(snapshot, appId)
    return product ? [product] : []
  })
}

export async function readProductDetail(db: Firestore, id: string, appId: string, transaction?: Transaction) {
  const reference = db.collection('products').doc(id)
  const snapshot = transaction
    ? await transaction.get(reference)
    : (await db.getAll(reference, { fieldMask: productFields }))[0]
  return snapshot ? toProductRead(snapshot, appId) : null
}
