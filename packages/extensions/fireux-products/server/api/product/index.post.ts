// packages/extensions/fireux-products/server/api/product/index.post.ts
import { defineEventHandler } from 'h3'
import { createProduct } from '../../../entities/Product/server/create'

export default defineEventHandler(createProduct)
