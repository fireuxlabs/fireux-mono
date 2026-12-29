// projects/misebox/friiites/server/api/internal/app/brand-assets/[assetId].get.ts
import { createError, defineEventHandler } from 'h3'

// This public tenant has no authorised internal asset reader.
export default defineEventHandler(() => {
  throw createError({ statusCode: 404, statusMessage: 'Brand Asset not found.' })
})
