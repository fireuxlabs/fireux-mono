// packages/extensions/fireux-kitchens/server/api/kitchen/[id].delete.ts
import { defineEventHandler } from 'h3'
import { deleteKitchen } from '../../../entities/Kitchen/server/delete'

export default defineEventHandler(deleteKitchen)
