import { defineEventHandler } from 'h3'
import { readPropertyCollection } from '../../../entities/Property/server/read'

export default defineEventHandler(readPropertyCollection)
