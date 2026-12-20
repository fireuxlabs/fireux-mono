import { defineEventHandler } from 'h3'
import { readAgencyDetail } from '../../../entities/Agency/server/read'

export default defineEventHandler(readAgencyDetail)
