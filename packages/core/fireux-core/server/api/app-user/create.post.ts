// packages/core/fireux-core/server/api/app-user/create.post.ts
import { defineEventHandler } from 'h3'
import { createAppUser } from '../../../entities/AppUser/server/create'

export default defineEventHandler(createAppUser)
