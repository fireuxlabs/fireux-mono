// packages/extensions/fireux-products/server/api/product/[id].patch.ts
import { defineEventHandler } from 'h3'
import { updateProduct } from '../../../entities/Product/server/update'

export default defineEventHandler(updateProduct)
