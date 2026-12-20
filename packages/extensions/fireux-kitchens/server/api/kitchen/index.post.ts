import { defineEventHandler } from 'h3'
import { createKitchen } from '../../../entities/Kitchen/server/create'

export default defineEventHandler(createKitchen)
