import { defineEventHandler } from 'h3'
import { createAgency } from '../../../entities/Agency/server/create'

export default defineEventHandler(createAgency)
