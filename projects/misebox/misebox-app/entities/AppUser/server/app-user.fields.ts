// projects/misebox/misebox-app/entities/AppUser/server/app-user.fields.ts
import { createError } from 'h3'

type AppUserFields = {
  myKitchens: string[]
}

export const appUserDefaults: AppUserFields = { myKitchens: [] }

export function readAppUserFields(data: Record<string, unknown>): AppUserFields {
  const { myKitchens } = data
  if (!Array.isArray(myKitchens) || !myKitchens.every(isFirestoreDocumentId)) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid stored AppUser myKitchens' })
  }

  return { myKitchens }
}
