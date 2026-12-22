// packages/extensions/fireux-clients/server/api/client/index.post.ts
import { defineEventHandler } from 'h3'
import { createClient } from '../../../entities/Client/server/create'

export default defineEventHandler(createClient)
