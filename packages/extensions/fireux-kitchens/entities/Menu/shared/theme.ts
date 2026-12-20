// packages/extensions/fireux-kitchens/entities/Menu/shared/theme.ts

export type MenuTheme = {
  colours: {
    background: string
    foreground: string
    accent: string
  }
  fonts: {
    heading: keyof typeof fonts
    body: keyof typeof fonts
  }
}

export const palettes = {
  Terracotta: { background: '#962f21', foreground: '#ffebc8', accent: '#ffd891' },
  Ocean: { background: '#163d4a', foreground: '#bde0d9', accent: '#abe2dc' },
  Mustard: { background: '#efcd78', foreground: '#4e301c', accent: '#843627' },
  Charcoal: { background: '#171717', foreground: '#f7f1e6', accent: '#cfa85a' },
  Linen: { background: '#f7f1e6', foreground: '#171717', accent: '#20554e' },
} as const

// Each accent contrasts with its paper by at least 4.5:1.
export function accentChoices(background: string): Record<string, string> {
  if (background === palettes.Linen.background || background === palettes.Mustard.background) {
    return { Clay: '#843627', Pine: '#20554e', Plum: '#583b77', Umber: '#634312' }
  }
  const gold = background === palettes.Terracotta.background ? '#ffd891' : '#cfa85a'
  return { Gold: gold, Seafoam: '#abe2dc', Peach: '#ffbcaf', Ivory: '#f7f1e6' }
}

export const fonts = {
  Sans: 'var(--font-sans)',
  Georgia: 'Georgia, serif',
  Palatino: '"Palatino Linotype", Palatino, serif',
}

function isFont(value: unknown): value is keyof typeof fonts {
  return typeof value === 'string' && Object.hasOwn(fonts, value)
}

export function readMenuTheme(value: unknown, source: 'stored' | 'input'): MenuTheme | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return
  // Only unmigrated stored themes may use the flat fields and implicit accent.
  const flat = source === 'stored' && !('colours' in value) && !('fonts' in value)
  const theme = value as Partial<MenuTheme> & Record<string, unknown>
  const colours = flat ? theme : theme.colours
  const heading = flat ? theme.headingFont : theme.fonts?.heading
  const body = flat ? theme.bodyFont : theme.fonts?.body
  if (!colours || !isFont(heading) || !isFont(body)) return
  const palette = Object.values(palettes).find(pair =>
    pair.background === colours.background && pair.foreground === colours.foreground)
  if (!palette) return

  const accent = flat && colours.accent === undefined ? palette.accent : colours.accent
  if (typeof accent !== 'string' || !Object.values(accentChoices(palette.background)).includes(accent)) return
  return { colours: { ...palette, accent }, fonts: { heading, body } }
}

export function menuTheme(theme?: MenuTheme): MenuTheme {
  return theme ?? { colours: palettes.Linen, fonts: { heading: 'Sans', body: 'Sans' } }
}
