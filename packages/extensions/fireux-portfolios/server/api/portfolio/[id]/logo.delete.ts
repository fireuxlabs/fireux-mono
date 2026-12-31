// packages/extensions/fireux-portfolios/server/api/portfolio/[id]/logo.delete.ts
import { defineEventHandler } from 'h3'
import { workspaceLogo } from 'fireux-workspace/server/logo'

export default defineEventHandler(event => workspaceLogo(event, 'portfolio'))
