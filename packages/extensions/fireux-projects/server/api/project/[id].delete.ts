// packages/extensions/fireux-projects/server/api/project/[id].delete.ts
import { defineEventHandler } from 'h3'
import { deleteProject } from '../../../entities/Project/server/delete'

export default defineEventHandler(deleteProject)
