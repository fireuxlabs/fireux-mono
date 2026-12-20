// packages/extensions/fireux-projects/server/api/project/[projectId].get.ts
import { defineEventHandler } from 'h3'
import { readProjectDetail } from '../../../entities/Project/server/read'

export default defineEventHandler(readProjectDetail)
