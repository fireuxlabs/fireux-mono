// packages/extensions/fireux-kitchens/entities/Menu/shared/link.ts
// Workspace links only. The server and customer URLs always use the full ID.
export function studioLink({ id, name }: { id: string; name: string }, menus: { id: string }[] = []) {
  const slug = name.normalize('NFD').replace(/\p{Mark}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').slice(0, 48).replace(/^-|-$/g, '')
  const generated = /^(?:[a-zA-Z0-9]{20}|[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12})$/.test(id)
  const key = id.slice(0, 8)
  const ambiguous = menus.some(menu => menu.id !== id && menu.id.startsWith(key))
  return '/workspace/menus/' + (generated && slug && !ambiguous ? slug + '~' + key : encodeURIComponent(id))
}

export function studioKey(path: string) {
  return /^[a-z0-9-]+~([a-zA-Z0-9]{8})$/.exec(path)?.[1]
}

export function resolveStudioId(path: string, menus: { id: string }[]) {
  const key = studioKey(path)
  if (!key || menus.some(menu => menu.id === path)) return path
  const matches = menus.filter(menu => menu.id.startsWith(key))
  return matches.length === 1 ? matches[0]!.id : undefined
}
