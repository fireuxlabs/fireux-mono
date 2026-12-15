// packages/extensions/fireux-kitchens/entities/Menu/shared/theme.ts
export function menuTheme(id: string) {
  const fonts = { headingFont: 'var(--font-sans)', bodyFont: 'var(--font-sans)' }
  switch (id) {
    case 'food': return { ...fonts, background: '#962f21', foreground: '#ffebc8' }
    case 'drinks': return { ...fonts, background: '#163d4a', foreground: '#bde0d9' }
    case 'merchandise': return { ...fonts, background: '#efcd78', foreground: '#4e301c' }
    default: return { ...fonts, background: 'var(--ui-bg-elevated)', foreground: 'var(--ui-text-highlighted)' }
  }
}
