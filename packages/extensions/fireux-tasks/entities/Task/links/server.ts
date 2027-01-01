// packages/extensions/fireux-tasks/entities/Task/links/server.ts
import { createError } from 'h3'

// This installation accepts no linked records.
export function checkTaskLink(..._args: unknown[]) {
  throw createError({ statusCode: 400 })
}
