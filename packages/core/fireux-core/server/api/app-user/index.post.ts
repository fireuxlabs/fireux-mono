// packages/core/fireux-core/server/api/app-user/index.post.ts
import { defineEventHandler } from 'h3'
import { createAppUser } from '../../../entities/AppUser/server/create'

export default defineEventHandler(createAppUser)
