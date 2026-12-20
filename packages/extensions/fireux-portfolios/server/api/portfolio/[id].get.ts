import { defineEventHandler } from 'h3'
import { readPortfolioDetail } from '../../../entities/Portfolio/server/read'

export default defineEventHandler(readPortfolioDetail)
