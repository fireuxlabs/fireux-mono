import { defineEventHandler } from 'h3'
import { readPropertyDetail } from '../../../entities/Property/server/read'

export default defineEventHandler(readPropertyDetail)
