import { defineEventHandler } from 'h3'
import { readPortfolioCollection } from '../../../entities/Portfolio/server/read'

export default defineEventHandler(readPortfolioCollection)
