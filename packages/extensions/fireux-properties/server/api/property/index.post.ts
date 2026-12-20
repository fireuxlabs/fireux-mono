import { defineEventHandler } from 'h3'
import { createProperty } from '../../../entities/Property/server/create'

export default defineEventHandler(createProperty)
