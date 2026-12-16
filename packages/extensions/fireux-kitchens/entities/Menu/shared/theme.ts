// packages/extensions/fireux-kitchens/entities/Menu/shared/theme.ts
import { isDefaultMenu } from './defaults'

export type MenuTheme = {
  background: string
  foreground: string
  accent: string
  headingFont: keyof typeof fonts
  bodyFont: keyof typeof fonts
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

// Only project known, contrasting colour pairs and supported typefaces.
export function readMenuTheme(value: unknown): MenuTheme | undefined {
  if (!value || typeof value !== 'object') return
  const { background, foreground, headingFont, bodyFont } = value as MenuTheme
  const palette = Object.values(palettes).find(pair => pair.background === background && pair.foreground === foreground)
  if (palette && typeof headingFont === 'string' && typeof bodyFont === 'string' &&
    Object.hasOwn(fonts, headingFont) && Object.hasOwn(fonts, bodyFont)) {
    const { accent = palette.accent } = value as MenuTheme
    if (Object.values(accentChoices(background)).includes(accent)) {
      return { ...palette, accent, headingFont, bodyFont }
    }
  }
}

const defaultPalettes = {
  food: palettes.Terracotta,
  drinks: palettes.Ocean,
  merchandise: palettes.Mustard,
}

export function menuTheme(id: string, theme?: MenuTheme): MenuTheme {
  if (theme) return theme
  const palette = isDefaultMenu(id) ? defaultPalettes[id] : palettes.Linen
  return { ...palette, headingFont: 'Sans', bodyFont: 'Sans' }
}
