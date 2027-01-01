// packages/extensions/fireux-properties/server/api/property/[id]/currency.post.ts
import { workspaceCurrency } from 'fireux-workspace/server/currency'
import { toPropertyRead } from '../../../../entities/Property/server/read'

export default workspaceCurrency('property', 'properties', toPropertyRead)
