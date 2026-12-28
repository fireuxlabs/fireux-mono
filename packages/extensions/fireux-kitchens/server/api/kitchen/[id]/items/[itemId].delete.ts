// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].delete.ts
import { defineEventHandler } from 'h3'
import { deleteItem } from '../../../../../entities/Item/server/delete'

export default defineEventHandler(deleteItem)
