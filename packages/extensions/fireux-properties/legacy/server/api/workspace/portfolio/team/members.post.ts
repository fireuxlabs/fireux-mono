import { defineEventHandler, readBody } from 'h3'
import { createPortfolioTeamMember } from '../../../../../entities/Portfolio/server/team/create.ts'

export default defineEventHandler(async (event) =>
  createPortfolioTeamMember(event, await readBody(event))
)
