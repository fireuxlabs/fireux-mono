// packages/extensions/fireux-products/entities/Product/server/read.ts
import { requireActiveApp } from 'fireux-core/server/app'
import { createError, getRouterParam, type H3Event } from 'h3'
import type { DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import type { ProductDocument } from '../shared/product.model'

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

function toPublicProduct(snapshot: DocumentSnapshot, appId: string) {
  const product = snapshot.data() as Partial<ProductDocument> | undefined
  if (product?.source_app_id !== appId || product.status !== 'published' ||
    (product.kind !== 'concept' && product.kind !== 'product') ||
    typeof product.name !== 'string' || !product.name.trim()) return null

  const imageUrl = productImage(product.image_url)
  const { price, currency } = product
  return {
    id: snapshot.id,
    name: product.name.trim(),
    kind: product.kind,
    ...(typeof product.description === 'string' && { description: product.description.trim() }),
    ...(typeof product.category === 'string' && { category: product.category.trim() }),
    ...(imageUrl && {
      image_url: imageUrl,
      ...(typeof product.image_alt === 'string' && { image_alt: product.image_alt.trim() }),
    }),
    ...(typeof price === 'number' && Number.isFinite(price) && price >= 0 &&
      isCurrency(currency) && { price, currency }),
  }
}

export async function readProductCollection(db: Firestore, appId: string) {
  const { docs } = await db.collection('products')
    .where('source_app_id', '==', appId)
    .where('status', '==', 'published')
    .get()

  return docs.flatMap((snapshot) => {
    const product = toPublicProduct(snapshot, appId)
    return product ? [product] : []
  })
}

export async function readProductDetail(db: Firestore, appId: string, id: string) {
  return toPublicProduct(await db.collection('products').doc(id).get(), appId)
}

export async function readFixtureProduct(event: H3Event, uid: string, transaction: Transaction) {
  const app = await requireActiveApp(event, transaction)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const doc = await transaction.get(app.firestore.collection('products').doc(id))
  const product = toPublicProduct(doc, app.id)
  if (!product || doc.get('fixture_uid') !== uid) throw createError({ statusCode: 404 })
  return { ref: doc.ref, product }
}
