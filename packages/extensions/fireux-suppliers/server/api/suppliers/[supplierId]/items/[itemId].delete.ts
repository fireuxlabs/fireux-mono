import { defineEventHandler, getRouterParam } from 'h3'
import { deleteSupplierItem } from '../../../../../entities/Supplier/server/items/commands'

export default defineEventHandler((event) =>
  deleteSupplierItem(
    event,
    String(getRouterParam(event, 'supplierId') || ''),
    String(getRouterParam(event, 'itemId') || '')
  )
)
