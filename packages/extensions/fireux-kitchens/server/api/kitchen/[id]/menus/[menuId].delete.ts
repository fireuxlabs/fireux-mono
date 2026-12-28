// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].delete.ts
import { defineEventHandler } from 'h3'
import { deleteMenu } from '../../../../../entities/Menu/server/delete'

export default defineEventHandler(deleteMenu)
