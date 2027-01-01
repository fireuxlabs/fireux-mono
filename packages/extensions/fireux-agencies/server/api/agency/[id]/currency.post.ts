// packages/extensions/fireux-agencies/server/api/agency/[id]/currency.post.ts
import { workspaceCurrency } from 'fireux-workspace/server/currency'
import { toAgencyRead } from '../../../../entities/Agency/server/read'

export default workspaceCurrency('agency', 'agencies', toAgencyRead)
