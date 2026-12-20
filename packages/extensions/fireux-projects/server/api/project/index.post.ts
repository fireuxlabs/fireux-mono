import { defineEventHandler } from 'h3'
import { createProject } from '../../../entities/Project/server/create'

export default defineEventHandler(createProject)
