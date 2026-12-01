const deferred = [
  'theme', 'context', 'management', 'integrations', 'orders', 'services',
  'created', 'updated', 'status',
]
const native = ['name', 'description', 'slug', 'owner_id', 'currency', 'visible', 'context', 'place_id']
const placeFields = ['place_id', 'placeId', 'identity.place_id', 'identity.placeId', 'identity.source']
const isText = (value: unknown): value is string => typeof value === 'string' && !!value.trim()

export function previewKitchenAlignment(documentId: string, data: Record<string, unknown>) {
  const identity = data.identity && typeof data.identity === 'object' && !Array.isArray(data.identity)
    ? data.identity as Record<string, unknown>
    : {}
  const proposed: Record<string, string | boolean> = {}
  const set: Record<string, string | boolean> = {}
  const flatten: { from: string; to: string; value: unknown }[] = []
  const decisions: string[] = []
  const missing: string[] = []

  for (const key of ['name', 'slug', 'owner_id', 'currency', 'place_id']) {
    const value = data[key]
    if (isText(value) && (key !== 'currency' || /^[A-Z]{3}$/.test(value))) {
      proposed[key] = value
    } else if (Object.hasOwn(data, key)) {
      decisions.push(`Review unusable ${key} before replacing it.`)
    }
  }

  if (typeof data.description === 'string') proposed.description = data.description
  else if (!Object.hasOwn(data, 'description')) set.description = proposed.description = ''
  else decisions.push('Review the existing non-string description before replacing it.')

  if (typeof data.context === 'string') proposed.context = data.context
  else if (Object.hasOwn(data, 'context')) decisions.push('Review the existing non-string operational context.')

  if (typeof data.visible === 'boolean') proposed.visible = data.visible
  else if (Object.hasOwn(data, 'visible')) decisions.push('Review the existing non-boolean visible value.')

  if (isText(identity.name)) {
    if (!Object.hasOwn(data, 'name')) flatten.push({ from: 'identity.name', to: 'name', value: identity.name })
    else if (data.name !== identity.name) decisions.push('Resolve the conflict between name and identity.name.')
  }

  if (!isText(proposed.name)) {
    missing.push('Name: confirm with the operator or a verified linked Place. A historical identity.name is a candidate only.')
  }
  if (!isText(proposed.owner_id)) {
    missing.push('Owner: verify who owns this Kitchen. Access grants and created.by are insufficient.')
  }

  if (isText(identity.slug)) {
    if (!Object.hasOwn(data, 'slug')) {
      flatten.push({ from: 'identity.slug', to: 'slug', value: identity.slug })
      set.slug = proposed.slug = identity.slug
    } else if (data.slug !== identity.slug) {
      decisions.push('Resolve the conflict between slug and identity.slug while preserving existing URLs.')
    }
  }

  if (Object.hasOwn(identity, 'visibility')) {
    const value = identity.visibility
    const visible = value === 'public' ? true : value === 'private' ? false : value
    if (typeof visible !== 'boolean') {
      decisions.push('Decide how to preserve the historical visibility value. An unlisted Kitchen needs more than a boolean to retain its behavior.')
    } else if (Object.hasOwn(data, 'visible') && data.visible !== visible) {
      decisions.push('Resolve the conflict between visible and identity.visibility.')
    } else if (Object.hasOwn(data, 'visibility') && data.visibility !== value && data.visibility !== visible) {
      decisions.push('Resolve the conflict between visibility and identity.visibility.')
    } else if (!Object.hasOwn(data, 'visible')) {
      flatten.push({ from: 'identity.visibility', to: 'visible', value: visible })
      set.visible = proposed.visible = visible
    }
  }

  if (Object.hasOwn(data, 'status') || Object.hasOwn(identity, 'status')) {
    decisions.push('Confirm the lifecycle status policy independently of visibility. Preserve the existing status, including archived.')
  }
  if (Object.hasOwn(data, 'visibility')) decisions.push('Review the historical top-level visibility before retiring it.')

  const paths = [
    ...Object.keys(data).filter(key => key !== 'identity' || !Object.keys(identity).length),
    ...Object.keys(identity).map(key => `identity.${key}`),
  ]
  const properties = paths.map((path) => {
    const action = native.includes(path) || ['identity.name', 'identity.slug', 'identity.visibility'].includes(path)
      ? 'Keep'
      : placeFields.includes(path)
        ? 'Relocate'
        : path === 'id' && data.id === documentId
          ? 'Cut'
          : 'Defer'
    const note = action === 'Relocate'
      ? 'Verify the Place relationship and its owner. Preserve the saved value.'
      : action === 'Cut'
        ? 'The Firestore document ID already supplies identity. Preserve the stored field during review.'
        : action === 'Defer' && !deferred.includes(path)
          ? 'Review meaning and consumers before deciding.'
          : undefined
    return { path, action, ...(note && { note }) }
  })
  if (properties.some(property => property.action === 'Relocate')) {
    decisions.push('Verify the explicit Place relationship before using a Place name or relocating fields.')
  }
  if (Object.hasOwn(data, 'id') && data.id !== documentId) {
    decisions.push('Investigate the stored ID mismatch. Keep the Firestore document ID.')
  }

  const reference = ([
    ['name', data.name],
    ['identity.name', identity.name],
    ['slug', data.slug],
    ['identity.slug', identity.slug],
    ['place_id', data.place_id],
    ['placeId', data.placeId],
    ['identity.place_id', identity.place_id],
    ['identity.placeId', identity.placeId],
  ] as const).flatMap(([field, value]) => isText(value) ? [{ field, value }] : [])

  return { documentId, reference, proposed, set, flatten, properties, missing, decisions }
}
