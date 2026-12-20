import { defineEventHandler } from 'h3'
import { createPortfolio } from '../../../entities/Portfolio/server/create'

export default defineEventHandler(createPortfolio)
