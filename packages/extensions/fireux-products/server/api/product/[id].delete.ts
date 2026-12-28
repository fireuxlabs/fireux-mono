// packages/extensions/fireux-products/server/api/product/[id].delete.ts
import { defineEventHandler } from 'h3'
import { deleteProduct } from '../../../entities/Product/server/delete'

export default defineEventHandler(deleteProduct)
