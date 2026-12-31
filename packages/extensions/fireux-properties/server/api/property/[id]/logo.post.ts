// packages/extensions/fireux-properties/server/api/property/[id]/logo.post.ts
import { defineEventHandler } from 'h3'
import { workspaceLogo } from 'fireux-workspace/server/logo'

export default defineEventHandler(event => workspaceLogo(event, 'property'))
