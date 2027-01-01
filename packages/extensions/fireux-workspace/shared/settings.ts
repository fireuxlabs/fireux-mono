// packages/extensions/fireux-workspace/shared/settings.ts
export const regionalFields = { time_zone: 'Time zone', locale: 'Regional format' }
export type RegionalSettings = Partial<Record<keyof typeof regionalFields, string>>
export const regionalLocales = [
  'en-AU', 'en-AT', 'en-BE', 'en-CA', 'en-DK', 'en-FI', 'en-FR', 'en-DE', 'en-HK', 'en-IN', 'en-IE', 'en-IT',
  'en-NL', 'en-NZ', 'en-NO', 'en-PT', 'en-SG', 'en-ZA', 'en-ES', 'en-SE', 'en-CH', 'en-GB', 'en-US',
]

export function regionalError(key: string, value: string) {
  if (!value) return
  if (value.length > 254) return 'Value is too long.'
  if (key === 'locale' && !regionalLocales.includes(value)) return 'Choose a regional format.'
  if (key === 'time_zone') {
    if (value !== 'UTC' && !value.includes('/')) return 'Choose an IANA time zone.'
    try {
      new Intl.DateTimeFormat('en', { timeZone: value })
    } catch {
      return 'Choose an IANA time zone.'
    }
  }
}

export function readRegional(stored: Record<string, unknown>) {
  const settings: Record<string, string> = {}
  for (const key of Object.keys(regionalFields)) {
    const value = stored[key]
    if (typeof value === 'string' && value && !regionalError(key, value)) settings[key] = value
  }
  return settings
}
