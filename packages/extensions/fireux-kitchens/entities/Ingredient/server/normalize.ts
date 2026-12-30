// packages/extensions/fireux-kitchens/entities/Ingredient/server/normalize.ts
export const MAX_LIBRARY_SIZE = 500

const text = (value: unknown) => String(value ?? '').trim()

/** Legacy retirement metadata remains authoritative but is not public identity. */
export const isActiveIngredient = (
  source: Record<string, unknown> | undefined
) =>
  source != null &&
  (source.status === undefined || source.status === 'active')

export const normalizeIngredientAliases = (value: unknown) => {
  if (!Array.isArray(value)) return []

  const seen = new Set<string>()
  const aliases: string[] = []
  for (const candidate of value) {
    const alias = text(candidate).normalize('NFC')
    const key = alias.toLocaleLowerCase()
    if (!alias || seen.has(key)) continue
    seen.add(key)
    aliases.push(alias)
  }
  return aliases
}

export function ingredientSlug(name: string) {
  return name.toLowerCase()
    .replace(/[äæ]/g, 'ae').replace(/[öœ]/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-/, '').slice(0, 120).replace(/-$/, '')
}
