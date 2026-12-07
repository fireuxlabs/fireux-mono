// packages/core/fireux-core/server/utils/firestore-document-id.ts
export function isFirestoreDocumentId(value: unknown): value is string {
  return typeof value === 'string' &&
    value.length > 0 &&
    value === value.trim() &&
    value !== '.' &&
    value !== '..' &&
    !value.includes('/') &&
    !(value.startsWith('__') && value.endsWith('__')) &&
    new TextEncoder().encode(value).length <= 1_500
}
