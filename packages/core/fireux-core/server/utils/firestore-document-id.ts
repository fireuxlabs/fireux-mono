// packages/core/fireux-core/server/utils/firestore-document-id.ts
export function isFirestoreDocumentId(value: unknown): boolean {
  const segment = typeof value === 'string' ? value.trim() : ''
  return (
    Boolean(segment) &&
    segment !== '.' &&
    segment !== '..' &&
    !segment.includes('/') &&
    !(segment.startsWith('__') && segment.endsWith('__')) &&
    new TextEncoder().encode(segment).length <= 1_500
  )
}

