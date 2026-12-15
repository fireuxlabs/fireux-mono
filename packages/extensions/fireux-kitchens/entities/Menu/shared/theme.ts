// packages/extensions/fireux-kitchens/entities/Menu/shared/theme.ts
export type MenuTheme = {
  background: string
  foreground: string
  headingFont: keyof typeof fonts
  bodyFont: keyof typeof fonts
}

export const palettes = {
  Terracotta: { background: '#962f21', foreground: '#ffebc8' },
  Ocean: { background: '#163d4a', foreground: '#bde0d9' },
  Mustard: { background: '#efcd78', foreground: '#4e301c' },
  Charcoal: { background: '#171717', foreground: '#f7f1e6' },
  Linen: { background: '#f7f1e6', foreground: '#171717' },
} as const

export const fonts = {
  Sans: 'var(--font-sans)',
  Georgia: 'Georgia, serif',
  Palatino: '"Palatino Linotype", Palatino, serif',
}

// Only project known, contrasting colour pairs and supported typefaces.
export function readMenuTheme(value: unknown): MenuTheme | undefined {
  if (!value || typeof value !== 'object') return
  const { background, foreground, headingFont, bodyFont } = value as MenuTheme
  const palette = Object.values(palettes).find(pair => pair.background === background && pair.foreground === foreground)
  if (palette && typeof headingFont === 'string' && typeof bodyFont === 'string' &&
    Object.hasOwn(fonts, headingFont) && Object.hasOwn(fonts, bodyFont)) {
    return { ...palette, headingFont, bodyFont }
  }
}

export function menuTheme(id: string, theme?: MenuTheme): MenuTheme {
  if (theme) return theme
  const palette = id === 'food' ? palettes.Terracotta
    : id === 'drinks' ? palettes.Ocean
    : id === 'merchandise' ? palettes.Mustard : palettes.Linen
  return { ...palette, headingFont: 'Sans', bodyFont: 'Sans' }
}
