// packages/core/fireux-core/server/api/app-user/detail.get.ts
import { defineEventHandler } from 'h3'
import { acquireAppUser } from '../../../entities/AppUser/server/read'

export default defineEventHandler(acquireAppUser)
