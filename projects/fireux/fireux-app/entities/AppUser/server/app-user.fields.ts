// projects/fireux/fireux-app/entities/AppUser/server/app-user.fields.ts
import { createError } from 'h3'

type AppUserFields = {
  myProjects: string[]
}

export const appUserDefaults: AppUserFields = { myProjects: [] }

export function readAppUserFields(data: Record<string, unknown>): AppUserFields {
  const { myProjects } = data
  if (!Array.isArray(myProjects) || !myProjects.every(isFirestoreDocumentId)) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid stored AppUser myProjects' })
  }

  return { myProjects }
}
