// packages/extensions/fireux-portfolios/server/api/portfolio/[id].delete.ts
import { defineEventHandler } from 'h3'
import { deletePortfolio } from '../../../entities/Portfolio/server/delete'

export default defineEventHandler(deletePortfolio)
