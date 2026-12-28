// packages/extensions/fireux-properties/server/api/property/[id].delete.ts
import { defineEventHandler } from 'h3'
import { deleteProperty } from '../../../entities/Property/server/delete'

export default defineEventHandler(deleteProperty)
