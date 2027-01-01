// packages/extensions/fireux-businesses/server/api/business/[id]/logo.delete.ts
import { workspaceLogo } from 'fireux-workspace/server/logo'

export default workspaceLogo('business', 'businesses', { isolated: true })
