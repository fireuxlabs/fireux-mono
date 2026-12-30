// packages/core/fireux-core/shared/utils/firestore-document-id.ts
export function isFirestoreDocumentId(value: unknown): value is string {
  return typeof value === 'string' &&
    value.length > 0 &&
    value === value.trim() &&
    value.isWellFormed() &&
    value !== '.' &&
    value !== '..' &&
    !value.includes('/') &&
    !(value.startsWith('__') && value.endsWith('__')) &&
    new TextEncoder().encode(value).length <= 1_500
}
