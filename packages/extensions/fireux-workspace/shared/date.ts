// packages/extensions/fireux-workspace/shared/date.ts
export function isWorkspaceDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false
  const date = new Date(value + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
}

export function workspaceDatePeriod(date: string | undefined, today: string) {
  if (!date) return 'unscheduled'
  if (date === today) return 'today'
  return date < today ? 'overdue' : 'upcoming'
}
