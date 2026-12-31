// packages/extensions/fireux-clients/server/api/client/[id]/logo.delete.ts
import { defineEventHandler } from 'h3'
import { workspaceLogo } from 'fireux-workspace/server/logo'

export default defineEventHandler(event => workspaceLogo(event, 'client'))
